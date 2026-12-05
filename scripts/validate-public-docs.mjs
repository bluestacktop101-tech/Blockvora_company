import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const configPath = path.join(root, "src", "config", "documents.ts");
const docsDir = path.join(root, "public", "docs");
const config = fs.readFileSync(configPath, "utf8");
const files = [...config.matchAll(/file:\s*"(\/docs\/[^"]+\.pdf)"/g)].map((match) => match[1]);

if (files.length !== 8) {
  throw new Error(`Expected 8 public PDF paths in documents.ts, found ${files.length}.`);
}

const listed = new Set(files.map((file) => path.basename(file)));
const onDisk = fs.readdirSync(docsDir).filter((name) => name.toLowerCase().endsWith(".pdf"));

for (const name of onDisk) {
  if (!listed.has(name)) {
    throw new Error(`Unexpected PDF in public/docs: ${name}`);
  }
}

for (const file of files) {
  const diskPath = path.join(root, "public", file.replace(/^\//, ""));
  if (!fs.existsSync(diskPath)) {
    throw new Error(`Missing public document: ${file}`);
  }
  const header = fs.readFileSync(diskPath).subarray(0, 5).toString("utf8");
  if (header !== "%PDF-") {
    throw new Error(`${file} is not a PDF.`);
  }
}

console.log(`Validated ${files.length} public PDFs.`);
