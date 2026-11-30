import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I was 90% done when my toddler renamed the folder 'poop' and I couldn't find it for two days.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
