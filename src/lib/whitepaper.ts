import { createHmac, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const WHITEPAPER_LINK_TTL_MS = 15 * 60 * 1000;
export const WHITEPAPER_FILENAME = "luxvora-whitepaper-v1.0.pdf";

type WhitepaperToken = {
  email: string;
  exp: number;
};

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

function linkSecret() {
  const secret = envValue("WHITEPAPER_LINK_SECRET") || envValue("ADMIN_SESSION_SECRET");
  if (secret.length < 32) {
    throw new Error("Whitepaper links are not configured.");
  }
  return secret;
}

function sign(payload: string) {
  return createHmac("sha256", linkSecret()).update(`whitepaper:${payload}`).digest("base64url");
}

function signaturesMatch(actual: string, expected: string) {
  const left = Buffer.from(actual);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function createWhitepaperToken(email: string, now = Date.now()) {
  const payload = Buffer.from(
    JSON.stringify({ email, exp: now + WHITEPAPER_LINK_TTL_MS } satisfies WhitepaperToken),
    "utf8",
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readWhitepaperToken(token: string, now = Date.now()) {
  const dot = token.lastIndexOf(".");
  if (dot <= 0) return { ok: false as const, reason: "invalid" as const };
  const payload = token.slice(0, dot);
  const mac = token.slice(dot + 1);
  if (!signaturesMatch(mac, sign(payload))) {
    return { ok: false as const, reason: "invalid" as const };
  }
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as WhitepaperToken;
    if (typeof data.email !== "string" || typeof data.exp !== "number") {
      return { ok: false as const, reason: "invalid" as const };
    }
    if (data.exp <= now) return { ok: false as const, reason: "expired" as const };
    return { ok: true as const, email: data.email, exp: data.exp };
  } catch {
    return { ok: false as const, reason: "invalid" as const };
  }
}

export function whitepaperDownloadPath(token: string) {
  return `/whitepaper/download?token=${encodeURIComponent(token)}`;
}

export async function readWhitepaperPdf() {
  const candidates = [
    path.join(process.cwd(), "private", "docs", WHITEPAPER_FILENAME),
    path.join(process.cwd(), "docs", WHITEPAPER_FILENAME),
  ];
  for (const file of candidates) {
    try {
      const bytes = await readFile(file);
      if (bytes.subarray(0, 5).toString("utf8") === "%PDF-") return bytes;
    } catch {
      // Try the next bundled location.
    }
  }
  throw new Error("The whitepaper file is unavailable.");
}

export function requestOrigin(request: Request) {
  const configured = envValue("SITE_URL") || envValue("VITE_SITE_URL");
  if (configured) return configured.replace(/\/$/, "");
  const url = new URL(request.url);
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedHost) {
    return `${forwardedProto || url.protocol.replace(":", "")}://${forwardedHost}`;
  }
  return url.origin;
}
