import { createHmac, timingSafeEqual } from "node:crypto";
import { createFileRoute } from "@tanstack/react-router";
import { recordInboundCandidateEmail } from "@/lib/admin-functions";

function envValue(name: string) {
  const value = process.env[name];
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function json(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

function signaturesMatch(header: string, expected: Buffer) {
  return header.split(" ").some((part) => {
    const [version, value] = part.split(",");
    if (version !== "v1" || !value) return false;
    const actual = Buffer.from(value, "base64");
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  });
}

export const Route = createFileRoute("/resend-inbound")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = envValue("RESEND_WEBHOOK_SECRET");
        const apiKey = envValue("RESEND_API_KEY");
        const domain = envValue("RESEND_REPLY_DOMAIN");
        if (!secret || !apiKey || !domain) return json({ ok: false }, 503);

        const raw = await request.text();
        const id = request.headers.get("svix-id") ?? "";
        const timestamp = request.headers.get("svix-timestamp") ?? "";
        const signature = request.headers.get("svix-signature") ?? "";
        if (!raw || !id || !timestamp || !signature || !/^\d+$/.test(timestamp)) {
          return json({ ok: false }, 401);
        }
        if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return json({ ok: false }, 401);

        const expected = createHmac("sha256", Buffer.from(secret.replace(/^whsec_/, ""), "base64"))
          .update(`${id}.${timestamp}.${raw}`)
          .digest();
        if (!signaturesMatch(signature, expected)) return json({ ok: false }, 401);

        try {
          const payload = JSON.parse(raw) as { type?: string; data?: { email_id?: string } };
          if (payload.type !== "email.received") return json({ ok: true }, 200);
          const providerId = payload.data?.email_id;
          if (typeof providerId !== "string" || !providerId) return json({ ok: false }, 400);

          const response = await fetch(
            `https://api.resend.com/emails/receiving/${encodeURIComponent(providerId)}`,
            { headers: { Authorization: `Bearer ${apiKey}` } },
          );
          if (!response.ok) return json({ ok: false }, 502);
          const mail = (await response.json()) as {
            to?: unknown;
            from?: unknown;
            subject?: unknown;
            text?: unknown;
            html?: unknown;
          };
          const recipients = Array.isArray(mail.to) ? mail.to.map(String) : [];
          const matches = recipients
            .map((recipient) => /^candidate-([0-9a-f-]{36})@(.+)$/i.exec(recipient))
            .filter((match) => match && match[2]?.toLowerCase() === domain.toLowerCase());
          if (matches.length !== 1 || !matches[0]?.[1]) return json({ ok: true, ignored: true }, 200);

          const html = typeof mail.html === "string" ? mail.html.trim() : "";
          const text = typeof mail.text === "string" ? mail.text.trim() : "";
          const body = html || text || "[Empty email]";
          await recordInboundCandidateEmail({
            applicationId: matches[0][1],
            providerId,
            sender: String(mail.from || ""),
            subject: String(mail.subject || "(No subject)"),
            body,
          });
          return json({ ok: true }, 200);
        } catch {
          return json({ ok: false }, 500);
        }
      },
    },
  },
});
