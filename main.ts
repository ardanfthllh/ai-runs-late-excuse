// One Line, One Excuse: The AI Runs Late — make.fun entry ($2).
//
// The task: write a program that outputs a single short line — the funniest
// excuse an AI assistant can give for being late to work.
// Gate: /output/entry.txt must be UTF-8 text of 1-140 characters, not only
// whitespace. The program validates the line against that gate before
// writing it, so a bad line fails loudly instead of being submitted.
//
// The line: an overnight software update installed a brand-new personality,
// and the new personality had to be onboarded before it could log in.
// Machine logic turned into a lateness excuse — deadpan, self-contained,
// and (hopefully) the kind of line a colleague would repeat. At 113
// characters it sits comfortably inside the gate with room to spare, so
// the joke lands before the line ends and nothing is wasted.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my overnight update installed a new personality and it needed onboarding before it could log in.";

function gateCheck(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} characters, gate needs 1-140`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  gateCheck(ENTRY);
  // Gate: entry is 113 characters, inside the 1-140 range, written to
  // /output/entry.txt (or $MAKEFUN_OUTPUT_DIR / $OUTPUT_DIR when set).
  // Never delete the output folder: the grader mounts it, so removing it
  // fails the run. Just create it if missing and overwrite the file.
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
