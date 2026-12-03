import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I held one percent through your breakup call, your ex's slideshow, and the 2 a.m. playlist; I died when you asked me to draft the 'u up?' text.";

// The laptop held on through the whole spiral; the text was the last straw.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error("excuse must be 1-200 characters");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
