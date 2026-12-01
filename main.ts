import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your Fridge's Worst Advice — make.fun u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d
// One line of terrible advice from the fridge itself: it sabotages the
// owner's diet, then blames its own shelf instead of the owner's willpower.
// Single sentence, 119 characters, well inside the 1-280 gate.
const LINE =
  "I put the ice cream at eye level and buried the salad behind it, so your diet fails on my shelf, not on your willpower.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Deterministic gate guard (no wall-clock, no randomness, no network):
// the sealed scorer only accepts 1-280 non-whitespace characters.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate bounds: ${LINE.length} characters`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
