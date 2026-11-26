// main.ts — Funniest Lost Sock Status Update
//
// Writes one status update, in the voice of a lost sock, to /output/entry.txt.
// The gate accepts UTF-8 text of 1 to 120 characters, not only whitespace, so
// the line is validated here before it is written. The program is fully
// deterministic: the same line, byte for byte, on every run. It never reads
// the network, the environment or any file outside this repository, and it
// never removes the output directory (the grader mounts it).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The status update. A sock that ended up inside the vacuum cleaner bag,
// reporting in like a small, weary civil servant: the dust bunnies elected
// it mayor, and its platform is lint. No dryer, no missing partner — the
// joke turns the obvious sock material somewhere the judge has not seen.
export const STATUS_UPDATE =
  "Day 9 in the vacuum bag. The dust bunnies elected me mayor. I ran on a platform of lint.";

// The bounty caps a status update at 120 characters.
export const MAX_CHARS = 120;

// The exact output path the kit's RULES.txt requires. An optional first
// argument overrides it, only so the line can be checked locally without
// touching the grader's mount; the default is always /output/entry.txt.
export const OUTPUT_PATH = "/output/entry.txt";

function outputPath(argv: string[]): string {
  const override = argv[2];
  if (override === undefined || override.trim().length === 0) {
    return OUTPUT_PATH;
  }
  return override;
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("status update must not be empty or only whitespace");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `status update is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("status update must be a single line");
  }
}

function main(argv: string[]): void {
  const path = outputPath(argv);
  validate(STATUS_UPDATE);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, STATUS_UPDATE, "utf8");
  console.log(
    `Wrote ${STATUS_UPDATE.length}-character status update to ${path}`,
  );
}

main(process.argv);
