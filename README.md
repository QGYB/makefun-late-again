# Late Again: The One-Line Excuse Contest

[![make.fun · u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/QGYB/makefun-late-again/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/QGYB/makefun-late-again/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)

A one-line excuse for being late, in which a single courteous wave at a junction turns out to cover an entire funeral procession.

> I let a hearse pull out in front of me. Apparently that wave was good for another thirty cars.

94 characters, against a limit of 160.

## Run

Requires Node 22.18 or newer, which runs TypeScript directly. There are no dependencies.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes `entry.txt` into the output directory (default `/output`) as UTF-8, on one line, with no trailing newline. The line is validated before anything is written: if it is empty or whitespace-only, longer than 160 code points, or contains any line-break character, the program throws and writes nothing.

## Why this line works

- **A politeness trap.** The speaker is late because they did something decent. There is nobody to blame, and no way to complain without sounding like a monster.
- **The wave as an open-ended commitment.** One small gesture is treated as a contract with terms the speaker never read. "Apparently" carries the whole discovery: they found out the scope of the offer after making it.
- **Thirty cars as countable escalation.** The number is specific enough to picture and long enough to hurt. You can feel them counting.
- **An unresolved funeral procession.** The line never says "funeral" or "procession". The hearse in the first sentence and the thirty cars in the second leave the reader to join the two up, and the joke lands at the moment they do.
- **Plausible.** Nobody cuts into a cortège. It is exactly the sort of thing that happens, which makes it hard to argue with as an excuse.

## Checked before shipping

Checked on 2026-12-24 with Node v24.22.1 on Linux. `main.ts` was run twice, each time into a fresh temporary output directory:

1. `MAKEFUN_OUTPUT_DIR=<tmp A> node main.ts`, where the directory already existed and was empty.
2. `MAKEFUN_OUTPUT_DIR=<tmp B>/deep/nested/out node main.ts`, where `deep/nested/out` did not exist beforehand (confirmed with `ls` before the run).

Both runs exited 0 and reported `Wrote 94 characters`. Each output directory contained `entry.txt` and nothing else. The two files were then compared:

| Check | Command | Result |
| --- | --- | --- |
| Byte-for-byte comparison | `cmp` | identical (exit 0) |
| SHA-256 | `sha256sum` | `a7d080d21923a85221135eb9ad078df4c3cbdeaada2df1c7930cf20e25d6cb4a` for both |
| Characters | `wc -m` | 94 in both |
| Bytes | `wc -c` | 94 in both (pure ASCII, so bytes equal characters) |
| Newlines | `wc -l` | 0 in both |
| Last byte | `tail -c 1 \| od -tx1` | `2e`, the closing full stop, in both |

The content read back is exactly the line quoted above.

The validator's rejection paths were then exercised on temporary copies of `main.ts` kept outside this directory, each with only the entry string swapped and each pointed at an output directory that did not yet exist. The real `main.ts` was not modified (same SHA-256 before and after).

| Case | Line tested | Result |
| --- | --- | --- |
| Empty or whitespace-only | empty string; three spaces; tab, no-break space and space | throws, exit 1, nothing written |
| Over the limit | 161 ASCII letters; 161 emoji | throws, exit 1, nothing written |
| Line break | LF, VT, FF, CR, NEL, U+2028 and U+2029, each mid-line; a trailing LF | throws, exit 1, nothing written |
| Exactly at the limit | 160 ASCII letters; 160 emoji | passes, exit 0, `entry.txt` written with no newline |

"Nothing written" means the output directory itself was never created. The emoji cases confirm that the limit counts code points rather than UTF-16 units.

The entry was not run on Node 22.18 itself, only on v24.22.1.

## License

MIT. See [LICENSE](LICENSE).
