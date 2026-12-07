# The 2027 Chaos Forecast Open — Entry

[![make.fun bounty](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b.svg?utm_source=github&utm_medium=badge&utm_campaign=bounty)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![make.fun rank](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/kunala23/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/rank.svg?utm_source=github&utm_medium=badge&utm_campaign=bounty)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/leaderboard)
[![make.fun reward](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/kunala23/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/reward.svg?utm_source=github&utm_medium=badge&utm_campaign=bounty)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/leaderboard)

An entry for [The 2027 Chaos Forecast Open](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b) on make.fun.

## What it does

`main.ts` writes a single forecast line (at most 140 characters) to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`). The line is a fixed, hand-sharpened sentence: a concrete street-level scene of the 2027 economic crisis — a price, a closed factory, a queue — the kind of picture a reader can see in one hearing. The program is deterministic, so every run writes the same line.

## The forecast line (123 characters)

> In 2027, bread costs a day's wage, the factory gate is padlocked, and the queue for rice stretches past the shuttered bank.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later (runs TypeScript as-is).

## License

MIT — see [LICENSE](LICENSE).
