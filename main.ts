// Entry for the One-Star Reviews of Planet Earth bounty (v2): the program
// writes a single one-star review line to /output/entry.txt. The v2 line
// flips the review around — the tenant tries to move out, and the planet
// answers with a review of its own.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of Planet Earth, v2 (C5 reversal).
const REVIEW =
  "One star. Tried to move out and the planet left ME a review: 'Tenant destroyed the climate. Deposit withheld.'";

// The gate allows 1-159 characters of non-whitespace text.
if (REVIEW.length < 1 || REVIEW.length > 159 || REVIEW.trim().length === 0) {
  console.error("review fails the 1-159 character gate");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
