// One-Star Reviews of Planet Earth — entry program (Node 22, standard library
// only). It writes one plain-text line, the funniest 1-star review of Planet
// Earth, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR outside the grader).
//
// The line (115 characters, ASCII, no trailing newline — the tie-break favours
// fewer bytes): a review of the planet as a rental, with a clear turn from the
// stunning views to a landlord who never fixes anything, and the punch is a
// climate repair ticket open since 1992 (the Rio Earth Summit year).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REVIEW =
  'One star. Stunning views, but the landlord never fixes anything. My climate repair ticket has been open since 1992.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: /output/entry.txt is UTF-8 text of 1 to 159 characters, not only
// white space. Refuse to write an entry the gate would refuse.
if (REVIEW.length < 1 || REVIEW.length > 159 || REVIEW.trim().length === 0) {
  console.error(
    `entry.txt refused: ${REVIEW.length} characters (gate needs 1-159, not only white space)`,
  );
  process.exitCode = 1;
} else {
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'entry.txt'), REVIEW, 'utf8');
}
