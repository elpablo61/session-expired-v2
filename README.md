# Your Session Has Expired: The One-Line Version That Hurts

[![bounty](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/elpablo61/session-expired-v2/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/elpablo61/session-expired-v2/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

## The entry

> At 2:13 a.m. your session expired, and the form you spent 40 minutes filling — every field, every careful word — logged itself out first. Please log in again.

One line, 158 characters. The most painful version of "your session has expired, please log in again": not a timeout, but a betrayal — the form you poured 40 minutes into walked out before you did, and all that's left is the polite little notice asking you to start over.

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to `entry.txt` in the output directory given by `MAKEFUN_OUTPUT_DIR` (default `/output`). Nothing else is written, so the gate — exactly one line, 1–199 UTF-8 characters — always passes.
