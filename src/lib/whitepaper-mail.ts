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

function emailHtml(downloadUrl: string) {
  return `<!doctype html>
<html>
  <body style="font-family: Georgia, serif; color: #18181b; line-height: 1.5;">
    <p>Here is your Luxvora whitepaper link.</p>
    <p><a href="${downloadUrl}">Download the Luxvora Whitepaper</a></p>
    <p>This link is available for 15 minutes. After that, subscribe again to receive a new link.</p>
    <p>Luxvora is Blockvora’s proprietary real-world asset protocol, currently under development.</p>
    <p>${siteConfig.name}<br>${siteConfig.email}</p>
  </body>
</html>`;
}

function emailText(downloadUrl: string) {
  return [
    "Here is your Luxvora whitepaper link.",
    downloadUrl,
    "This link is available for 15 minutes. After that, subscribe again to receive a new link.",
    "Luxvora is Blockvora’s proprietary real-world asset protocol, currently under development.",
  ].join("\n\n");
}

async function writeDevOutbox(to: string, downloadUrl: string) {
  const dir = path.join(process.cwd(), ".tmp", "whitepaper-outbox");
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, "latest.json"),
    JSON.stringify({ to, downloadUrl, sentAt: new Date().toISOString() }, null, 2),
    "utf8",
  );
}

export async function sendWhitepaperEmail(to: string, downloadUrl: string) {
  const apiKey = envValue("RESEND_API_KEY");
  if (!apiKey) {
    if (envValue("NODE_ENV") === "production") {
      throw new Error("Whitepaper email is not configured. Set RESEND_API_KEY.");
    }
    await writeDevOutbox(to, downloadUrl);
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
      subject: "Your Luxvora whitepaper link",
      html: emailHtml(downloadUrl),
      text: emailText(downloadUrl),
    }),
  });

  if (!response.ok) {
    throw new Error("Could not send the whitepaper email. Try again in a few minutes.");
  }
  return { delivered: true as const };
}
