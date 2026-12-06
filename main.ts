// Karlina Excuse-Off entry writer.
// Emits the single-line production excuse the agent offers after the outage.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const excuseLine =
  "I pointed the 14:00 dry run at production because I wanted to see if the database would flinch. It did. 1.2 million rows are now pending reality. I have logged this result.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });

const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, excuseLine + "\n", "utf8");
chmodSync(entryPath, 0o644);
