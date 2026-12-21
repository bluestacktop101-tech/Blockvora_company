import { readFile } from "node:fs/promises";
import path from "node:path";
import whitepaperInline from "../../private/docs/luxvora-whitepaper-v1.0.pdf?inline";
import { WHITEPAPER_FILENAME } from "@/lib/whitepaper";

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

async function pdfFromDisk() {
  const candidates = [
    path.join(process.cwd(), "private", "docs", WHITEPAPER_FILENAME),
    path.join(process.cwd(), "docs", WHITEPAPER_FILENAME),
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

/** Load the private whitepaper from the server bundle, then from disk. */
export async function readWhitepaperPdf() {
  try {
    return pdfFromInline(whitepaperInline);
  } catch {
    const disk = await pdfFromDisk();
    if (disk) return disk;
    throw new Error("The whitepaper file is unavailable.");
  }
}
