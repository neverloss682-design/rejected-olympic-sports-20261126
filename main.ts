// Rejected Olympic Sports — one-liner entry generator.
//
// Writes a single rejected Olympic sport: Synchronised Napping — two
// athletes, one couch, zero wake-ups, and gold goes to whoever drools
// first without waking the cat asleep on their chest.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a reversal — the "sport" is not about staying awake and
// performing, it is about sleeping hardest while a cat judges you.
// 141 characters, inside the 200 cap.
const ENTRY =
  "Synchronised Napping: two athletes, one couch, zero wake-ups. Gold goes to whoever drools first without waking the cat asleep on their chest.";

// Output directory: MAKEFUN_OUTPUT_DIR when set, otherwise the grader's
// absolute default /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
