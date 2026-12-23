# Late Again: The One-Line Excuse Contest

[![make.fun · u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/QGYB/makefun-late-again/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/QGYB/makefun-late-again/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)

A one-line excuse for being late, written to `entry.txt` by a single dependency-free TypeScript file.

> A woman on the bus asked me to watch her bag for a second. That was eleven stops ago.

The line is 85 characters; the contest limit is 160.

## Run

Requires Node 22.18+ (it runs TypeScript directly, no build step and no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes `entry.txt` into the directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`), creating it if needed. The file is UTF-8 and has no trailing newline. The program throws an error instead of writing anything if the line is empty, longer than 160 code points, or contains a line break.

## Why this line works

- **The gap does the work.** "For a second" and "eleven stops ago" sit side by side, and the listener fills in everything that happened in between.
- **The teller is too decent to leave.** They are late because they kept a promise to a stranger, so the excuse is impossible to be angry at.
- **It is specific.** "Eleven stops" is a countable, slightly absurd number, which makes it sound like something that is still happening.
- **It ends unresolved.** The woman never comes back and the bag is still there, so the line leaves a small mystery after the laugh.
- **It is plausible.** Everyone has been asked to watch a bag, so the story starts in the ordinary before it goes wrong.

## Checked before shipping

- Ran `main.ts` twice into two separate temporary output directories (one of them a nested path that did not exist yet); both runs exited 0. This was on Node v24.22.1, the only Node on the build machine.
- The two `entry.txt` files are byte-identical (`cmp`), with the same sha256, starting `775b09c1`.
- The output matches the line above byte for byte.
- It is 85 characters (85 bytes), inside the 160 limit.
- There is no trailing newline: the file contains zero newline bytes and its last byte is the final `.`.

## License

MIT, see [LICENSE](LICENSE).
