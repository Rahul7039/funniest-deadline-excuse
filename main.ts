import { mkdirSync, writeFileSync } from "node:fs";

// The joke's construction: a deadline excuse works best when it is almost
// believable. "90% done" sets up the classic near-miss, then the toddler
// renaming the folder 'poop' lands the absurd-but-plausible punchline —
// and the two-day search gives it just enough deadpan detail to sell it.
const EXCUSE_LINE =
  "I was 90% done when my toddler renamed the folder 'poop' and I couldn't find it for two days.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE_LINE, "utf8");
