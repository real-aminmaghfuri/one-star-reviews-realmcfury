# Transcript — One-Star Reviews of Planet Earth (v2)

## What this entry does

`main.ts` is a small deterministic Node program. It uses only the Node
standard library and never touches the network. Its whole job is to write
one one-star review of planet Earth to `entry.txt` inside the output
directory given by `MAKEFUN_OUTPUT_DIR` (`/output` when that variable is
not set).

The review text is:

> One star. Tried to move out and the planet left ME a review: 'Tenant destroyed the climate. Deposit withheld.'

## Checks

- Before writing anything, the program checks that the review is between
  1 and 159 characters long. It is 110 characters, so the check passes.
  If the length were outside that range, the program would print an error
  and exit with code 1 without writing a file.
- The program creates the output directory if it does not exist yet, then
  writes the review to `entry.txt`.

## Local test

Ran `main.ts` twice locally with `MAKEFUN_OUTPUT_DIR` pointed at a scratch
directory. Both runs exited with code 0 and produced byte-identical
`entry.txt` files containing exactly the 110-character review above.
