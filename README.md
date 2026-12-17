# Advent of Code

My solutions to [Advent of Code](https://adventofcode.com/), an Advent calendar of programming puzzles. Written in TypeScript.

## Structure

| Folder | Year | Days |
|---|---|---|
| `adventOfCode24/` | 2024 | 2–24 |
| `adventOfCode25/` | 2025 | 1–12 |
| `adventOfCode26/` | 2026 | 1–3 (in progress) |

Each day has its own `dayN/` folder:

- `a.ts` / `b.ts` (or `dayNa.ts` / `dayNb.ts`): solutions to part one and part two,
- `package.json`, `tsconfig.json`: setup for that day.

The `day_/` folder is a template for starting a new day.

## Running

Puzzle inputs are not included. The author of Advent of Code asks people not to share them, since every player gets a different one. Download your own input from the website and save it in the day's folder as `input.txt`. The example input from the puzzle goes into `input-test.txt`.

Node.js 24 can run TypeScript directly:

```sh
cd adventOfCode25/day1
node a.ts
```

On older Node versions, use `npx tsx a.ts`.
