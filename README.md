[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/Xiaodi521-cmyk/makefun-token-radar/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/Xiaodi521-cmyk/makefun-token-radar/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

# Token launch radar

Built for the [make.fun bounty: Build the best token launch radar](https://make.fun/bounty/token-radar-01).

A program (`main.ts`, Node 22, standard library only) that reads the sealed
DefiLlama snapshot of 758 protocols, finds the ones that are still pre-token
(and not a wrapper, staking or bridge product of an already-launched token),
and ranks them by implied value if they launched a token.

How it ranks: implied value = exp(a + b x log(TVL) + a category's shrunk residual) x growth
multiplier x maturity multiplier, where a and b are fitted at run time from the priced live
protocols (log(mcap) = 6.9646 + 0.5223 x log(TVL)), a category's median residual from that fit
is shrunk toward zero by n / (n + 10), growth weight is 0.1 and maturity runs 0.9 to 1.0.
Growth and age are kept small on purpose: held-out validation finds seven-day growth correlates
-0.14 with the fit residual and age -0.03, so neither predicts market cap. The board carries
every rankable pre-token protocol under the house watchlist rule (198 rows: the whole
40-protocol watchlist, plus 158 more), and never a wrapped, staked or bridged product of a
token that already trades. Launch readiness (0-100), expected airdrop value (5% community
share of the implied value) and a farm verdict (Farm / Watch / Skip, per-farmer share assuming
1,000 farmers vs. the farm cost) are computed for every row, with a full farm plan of 7 steps
per protocol, each step written for its category and chain.

The board has 198 rows. Top 3: Steakhouse Financial ($101.5M implied), Sentora Curator
($100.7M), Gauntlet ($76.5M).

Held-out validation (computed at run time from the snapshot itself): on 128 live protocols
with a market cap, 64 train / 64 test, the log-log fit log(mcap) = 6.9646 + 0.5223 * log(TVL)
has R^2 = 0.1939; the radar-3 model itself (fit plus shrunk category residuals, growth 0.1,
maturity 0.9-1.0) has R^2 = 0.2753 on the full live set and a held-out median |log error| of
1.2035, better than the log-log fit alone (1.2564) and the flat median multiple (1.6317).
The dashboard says this plainly: TVL explains only about a fifth of the variation in market
cap, so the ranking is a guide, not a promise.

Deterministic: running `main.ts` twice produces byte-identical board,
dossier and dashboard data. The dashboard in `dashboard/` renders offline
with no network requests; `screenshots/` holds the three 1280x800 views
(board, protocol detail, filtered view).
