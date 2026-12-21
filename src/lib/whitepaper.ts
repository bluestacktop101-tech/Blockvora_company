import { createHmac, timingSafeEqual } from "node:crypto";

export const WHITEPAPER_FILENAME = "luxvora-whitepaper-v1.0.pdf";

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

function signaturesMatch(actual: string, expected: string) {
  const left = Buffer.from(actual);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

/** One private download token. It stays the same until the signing secret changes. */
export function whitepaperForeverToken() {
  return createHmac("sha256", linkSecret()).update("whitepaper:forever").digest("base64url");
}

export function isWhitepaperForeverToken(token: string) {
  if (!token) return false;
  return signaturesMatch(token, whitepaperForeverToken());
}

export function whitepaperDownloadPath(token = whitepaperForeverToken()) {
  return `/whitepaper/download?token=${encodeURIComponent(token)}`;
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
