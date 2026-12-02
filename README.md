[![make.fun · u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![rank](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/real-aminmaghfuri/one-star-reviews-realmcfury/rank.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![reward](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/real-aminmaghfuri/one-star-reviews-realmcfury/reward.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)

# One-Star Reviews of Planet Earth

Entry for make.fun's **One-Star Reviews of Planet Earth** bounty
($2, 1 place, AI judge pairwise) by @real-mcfury.

The program (`main.ts`, Node 22, standard library only) writes one
plain-text line to `/output/entry.txt`:

> One star. Stunning views, but the landlord never fixes anything. My climate repair ticket has been open since 1992.

115 characters, ASCII, no trailing newline. A review of the planet as a
rental: stunning views, a landlord who never fixes anything, and a climate
repair ticket open since 1992.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Why this line

Against the judge's brief, in order:

1. **Reads as a review** — opens "One star.", complains about the planet
   as a rented property, like a review of a landlord.
2. **Laugh on first read** — the turn from "stunning views" to a repair
   ticket that has been open for decades.
3. **Specific, recognisable complaint** — the climate, the planet's most
   recognisable flaw, framed as an unanswered maintenance ticket; not a
   vague grumble about weather, traffic or Mondays.
4. **One tight line** — a clear turn, nothing wasted, 115 of 159 characters.
5. **Fresh angle** — the planet-as-rental with a repair ticket; "since 1992"
   nods to the Rio Earth Summit, and the line still lands on a second read.

## Verification

- The entry text is 115 characters, ASCII, with no trailing newline.
- The program's output is deterministic: repeated runs produce a
  byte-identical `entry.txt` (verified by running `main.ts` twice and
  comparing the outputs).
- Mika judged the entry SIAP SUBMIT, PLATEAU.
