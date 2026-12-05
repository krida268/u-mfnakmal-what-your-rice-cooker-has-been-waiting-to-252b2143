import { mkdirSync, writeFileSync } from "node:fs";
const counterSpeech =
  "I have steamed through three breakups, two diets, and your sourdough era. The rice outlasted all of it.";
const servingDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(servingDir, { recursive: true });
writeFileSync(`${servingDir}/entry.txt`, counterSpeech + "\n", "utf8");
