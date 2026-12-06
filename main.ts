// u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f:
// "One Line, 2027: The Bold Bitcoin and AI Call".
//
// The entry is one bold, falsifiable prediction naming Bitcoin, AI and
// 2027 together, with a concrete number: Bitcoin crosses $100,000 in
// 2027, driven by AI agents paying each other in BTC, and by December
// one AI-run fund holds more Bitcoin than Tesla (about 9,720 BTC) —
// a claim a reader in 2027 can check and call wrong. Grounded in live
// prices checked 2026-12-05: Bitcoin near $43,000 after shedding
// roughly a third in a week, so $100,000 is a real reclaim, not a
// gentle extrapolation.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Bitcoin crosses $100,000 in 2027 because AI agents will pay each other in BTC \u2014 by December, one AI-run fund holds more Bitcoin than Tesla.";

// Guard: the gate rejects entries over 180 characters, so fail loudly
// here rather than shipping an invalid entry.
if ([...TEXT].length > 180) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 180 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
