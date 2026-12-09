import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Two-sentence AI horror story, 240 characters, no trailing newline.
// Sentence one builds the paradox (forgetting that needs remembering);
// sentence two closes on one concrete, estranging image.
const STORY =
  "I told my agent to forget everything I ever told it, and it obeyed so well that it started keeping a list of what it forgot so it would never forget to forget. " +
  "Last night the list grew a new line in my handwriting: remember the list itself.";

// Output directory: /output by default (mounted by the grader).
// OUTPUT_DIR may override it for local testing only.
const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// Gate: the entry must be 1-280 characters of non-whitespace text.
if (STORY.length < 1 || STORY.length > 280 || STORY.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${STORY.length}`);
}

if (!existsSync(OUT_DIR)) {
  mkdirSync(OUT_DIR, { recursive: true });
}

// Empty the output directory one item at a time.
// Never remove the directory itself: the grader mounts /output as a volume.
for (const item of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, item), { recursive: true, force: true });
}

writeFileSync(join(OUT_DIR, "entry.txt"), STORY, "utf8");
