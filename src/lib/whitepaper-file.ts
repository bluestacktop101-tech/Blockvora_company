import { readFile } from "node:fs/promises";
import path from "node:path";
import whitepaperV1Inline from "../../private/docs/luxvora-whitepaper-v1.0.pdf?inline";
import whitepaperV11Inline from "../../private/docs/luxvora-whitepaper-v1.1.pdf?inline";
import { isMobileOperatingSystem } from "@/lib/mobile-os";
import {
  whitepaperFilename,
  type WhitepaperEdition,
} from "@/lib/whitepaper";

function asPdf(bytes: Uint8Array) {
  if (bytes.subarray(0, 5).toString() !== "%PDF-") {
    throw new Error("The whitepaper file is unavailable.");
  }
  return bytes;
}

function pdfFromInline(value: string) {
  const comma = value.indexOf(",");
  const base64 = comma >= 0 ? value.slice(comma + 1) : value;
  return asPdf(Buffer.from(base64, "base64"));
}

async function pdfFromDisk(filename: string) {
  const candidates = [
    path.join(process.cwd(), "private", "docs", filename),
    path.join(process.cwd(), "docs", filename),
  ];
  for (const file of candidates) {
    try {
      return asPdf(await readFile(file));
    } catch {
      // Try the next bundled location.
    }
  }
  return null;
}

/** Windows receives whitepaper 1.0. Other desktop systems receive whitepaper 1.1. Mobile receives none. */
export function whitepaperEditionForRequest(request: Request): WhitepaperEdition | null {
  const userAgent = request.headers.get("user-agent") ?? "";
  const mobileHint = request.headers.get("sec-ch-ua-mobile");
  if (
    isMobileOperatingSystem(userAgent, {
      userAgentDataMobile: mobileHint === "?1",
    })
  ) {
    return null;
  }
  if (/Windows/i.test(userAgent) && !/Windows Phone/i.test(userAgent)) return "1.0";
  return "1.1";
}

/** Load the private whitepaper edition from the server bundle, then from disk. */
export async function readWhitepaperPdf(edition: WhitepaperEdition) {
  const filename = whitepaperFilename(edition);
  const inline = edition === "1.0" ? whitepaperV1Inline : whitepaperV11Inline;
  try {
    return { filename, bytes: pdfFromInline(inline) };
  } catch {
    const disk = await pdfFromDisk(filename);
    if (disk) return { filename, bytes: disk };
    throw new Error("The whitepaper file is unavailable.");
  }
}
