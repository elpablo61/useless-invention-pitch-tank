import { mkdirSync, writeFileSync } from "node:fs";

// One line, 200 characters or fewer: a named useless invention, pitched deadpan.
const entry =
  "The Umbrella 2.0 folds itself up the moment it rains, to protect itself. It has never once gotten wet. I have been soaked eleven times.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
