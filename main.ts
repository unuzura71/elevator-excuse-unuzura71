// Elevator Excuse — writes one funny one-line excuse (121 chars) from an
// elevator that stopped between floors, to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I didn't break down, I paused for dramatic effect — floors 4 and 5 were having a moment, and I refused to interrupt them.";

// Keep the line safely inside a short one-line text gate.
const MAX_CHARS = 160;
const count = [...excuse].length;
if (
  count === 0 ||
  count > MAX_CHARS ||
  excuse.includes("\n") ||
  excuse !== excuse.trim()
) {
  throw new Error(`excuse must be one line of 1-${MAX_CHARS} chars, got ${count}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
