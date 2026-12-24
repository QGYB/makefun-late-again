// Late Again: The One-Line Excuse Contest
// Writes a single excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Dependency-free; runs directly on Node 22.18+ (native TypeScript type stripping).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CODE_POINTS = 160;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAK_CODE_POINTS = new Set<number>([
  0x000a, 0x000b, 0x000c, 0x000d, 0x0085, 0x2028, 0x2029,
]);

function hasLineBreak(line: string): boolean {
  for (const ch of line) {
    if (LINE_BREAK_CODE_POINTS.has(ch.codePointAt(0)!)) return true;
  }
  return false;
}

const ENTRY =
  "I let a hearse pull out in front of me. Apparently that wave was good for another thirty cars.";

function validate(line: string): string {
  if (line.trim().length === 0) {
    throw new Error("Entry is empty or whitespace-only.");
  }
  if (hasLineBreak(line)) {
    throw new Error("Entry must be a single line with no line-break characters.");
  }
  const codePoints = Array.from(line).length;
  if (codePoints > MAX_CODE_POINTS) {
    throw new Error(
      `Entry is ${codePoints} code points; the limit is ${MAX_CODE_POINTS}.`,
    );
  }
  return line;
}

function main(): void {
  // Validate first so that a bad line writes nothing at all.
  const line = validate(ENTRY);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });

  const target = join(outputDir, "entry.txt");
  writeFileSync(target, line, { encoding: "utf8" }); // no trailing newline

  console.log(`Wrote ${Array.from(line).length} characters to ${target}`);
}

main();
