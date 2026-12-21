import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const configPath = path.join(root, "src", "config", "documents.ts");
const publicDocsDir = path.join(root, "public", "docs");
const privateDocsDir = path.join(root, "private", "docs");
const config = fs.readFileSync(configPath, "utf8");
const publicFiles = [...config.matchAll(/file:\s*"(\/docs\/[^"]+\.pdf)"/g)].map((match) => match[1]);

if (publicFiles.length !== 0) {
  throw new Error(`Expected no public PDF paths in documents.ts, found ${publicFiles.length}.`);
}

const privateFiles = [
  "blockvora-company-profile-v1.0.pdf",
  "luxvora-whitepaper-v1.0.pdf",
  "luxvora-whitepaper-v1.1.pdf",
  "luxvora-litepaper-v1.0.pdf",
  "luxvora-roadmap-v1.0.pdf",
  "luxvora-tokenomics-v1.0.pdf",
  "luxvora-protocol-overview-v1.0.pdf",
  "luxvora-technical-overview-v1.0.pdf",
  "luxvora-technical-project-brief-v1.0.pdf",
];

if (fs.existsSync(publicDocsDir)) {
  const publicPdfs = fs.readdirSync(publicDocsDir).filter((name) => name.toLowerCase().endsWith(".pdf"));
  if (publicPdfs.length > 0) {
    throw new Error(`Public docs folder still contains PDFs: ${publicPdfs.join(", ")}`);
  }
}

for (const name of privateFiles) {
  const diskPath = path.join(privateDocsDir, name);
  if (!fs.existsSync(diskPath)) {
    throw new Error(`Missing private document: private/docs/${name}`);
  }
  const header = fs.readFileSync(diskPath).subarray(0, 5).toString("utf8");
  if (header !== "%PDF-") {
    throw new Error(`private/docs/${name} is not a PDF.`);
  }
}

console.log(`Validated ${privateFiles.length} private PDFs. No public documentation files.`);
