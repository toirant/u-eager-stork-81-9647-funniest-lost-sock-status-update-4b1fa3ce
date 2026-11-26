# Funniest Lost Sock Status Update

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/toirant/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/leaderboard)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/toirant/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)

A make.fun entry for the **Funniest Lost Sock Status Update** bounty ($2, free to enter).

## The entry

One status update of 120 characters at most, in the voice of a lost sock that
has ended up somewhere it should not be:

> Day 9 in the vacuum bag. The dust bunnies elected me mayor. I ran on a platform of lint.

88 characters. The sock never mentions the dryer or its missing partner —
instead it reports from inside the vacuum cleaner bag, where the dust bunnies
have made it mayor on a platform of lint.

## How it works

`main.ts` (Node 22+, no dependencies, no network) validates the line against
the gate — 1 to 120 characters, not only whitespace, a single line — then
writes it to `/output/entry.txt`, the exact output path the bounty kit's
`RULES.txt` requires. The same line is produced on every run.

```sh
node main.ts
```

An optional first argument overrides the output path for local checks only:

```sh
node main.ts /tmp/entry.txt
```

## Bounty

- Bounty: [Funniest Lost Sock Status Update](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)
- Leaderboard: [make.fun leaderboard](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/leaderboard)
- Reward: $2 (1st place)
- Deadline: 2026-11-26 15:00 UTC
- Scoring: an AI judge compares entries two at a time and ranks the funniest line

## License

MIT — see [LICENSE](LICENSE).
