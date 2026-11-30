// The Funniest Gym Excuse — u-ronigrv-the-funniest-gym-excuse-59c7324c
// Writes one single-line excuse for skipping the gym to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace, exactly one line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My gym bag filed a restraining order after three weeks as a laundry basket, and honestly, I respect its boundaries.";

function validateEntry(text: string): void {
  if (typeof text !== "string" || text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

function verifyWritten(outPath: string, expected: string): void {
  const actual = readFileSync(outPath, "utf8");
  if (actual !== expected) {
    throw new Error(
      `write-back mismatch: expected ${expected.length} chars, got ${actual.length}`,
    );
  }
  if (!/^[\x20-\x7E]+$/.test(actual)) {
    throw new Error("entry must be plain printable ASCII on one line");
  }
  validateEntry(actual);
  console.log(`verified ${outPath}: ${actual.length} chars, exact match`);
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  verifyWritten(outPath, ENTRY);
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
