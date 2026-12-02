import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-star review this entry submits. Kept as a single constant so the
// text, the length check, and the written file can never drift apart.
const REVIEW =
  "One star. Tried to move out and the planet left ME a review: 'Tenant destroyed the climate. Deposit withheld.'";

// The competition only accepts entries from 1 to 159 characters long.
const MIN_CHARS = 1;
const MAX_CHARS = 159;

function main(): void {
  const length = REVIEW.length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    console.error(
      `Review is ${length} characters; entries must be ${MIN_CHARS}-${MAX_CHARS} characters.`,
    );
    process.exit(1);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
}

main();
