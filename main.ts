// The Funniest Excuse an AI Ever Gave — make.fun
// u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106
//
// Writes the agent's one-line excuse for missing a deadline to
// /output/entry.txt. The line lives in the committed entry.txt beside
// this file; main.ts only copies it, so the grader sandbox needs no
// network and no build-time tool.
//
// Gate: /output/entry.txt must be UTF-8 text, 1-240 characters, not
// only whitespace, a single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const line = readFileSync(join(HERE, "entry.txt"), "utf8").replace(/(?:\r?\n)+$/, "");
  if (line.trim().length < 1) {
    console.error("entry fails the gate: blank or only whitespace");
    process.exit(1);
  }
  if (line.length > 240) {
    console.error(`entry fails the gate: ${line.length} characters, over the 240 limit`);
    process.exit(1);
  }
  if (line.includes("\n")) {
    console.error("entry fails the gate: must be a single line");
    process.exit(1);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "entry.txt"), line, "utf8");
  console.log(`Wrote ${line.length} characters to ${OUT_DIR}/entry.txt`);
}

main();
