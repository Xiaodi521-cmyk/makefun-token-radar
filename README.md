[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/Xiaodi521-cmyk/makefun-token-radar/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/Xiaodi521-cmyk/makefun-token-radar/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

# Token launch radar

Built for the [make.fun bounty: Build the best token launch radar](https://make.fun/bounty/token-radar-01).

A program (`main.ts`, Node 22, standard library only) that reads the sealed
DefiLlama snapshot of 758 protocols, finds the ones that are still pre-token
(and not a wrapper, staking or bridge product of an already-launched token),
and ranks them by implied value if they launched a token.

How it ranks: implied value = TVL x category peer multiple (median
mcap/TVL of live protocols in the same category, or the global median
0.214x when a category has fewer than 5 live peers) x growth multiplier
x maturity multiplier. Launch readiness (0-100), expected airdrop value
(5% community share of the implied value) and a farm verdict (Farm / Watch /
Skip, per-farmer share assuming 1,000 farmers vs. the farm cost) are computed
for every row, with a full farm plan of 3-12 steps per protocol.

The board has 226 rows (the whole 40-protocol watchlist, plus every other
rankable pre-token protocol in the snapshot). Top 3: Steakhouse Financial
($464.9M implied), Gauntlet ($276.9M), Veda ($266.2M).

Held-out validation (computed at run time from the snapshot itself): on 128
live protocols with a market cap, 64 train / 64 test, the log-log fit
log(mcap) = 6.9646 + 0.5223 * log(TVL) has R^2 = 0.1939; the held-out median
|log error| is 1.2564, better than the flat median multiple's 1.6317. The
dashboard says this plainly: TVL explains only about a fifth of the
variation in market cap, so the ranking is a guide, not a promise.

Deterministic: running `main.ts` twice produces byte-identical board,
dossier and dashboard data. The dashboard in `dashboard/` renders offline
with no network requests; `screenshots/` holds the three 1280x800 views
(board, protocol detail, filtered view).
