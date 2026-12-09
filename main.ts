// Your Cat's One-Line Review of Your Life Choices
// Writes the cat's one-line review of its human to /output/entry.txt.
// Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised: tighter opening ("He" instead of "My human"), the Oxford comma
// before the girlfriend for rhythm, and a closing beat — the cat stays
// only because the heating works. The punch now lands on the last word.
const ENTRY =
  "He traded naps, sunlight and a perfectly good lap for a job, a mortgage, and a girlfriend who calls me 'the other woman'. Two stars — the heating works, so I stay.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(ENTRY);
