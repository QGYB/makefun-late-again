import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "A woman on the bus asked me to watch her bag for a second. That was eleven stops ago.";

const MAX_CODE_POINTS = 160;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAK_CODE_POINTS = new Set([0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029]);

function validate(line: string): string {
  if (line.trim().length === 0) {
    throw new Error("Invalid entry: the line is empty or only whitespace.");
  }
  const chars = Array.from(line);
  if (chars.length > MAX_CODE_POINTS) {
    throw new Error(
      `Invalid entry: the line is ${chars.length} code points, the limit is ${MAX_CODE_POINTS}.`,
    );
  }
  if (chars.some((ch) => LINE_BREAK_CODE_POINTS.has(ch.codePointAt(0) ?? -1))) {
    throw new Error("Invalid entry: the line contains a line-break character.");
  }
  return line;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = validate(LINE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
