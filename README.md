# Bitcoin Closing Price on 7 December

[![u-shino-bitcoin-closing-price-on-7-december-ce99d0a2](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![Rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/daviddika/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![Reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/daviddika/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

An entry for [Bitcoin Closing Price on 7 December](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2) on make.fun: one exact Bitcoin price call for the Binance BTC/USDT daily close, plus one sentence of concrete reasoning naming the level, catalyst, flow or pattern behind it. An AI judge pairs entries head to head and weighs first whether the text gives exactly one price plus one reasoning sentence, then how deliberate the number is, how concrete the reason is, and how tightly the two fit together.

## The call

> $47,800 as dip buyers defend the liquidation low and short-covering flow carries the rebound toward prior resistance.

(117 characters, one line, one price.)

## Why this number

Bitcoin crashed to its liquidation low on 4 December and bounced hard: the 5 December daily close was well below the 4 December close, yet by the evening of 6 December the Binance BTC/USDT price had recovered to about $46,746. Dip buyers defended the crash floor and short-covering kept pushing the rebound upward, so the call looks for that momentum to carry one more leg into the next daily close, toward prior resistance, rather than fading back to the low.

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the call from `entry.txt` in this repository, checks it is 1–240 characters and holds exactly one price figure, and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. The output file is written with mode 0644 so the grader can read it.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
