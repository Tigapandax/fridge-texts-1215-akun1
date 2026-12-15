// thinking: The fridge as a dry, needy narrator who has watched this exact
// scene before. The specific timestamps (3:07, back since 2:40) make it
// observant rather than generic, "new food spawned" names the real 3am
// behavior everyone recognizes, and "I'm cold" flips the neediness onto
// the fridge before the final sting: you're not even hungry.
// thinking_revised: Trimmed an over-gate draft by cutting "close the door"
// — the grapes instruction already implies it — and kept the two timestamps,
// which do the observant work. The line now reads like a text sent mid-scene
// rather than a summary of one.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "3:07am. You're back, staring into me like new food spawned since 2:40. It hasn't. Eat the grapes and go to bed — I'm cold, and you're not even hungry.";

const length = [...entry].length;
if (length < 1 || length > 160) {
  throw new Error(`entry length ${length} outside gate 1-160`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`wrote /output/entry.txt (${length} chars)`);
