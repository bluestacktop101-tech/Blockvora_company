import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { createWhitepaperToken, requestOrigin, whitepaperDownloadPath } from "@/lib/whitepaper";
import { sendWhitepaperEmail } from "@/lib/whitepaper-mail";

const recentSends = new Map<string, number>();

function requiredEmail(value: unknown) {
  if (typeof value !== "string") throw new Error("Email is required.");
  const email = value.trim().toLowerCase();
  if (!email) throw new Error("Email is required.");
  if (email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Enter a valid email.");
  }
  return email;
}

function optionalText(value: unknown, label: string, max: number) {
  if (value == null || value === "") return "";
  if (typeof value !== "string") throw new Error(`Enter a valid ${label}.`);
  const text = value.trim().replace(/\s+/g, " ");
  if (text.length > max) throw new Error(`Enter a valid ${label}.`);
  return text;
}

async function saveSubscriber(email: string) {
  if (!isSupabaseConfigured) return;
  const { error } = await getSupabase().from("whitepaper_subscribers").insert({ email });
  if (!error) return;
  if (error.code === "23505") return;
  console.error("Could not save whitepaper subscriber:", error.message);
}

export const subscribeForWhitepaper = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    if (!input || typeof input !== "object") throw new Error("Invalid subscription.");
    const body = input as Record<string, unknown>;
    if (typeof body["website"] === "string" && body["website"].trim()) {
      throw new Error("Could not subscribe.");
    }
    return {
      email: requiredEmail(body["email"]),
      name: optionalText(body["name"], "name", 80),
      organization: optionalText(body["organization"], "company", 120),
    };
  })
  .handler(async ({ data }) => {
    const now = Date.now();
    const last = recentSends.get(data.email) ?? 0;
    if (now - last < 45_000) {
      throw new Error("A whitepaper link was just sent. Check your email, or wait a minute to resend.");
    }

    const downloadUrl = `${requestOrigin(getRequest())}${whitepaperDownloadPath(createWhitepaperToken(data.email, now))}`;
    await sendWhitepaperEmail(data.email, downloadUrl, data.name);
    await saveSubscriber(data.email);
    recentSends.set(data.email, now);
    return { ok: true as const };
  });
