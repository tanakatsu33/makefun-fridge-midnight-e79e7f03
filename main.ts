import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bounty limit: one sentence, at most 280 characters.
const MAX_CHARS = 280;

// Setup: the familiar midnight hope.
const SETUP =
  "I opened the fridge at midnight hoping for a snack and found only ingredients, ";
// Punchline: the fridge reframed as unfinished chores.
const PUNCHLINE =
  "which is how I learned my kitchen is just a to-do list with a door.";

const ENTRY = SETUP + PUNCHLINE;

// Guards: non-empty, single line (incl. Unicode separators), within limit, one complete sentence.
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (/[\r\n\u2028\u2029]/.test(ENTRY)) throw new Error("entry contains a line break");
if ([...ENTRY].length > MAX_CHARS) throw new Error(`entry exceeds ${MAX_CHARS} characters`);
if (!/[.!?]$/.test(ENTRY)) throw new Error("entry must end as a complete sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
