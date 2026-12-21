import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { siteConfig } from "@/config/site";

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

function fromAddress() {
  return envValue("WHITEPAPER_FROM_EMAIL") || `${siteConfig.name} <${siteConfig.email}>`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function greeting(name: string) {
  return name ? `Dear ${name},` : "Hello,";
}

function emailHtml(downloadUrl: string, name: string) {
  const origin = new URL(downloadUrl).origin;
  const safeUrl = escapeHtml(downloadUrl);
  const safeName = escapeHtml(greeting(name));
  const logoUrl = escapeHtml(`${origin}/logo.png`);
  const siteUrl = escapeHtml(origin);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Luxvora Whitepaper | ${escapeHtml(siteConfig.name)}</title>
  </head>
  <body style="margin:0;padding:0;background:#f4f4f5;color:#18181b;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:32px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #e4e4e7;">
            <tr>
              <td style="padding:28px 32px 20px;border-bottom:1px solid #e4e4e7;">
                <table role="presentation" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding-right:12px;vertical-align:middle;">
                      <img src="${logoUrl}" width="36" height="36" alt="" style="display:block;border:0;border-radius:6px;" />
                    </td>
                    <td style="vertical-align:middle;font-family:Arial,Helvetica,sans-serif;">
                      <div style="font-size:18px;font-weight:700;letter-spacing:-0.02em;color:#09090b;">${escapeHtml(siteConfig.name)}</div>
                      <div style="font-size:12px;color:#71717a;padding-top:2px;">${escapeHtml(siteConfig.address)}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.65;color:#18181b;">
                <p style="margin:0 0 16px;">${safeName}</p>
                <p style="margin:0 0 16px;">Thank you for requesting the Luxvora whitepaper from ${escapeHtml(siteConfig.name)}.</p>
                <p style="margin:0 0 16px;">Luxvora is ${escapeHtml(siteConfig.name)}’s proprietary real-world asset protocol, currently under development. The whitepaper describes the protocol. It does not report trading volume, contract addresses, partnerships, investment returns or a launch date.</p>
                <p style="margin:0 0 24px;">Use the private link below to download the document. This link is available for 15 minutes.</p>
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">
                  <tr>
                    <td style="background:#09090b;border-radius:6px;">
                      <a href="${safeUrl}" style="display:inline-block;padding:12px 20px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">Download the Luxvora Whitepaper</a>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#52525b;">If the button does not open, copy this private link into your browser:<br /><a href="${safeUrl}" style="color:#1d4ed8;word-break:break-all;">${safeUrl}</a></p>
                <p style="margin:0 0 24px;">Please keep this link private. After 15 minutes, request the whitepaper again to receive a new link.</p>
                <p style="margin:0 0 4px;">Kind regards,</p>
                <p style="margin:0;font-weight:700;">${escapeHtml(siteConfig.name)}</p>
                <p style="margin:4px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#52525b;">${escapeHtml(siteConfig.address)}<br /><a href="mailto:${escapeHtml(siteConfig.email)}" style="color:#1d4ed8;text-decoration:none;">${escapeHtml(siteConfig.email)}</a><br /><a href="${siteUrl}" style="color:#1d4ed8;text-decoration:none;">${siteUrl.replace(/^https?:\/\//, "")}</a></p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 32px;border-top:1px solid #e4e4e7;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#71717a;">
                This message was sent because a whitepaper request was submitted on ${escapeHtml(siteConfig.name)}. If you did not make this request, you can ignore this email or contact <a href="mailto:${escapeHtml(siteConfig.email)}" style="color:#52525b;">${escapeHtml(siteConfig.email)}</a>.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function emailText(downloadUrl: string, name: string) {
  return [
    greeting(name),
    "",
    `Thank you for requesting the Luxvora whitepaper from ${siteConfig.name}.`,
    "",
    "Luxvora is Blockvora’s proprietary real-world asset protocol, currently under development. The whitepaper describes the protocol. It does not report trading volume, contract addresses, partnerships, investment returns or a launch date.",
    "",
    "Download the Luxvora Whitepaper:",
    downloadUrl,
    "",
    "This link is available for 15 minutes. After that, request the whitepaper again to receive a new link.",
    "Please keep this link private.",
    "",
    "Kind regards,",
    siteConfig.name,
    siteConfig.address,
    siteConfig.email,
  ].join("\n");
}

async function writeDevOutbox(to: string, downloadUrl: string, name: string) {
  const dir = path.join(process.cwd(), ".tmp", "whitepaper-outbox");
  await mkdir(dir, { recursive: true });
  const html = emailHtml(downloadUrl, name);
  await writeFile(
    path.join(dir, "latest.json"),
    JSON.stringify({ to, name, downloadUrl, sentAt: new Date().toISOString() }, null, 2),
    "utf8",
  );
  await writeFile(path.join(dir, "latest.html"), html, "utf8");
}

export async function sendWhitepaperEmail(to: string, downloadUrl: string, name = "") {
  const apiKey = envValue("RESEND_API_KEY");
  if (!apiKey) {
    if (envValue("NODE_ENV") === "production") {
      throw new Error("Whitepaper email is not configured. Set RESEND_API_KEY.");
    }
    await writeDevOutbox(to, downloadUrl, name);
    return { delivered: false as const };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress(),
      to: [to],
      subject: "Luxvora Whitepaper | Blockvora",
      html: emailHtml(downloadUrl, name),
      text: emailText(downloadUrl, name),
    }),
  });

  if (!response.ok) {
    throw new Error("Could not send the whitepaper email. Try again in a few minutes.");
  }
  return { delivered: true as const };
}
