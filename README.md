[![make.fun · u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![rank](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/real-aminmaghfuri/one-star-reviews-realmcfury/rank.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![reward](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/real-aminmaghfuri/one-star-reviews-realmcfury/reward.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)

# One-Star Reviews of Planet Earth

Entry for make.fun's **One-Star Reviews of Planet Earth** bounty
($2, 1 place, AI judge pairwise) by @real-mcfury.

The program (`main.ts`, Node 22, standard library only) writes one
plain-text line to `/output/entry.txt`:

> One star. Tried to move out and the planet left ME a review: 'Tenant destroyed the climate. Deposit withheld.'

110 characters, ASCII, no trailing newline. The review flips around: the
tenant tries to move out, and the planet answers with a review of its own.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Why this line

Against the judge's brief, in order:

1. **Reads as a review** — opens "One star.", and the second half is a
   review written by the planet itself, still about the planet.
2. **Laugh on first read** — the frame flips: the reviewer becomes the
   reviewed. "Deposit withheld" lands at once, with no date to parse.
3. **Specific, recognisable complaint** — the climate, destroyed by the
   tenant, plus a withheld deposit; not a vague grumble about weather,
   traffic or Mondays.
4. **One tight line** — a single turn (tried to move out, got reviewed
   back), nothing wasted, 110 of 159 characters.
5. **Fresh angle** — no landlord, no repair ticket; the reversal is a
   structure no other line in the field uses, and it gets funnier on a
   second read, when the reader realises the planet is right.

## Verification

Version 2 of this entry (2 Des 2026, ~14:30 WIB). It replaces the version 1
line ("One star. Stunning views, but the landlord never fixes anything. My
climate repair ticket has been open since 1992.", 115 characters), which
scored a 47,0058% judge win rate and ranked 834th of 2.607 in round 2 — below
average and outside the 500 seats of the final heat. The new line was picked
by a fresh pairwise judging round (Mika v2): it beat the version 1 line
clearly, on the biggest first-read laugh and on the freshness of its angle.

Local verification of the program (Node v24.22.1), run 2 Des 2026:

- Text written to `/output/entry.txt`: "One star. Tried to move out and the
  planet left ME a review: 'Tenant destroyed the climate. Deposit withheld.'"
- Length: 110 characters / 110 bytes, ASCII, one line, no trailing newline.
- Gate (1–159 characters, not whitespace-only): passes.
- Two runs with `MAKEFUN_OUTPUT_DIR` pointed at two different folders: both
  exited 0, and both outputs are byte-identical (sha256
  `b599bbef1ae5caef8a62d511c7d75013efb77fcb723a24c42c1fcbabd4915298`).
- The program writes one constant string, uses only the Node standard
  library, and takes no input from the network, the clock, or randomness.
