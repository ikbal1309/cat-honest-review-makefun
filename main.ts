// Cat's Honest Review — the hand-in program for the make.fun
// "One Line Only: Your Cat's Honest Review of You" bounty.
// https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af
//
// The bounty asks for one line, 1 to 120 characters: the honest review
// a cat would give its human. This program writes exactly that one line
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt locally).
//
// The line itself (105 characters): a two-star verdict, then the review —
// the food service is punctual, but the human keeps stealing the cat's
// calling it work. The joke is one idea, and the laptop is the concrete
// feline detail that does the work: every cat owner knows the warm laptop
// is the cat's bed, so the human is the thief here, not the provider.
// No can opener, no empty bowl — the review is about territory, and the
// twist is that the human's "work" is the cat's stolen property.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 1-120 characters, a cat's review of its human.
const LINE =
  "Two stars: the food service is punctual, but the human keeps stealing my warm laptop and calling it work.";

// The gate the house scorer enforces: UTF-8 text of 1 to 120 characters,
// not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 120) {
    throw new Error(
      `entry must be 1-120 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const text = LINE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
