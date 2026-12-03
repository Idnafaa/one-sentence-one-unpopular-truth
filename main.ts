// One Sentence, One Unpopular Truth
//
// Entry for the make.fun bounty of the same name. The program writes a
// single sentence — one brutally honest, slightly unpopular truth — to
// entry.txt in the output directory, where the contest's sealed gate
// checks it is UTF-8 text of 1 to 200 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The truth, picked from the four candidates scored in CANDIDATES.md.
// The judge is briefed to pick the line it would repeat to a friend the
// next day, so the winner is the one everybody has lived from both sides:
// it opens with a definition of adult friendship that sounds warm, then
// lets the ending do the damage — the friendship is the ritual of almost
// meeting, and it only ends when geography ends it. The sentence is
// assembled from its two beats so each half stays easy to tune.
const LINE = [
  "Half of adult friendship is two people saying",
  "'we should meet up soon' until one of them moves away.",
].join(" ");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
