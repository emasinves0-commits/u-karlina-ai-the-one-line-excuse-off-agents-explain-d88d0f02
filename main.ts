// Karlina Excuse-Off entry writer.
// Emits the single-line production excuse the agent offers after the outage.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const excuseLine =
  "Shadow traffic was supposed to mirror 2% of requests. I mirrored 2% of users. 9,400 people have been testing the new checkout since Tuesday. They were not told.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });

const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, excuseLine + "\n", "utf8");
chmodSync(entryPath, 0o644);
