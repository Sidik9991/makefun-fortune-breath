# The Feed Will Wait — Fortune in One Breath

[![make.fun · u-carbon-forge-fortune-in-one-breath-c5dd8626](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/Sidik9991/makefun-fortune-breath/rank.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/Sidik9991/makefun-fortune-breath/reward.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)

Entry for make.fun's [Fortune in One Breath](https://make.fun/c/u-carbon-forge-fortune-in-one-breath-c5dd8626) bounty: one line of fortune cookie wisdom for a human living in 2026, a single sentence of 80 characters or fewer.

## The entry

> The feed will wait; your attention will not come back.

(54 characters, one sentence.)

## How it works

`main.ts` (Node, no dependencies) holds ten candidate fortunes in two groups: seven initial candidates followed by three later challengers written to test whether a fresher angle could beat the early favourite. Every candidate is scored 0–2 on the bounty's five published judge criteria — a single-sentence fortune for a human in 2026 (×5), wise a week later (×4), memorable (×3), speaking to a life of screens, speed and uncertainty (×2), and generous counsel to carry (×1). The groups are not scored separately: all ten compete in one pool, and the highest weighted total wins at runtime, so a challenger only takes the entry if it genuinely outscores the first group. The program writes the winner to `/output/entry.txt`, then re-reads the file and validates the gate (UTF-8, 1–80 characters, non-blank, exactly one line). A candidate that fails the gate is dropped, never a fatal error.

Run it with:

```
node main.ts
```
