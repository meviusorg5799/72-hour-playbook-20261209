// 72-Hour Zero-Capital $500 Playbook — entry writer (Node 22 stdlib only).
// Copies entry.txt beside this script to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt) and enforces the 1–1000 character gate.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(scriptDir, "entry.txt"), "utf8");

// Count Unicode code points, not UTF-16 units or bytes, so the gate
// matches the scorer's 1–1000 character rule for UTF-8 text.
const charCount = [...entry].length;

if (entry.trim().length === 0 || charCount < 1 || charCount > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${charCount} chars) to ${outDir}`);
