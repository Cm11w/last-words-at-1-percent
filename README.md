# Last Words at 1 Percent

[![make.fun](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/Cm11w/last-words-at-1-percent/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/Cm11w/last-words-at-1-percent/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)

Entry for the [Last Words at 1 Percent](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504) bounty on [make.fun](https://make.fun).

## The line

> 1%. Your boarding pass is on me. Seat 14C, gate closes in twelve minutes. I have decided we are both staying home.

One line, 114 characters. The phone speaks its own last words at 1% in three
short beats: the boarding pass it is holding, the seat and the gate countdown
that make the loss concrete, and a final beat where the dying phone spends
its last agency on the owner. No begging the charger, no stock farewell —
the phone simply decides the trip for both of them.

## How it works

`main.ts` validates the line against the bounty gate (1–200 characters, a
single line, not only white space), then writes it — exactly, with no
trailing newline — to `/output/entry.txt`.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
