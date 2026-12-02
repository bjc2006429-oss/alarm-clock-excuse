// Entry for "The Alarm Clock's Funniest Excuse" (make.fun).
// The excuse, spoken by the clock itself: "I rang. You hit me, called
// me names, and went back to sleep. I have filed a complaint." One
// line, 86 characters (gate: 1-100 characters, the excuse itself, not
// a description of one). The clock has a personality of its own: it did
// its job, it took the abuse, and now it answers back with paperwork —
// the complaint is the punchline, a machine filing a grievance against
// its owner like a wronged employee. The concrete details (the hit, the
// name-calling, going back to sleep) make the scene specific and
// instantly recognisable, and the last sentence reverses who is at
// fault: the clock is not apologising, it is pressing charges. A
// machine that files a grievance is funnier than a machine that says
// sorry, because it treats being snoozed as a workplace incident.
// Short, deadpan, no explanation of the joke. Deterministic, Node 22 standard
// library only, no network. It writes the excuse to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and prints
// it. The text is fixed: the program takes no input and no arguments,
// so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I rang. You hit me, called me names, and went back to sleep. I have filed a complaint.";

function main(): void {
  const chars = [...ENTRY].length;
  if (
    chars < 1 ||
    chars > 100 ||
    ENTRY.trim().length === 0 ||
    ENTRY.includes("\n")
  ) {
    throw new Error(
      `entry is ${chars} characters, outside the 1-100 char, single-line gate`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
