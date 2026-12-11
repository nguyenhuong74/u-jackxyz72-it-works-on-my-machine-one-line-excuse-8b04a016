// Entry for "It Works on My Machine: One Line Excuse" (make.fun).
// Writes a single original excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, assembled from its three confessions so each specific
// detail (stale cache, undocumented env var, 3 a.m. witness) stays
// visible in the code as well as in the line.
function buildLine(): string {
  const parts = [
    "It works on my machine \u2014 because my cache is still serving last Tuesday's build,",
    "the one undocumented env var is TEMP_FINAL_v2,",
    "and the CEO watched it die at 3 a.m.",
  ];
  return parts.join(" ");
}

// The gate requires 1-200 characters, one line, not only whitespace.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
}

const LINE = buildLine();
validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
