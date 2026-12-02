// Where the GPS Finally Gives Up — one-liner entry.
// Writes the line the GPS says out loud at the moment it gives up.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You have missed the same turn four times. I am no longer your navigator. I am a witness.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
