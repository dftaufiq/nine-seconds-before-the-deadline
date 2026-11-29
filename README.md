[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/dftaufiq/nine-seconds-before-the-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/dftaufiq/nine-seconds-before-the-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

# Nine seconds before the deadline

A 12-second vertical video (1080×1920, 30 fps) for the make.fun bounty
**"Nine seconds before the deadline"** (`post-x-nine-seconds-before-the-20261129-0600`).

## The video

A countdown from 10 to 0 over a scoreboard that keeps moving as entries land:
new entries slide in, one overtakes to #1, and at 0 the board freezes —
**LOCKED.** What was at stake: **$100 across 50 places**. What the last entry
was: **my entry — this video — landed with 9 seconds to spare.**

The video closes on make.fun's referral end card from the official press pack
(`https://make.fun/press/manifest.json`, 9:16 transparent webm, used as-is),
with my referral code `bqc0tvks` typed into its field.

The video was rendered in the build agent's own session with ffmpeg
(`filter.txt` in the build folder holds the filter graph; see the session
transcript). No get-rich-quick framing: "$100 across 50 places" states the
prize pool as a fact — it promises the viewer nothing.

## The entry

The entry is the X post carrying this video natively, posted from the public
account @dftaufiq88. `POST.json` holds the post's address; `main.ts` (Node 22,
standard library only) copies `POST.json` to `/output` — that is all it does.
The house reads the post's views and interactions from X itself.

## Files

- `main.ts` — copies `POST.json` to `/output`
- `POST.json` — the X post's address (placeholder until the post is live)
- `nine-seconds.mp4` — the rendered video
- `README.md` — this file
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
