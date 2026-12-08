// The houseplant's one-line review of its caretaker, written to /output/entry.txt.
// MAKEFUN_OUTPUT_DIR overrides the folder for a local run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Every new leaf, you photograph. Every dead one, you blame on the cat. We don't have a cat.";

const limit = 199;
// The judge reads exactly one line: no line breaks, no padding, 1 to 199 characters.
const chars = [...review].length;
if (chars > limit || review.trim() !== review || review === "" || /[\r\n]/.test(review)) {
  throw new Error(`review must be one trimmed line of 1-${limit} characters (got ${chars})`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), review, "utf8");
console.log(review);
