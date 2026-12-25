import { siteConfig } from "@/config/site";

export function looksLikeHtml(value: string) {
  return /<\/?[a-z][\s\S]*>/i.test(value);
}

export function escapeEmailText(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function sanitizeEmailHtml(html: string) {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, "")
    .replace(/<object[\s\S]*?>[\s\S]*?<\/object>/gi, "")
    .replace(/<embed[\s\S]*?>/gi, "")
    .replace(/<link[\s\S]*?>/gi, "")
    .replace(/<meta[\s\S]*?>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(['"])\s*javascript:[\s\S]*?\2/gi, '$1="#"');
}

export function emailLogoUrl(siteUrl?: string) {
  const fallback =
    typeof process !== "undefined"
      ? process.env["SITE_URL"] || process.env["VITE_SITE_URL"] || ""
      : "";
  const base = String(siteUrl || fallback || "https://www.blockvora.org").replace(/\/$/, "");
  return `${base}${siteConfig.logo}`;
}

export const DEFAULT_FROM_EMAIL = `Blockvora Recruitment <${siteConfig.email}>`;

function envFromAddress() {
  if (typeof process === "undefined") return "";
  return (
    process.env["RESEND_FROM_EMAIL"] ||
    process.env["WHITEPAPER_FROM_EMAIL"] ||
    process.env["RECRUITMENT_FROM_EMAIL"] ||
    ""
  );
}

function allowedSenderDomains() {
  const domains = new Set(["blockvora.org"]);
  for (const value of [envFromAddress(), DEFAULT_FROM_EMAIL, siteConfig.email]) {
    const parsed = parseSenderFrom(value, { skipDomainCheck: true });
    const address = parsed ? senderAddress(parsed) : value.includes("@") ? value.trim().toLowerCase() : "";
    const domain = address.split("@")[1];
    if (domain) domains.add(domain);
  }
  return domains;
}

export function parseSenderFrom(value: string, options?: { skipDomainCheck?: boolean }) {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 200 || /[\r\n]/.test(trimmed)) return null;
  const angled = /^(.*)<([^<>]+)>$/.exec(trimmed);
  const address = (angled?.[2] ?? trimmed).trim().toLowerCase();
  const name = angled?.[1]?.trim().replace(/^"|"$/g, "") ?? "";
  if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(address)) return null;
  if (!options?.skipDomainCheck) {
    const domain = address.split("@")[1] ?? "";
    if (!allowedSenderDomains().has(domain)) return null;
  }
  if (name && (/[<>\r\n]/.test(name) || name.length > 80)) return null;
  return name ? `${name} <${address}>` : address;
}

export function senderAddress(from: string) {
  const angled = /<([^<>]+)>$/.exec(from.trim());
  return (angled?.[1] ?? from).trim().toLowerCase();
}

export const EMAIL_TEXT_FOOTER = "Best regards,\nBlockvora Recruitment Team";

export function withEmailTextFooter(text: string) {
  const trimmed = text.trim();
  if (trimmed.endsWith(EMAIL_TEXT_FOOTER)) return trimmed;
  return `${trimmed}\n\n${EMAIL_TEXT_FOOTER}`;
}

export function wrapEmailHtml(bodyHtml: string, logoUrl = emailLogoUrl()) {
  return `<div style="margin:0;padding:24px;background:#f6f7f9;font-family:Arial,Helvetica,sans-serif;color:#222222;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #dddddd;border-radius:12px;overflow:hidden;">
    <div style="padding:20px 32px;border-bottom:1px solid #eeeeee;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="vertical-align:middle;padding-right:12px;">
            <img src="${logoUrl}" alt="${siteConfig.name}" width="56" height="56" style="display:block;width:56px;height:56px;border:0;" />
          </td>
          <td style="vertical-align:middle;font-size:22px;font-weight:700;color:#171717;letter-spacing:-0.02em;">${siteConfig.name}</td>
        </tr>
      </table>
    </div>
    <div style="padding:28px 32px 32px;">${bodyHtml}</div>
    <div style="padding:20px 32px;border-top:1px solid #eeeeee;background:#f8f9fb;">
      <p style="margin:0;font-size:14px;line-height:1.6;color:#222222;">Best regards,<br>Blockvora Recruitment Team</p>
    </div>
  </div>
</div>`;
}

export function toEmailHtml(body: string) {
  const trimmed = body.trim();
  if (looksLikeHtml(trimmed)) return sanitizeEmailHtml(trimmed);
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#222222;white-space:pre-wrap;">${escapeEmailText(trimmed)}</div>`;
}

export function toEmailText(body: string) {
  return body
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .trim();
}

export function defaultFromEmail() {
  return parseSenderFrom(envFromAddress()) || DEFAULT_FROM_EMAIL;
}
