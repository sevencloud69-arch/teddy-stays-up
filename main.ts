// TEDDY STAYS UP — a toddler's bedtime deal, negotiated in one line.
// Mock-judge winner of 5 original candidates (drafts-mockjudge-20261220b.md):
// real toddler logic — bedtime accepted, but a furry spy stays on duty.
// 87 of 120 gate characters, one line. Writes /output/entry.txt, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Okay, I go bed now, but Teddy stays up to check you're not having fun without me, deal?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
