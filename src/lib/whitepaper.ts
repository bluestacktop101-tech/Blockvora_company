import { createHmac, timingSafeEqual } from "node:crypto";

export const WHITEPAPER_LINK_TTL_MS = 15 * 60 * 1000;
export const WHITEPAPER_FILENAME_V1 = "luxvora-whitepaper-v1.0.pdf";
export const WHITEPAPER_FILENAME_V11 = "luxvora-whitepaper-v1.1.pdf";

export type WhitepaperEdition = "1.0" | "1.1";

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

/** One private download token. It stays the same until the signing secret changes. */
export function whitepaperForeverToken() {
  return createHmac("sha256", linkSecret()).update("whitepaper:forever").digest("base64url");
}

export function isWhitepaperForeverToken(token: string) {
  if (!token) return false;
  return signaturesMatch(token, whitepaperForeverToken());
}

export function createWhitepaperToken(email: string, now = Date.now()) {
  const payload = Buffer.from(
    JSON.stringify({ email, exp: now + WHITEPAPER_LINK_TTL_MS } satisfies WhitepaperToken),
    "utf8",
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readWhitepaperAccess(token: string, now = Date.now()) {
  if (isWhitepaperForeverToken(token)) {
    return { ok: true as const, kind: "forever" as const };
  }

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
    return { ok: true as const, kind: "timed" as const, email: data.email, exp: data.exp };
  } catch {
    return { ok: false as const, reason: "invalid" as const };
  }
}

export function whitepaperFilename(edition: WhitepaperEdition) {
  return edition === "1.0" ? WHITEPAPER_FILENAME_V1 : WHITEPAPER_FILENAME_V11;
}

export function whitepaperDownloadPath(token: string) {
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
