// The Printer Apology — make.fun entry
// Reads the entry line from entry.txt in this repo and writes it to
// the grader's output directory as entry.txt.
// Output dir resolution: MAKEFUN_OUTPUT_DIR first, then MAKEFUN_BOT_DIR
// (the grader's /bot is read-only; preferring BOT_DIR would die EACCES),
// falling back to /output.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
// The gate requires 1..120 characters, not only whitespace, and the
// entry is a single line: reject embedded newlines and count Unicode
// code points (not UTF-16 units) so the check matches the scorer.
const chars = [...text].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry length ${chars} chars outside 1..120`);
}
if (/\s/.test(text) === false && text.length === 0) {
  throw new Error("entry is only whitespace");
}
if (/[\r\n]/.test(text)) {
  throw new Error("entry must be a single line");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_BOT_DIR ||
  "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
// Verify the round trip: read back and compare byte for byte.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== text) {
  throw new Error("round-trip mismatch on entry.txt");
}
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
