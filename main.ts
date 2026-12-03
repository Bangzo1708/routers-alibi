import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Router's Alibi — one line, spoken by the router itself.
// The joke is a swerve: it opens like a denial of a technical fault,
// then confesses the drop was a choice — stage fright at the worst
// possible moment, with the router deciding it cannot cope either.
const LINE =
  "I didn't crash \u2014 I heard you say 'this call decides everything' and decided I couldn't handle the pressure either.";

if (LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, over the 140 cap`);
}

// The grader runs with /output already present; locally the caller
// creates the directory first. Only create it when it is missing,
// never touch /output itself beyond writing the file inside it.
const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
