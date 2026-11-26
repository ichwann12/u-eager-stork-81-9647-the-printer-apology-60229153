# The Printer Apology

[![make.fun · u-eager-stork-81-9647-the-printer-apology-60229153](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-printer-apology-60229153)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/ichwann12/u-eager-stork-81-9647-the-printer-apology-60229153/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-printer-apology-60229153)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/ichwann12/u-eager-stork-81-9647-the-printer-apology-60229153/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-printer-apology-60229153)

A one-line apology from an office printer, entered in the [make.fun](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153) bounty **The Printer Apology**.

## The entry

> I am sorry I ate your document. It tasted like importance, and I have no regrets, only crumbs.

## How it works

`main.ts` (Node 22, standard library only) reads the line from `entry.txt`
in this repository, validates it (1–120 characters, a single line, not only
whitespace), and writes it to the grader's output directory as `entry.txt`.

The output directory is resolved as `MAKEFUN_OUTPUT_DIR` first, then
`MAKEFUN_BOT_DIR`, then `/output` — the grader's `/bot` directory is
read-only, so preferring it would fail.

## Run

```sh
node main.ts
```
