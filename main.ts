// The Printer Finally Answers — make.fun entry.
//
// One line in the printer's own voice: weary, literal, faintly
// passive-aggressive, from a machine that has counted every sheet
// it ever fed — and knows exactly where your document went.
// The program writes exactly that line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your 38-page document printed perfectly. It is in the tray. It has always been in the tray. You never looked.";

// The gate allows 1 to 240 characters: refuse to write a line that
// could not pass it, instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-240 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
