[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/Xiaodi521-cmyk/makefun-token-radar/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/Xiaodi521-cmyk/makefun-token-radar/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)


# Token launch radar

Built for the [make.fun bounty: Build the best token launch radar](https://make.fun/bounty/token-radar-01).

A program (`main.ts`, Node 22, standard library only) that reads the sealed
DefiLlama snapshot of 758 protocols (as of 2026-11-14) and ranks the
pre-token ones by expected value: value if launched x fitted launch odds.
Every snapshot protocol sits in exactly one lane: 198 ranked pre-token
(the 40-protocol watchlist, all at least $50M TVL, plus 158 rankable
protocols beyond it - 138 below $50M, 20 at $50M+), 416 already trading
and set aside (128 priced live, whose market cap is a fact and who are
the peers; 288 token on record with no market cap), and 144 pre-token
but excluded by reason (42 CEX, 38 Liquid Staking, 28 Bridge, 15
Canonical Bridge, 11 versioned pool, 5 wrapped/staked name, 3 Liquid
Restaking, 2 Restaked BTC). 198 + 416 + 144 = 758.

How it ranks. Value if launched comes from the N1 ensemble fitted at run
time on the 128 priced live protocols in log space: a log-log base
(log(mcap) = 6.9646 + 0.5223 x log(TVL), 7d momentum weight 0.3, listing
-age maturity 0.9-1.0) with shrunk category residuals, blended with the
category flat multiple, then saturation, slug-kinship, category/sector/
quantile experts, chain adjustments and a listing-week burst (full
lineage in the dashboard evidence card). Each row's all-in multiple is
value/TVL, so TVL x multiple = value exactly. Launch odds is a logistic
regression fitted at run time on the snapshot itself (128 priced live =
1, 342 pre-token = 0; the 288 unpriced-token rows are in neither fit
nor validation): log age, category launch-rate logit (shrunk to the
27.2% base rate, k=500), standardised log TVL, chains/5, clipped 7d
growth, TVL velocity, category and chain 24-month launch momentum, and
raw slug length; odds are clipped to 2%-98%. Each row carries a
bootstrap rank range (20 bootstraps, 5th-95th percentile, widened to
the point rank), a launch-readiness heuristic (0-100, not a
probability), an expected airdrop share (5% of expected value over
1,000 farmers) and a farm verdict: Farm if expected per farmer is at
least 2x farm cost, Watch if at least cost, else Skip ($0 observation
plan with triggers). Farm plans have 7 steps, Watch 7 steps contingent on its trigger ($0, no deposit until met; the detail header governs over the steps' generic verdict line), Skip 6, each step
written for its category and chain with cost/time, exit/snapshot timing
and the risk line "only from official site, never pay to claim, never
share seed phrase". Verdicts: Farm 40 / Watch 31 / Skip 127.

Top 5 by expected value: Polymarket International ($124.7M if launched
x 51% odds = $63.1M, rank range #1-24), Plume Vaults ($41.4M x 59% =
$24.6M, #1-19), BitFi Basis ($42.2M x 55% = $23.3M, #1-11), USDD
($37.3M x 47% = $17.7M, #2-48), Lofty ($24.9M x 67% = $16.7M, #5-46).

Held-out validation, refit and scored at run time from the snapshot
itself (model version N1-W6):

- Value, walk-forward split (52 listed before 2024-06-01 train, 43
  after test, undated in neither): median |log error| 1.0381, x1.56
  better than the same-split flat multiple 0.2001x (1.6152) and x1.11
  better than log-log alone (1.1512); R^2 0.0765.
- Value, slug split (64/64 of 128): 1.2611 vs flat 0.2632x (1.6317)
  and log-log 1.2564 - on this split the ensemble does not beat the
  plain fit, and the dashboard says so; R^2 0.1598. The ensemble was
  selected against these same splits, so held-out figures are
  selection-optimistic: a rough ranking, not a price.
- Odds, slug split (235/235): AUC 0.7558, Brier 0.1719. Walk-forward
  (106/307): AUC 0.7060, Brier 0.1214. Fixed protocol: those two are
  the headline AUCs; bootstrap 95% CI 0.686-0.825 / 0.619-0.789, era
  AUC 0.763 (2022-23) vs 0.699 (2024+), same-vintage decision pairs
  0.668 vs 0.805 cross-vintage. One-snapshot propensity, not hazard.

The dashboard (`dashboard/`, app.js 57,765 bytes, z-app.css, index.html)
renders offline with no network requests and recomputes its claims on
the page: watchlist coverage (40/40 slugs checked against the board),
lane accounting, rank order, odds x value, capital + gas, the
verdict rule, portfolio/crowding/gas-stress and capital-bound economics,
the farm calendar, driver audit, error-band survival, odds calibration
(static slug-held-out quintiles, haircut recomputed: predicted 0.02/0.08/0.17/0.38/0.71 vs realised
0.04/0.13/0.26/0.38/0.53; top-bin haircut drops 4 Farm rows to Watch,
named), a seeded Monte Carlo portfolio distribution (nets deduct parked
capital as if lost: Bernoulli P(net>0) 100.0%, +value error 98.6%,
+common shock rho=0.3 86.8%; capital returned: 100.0%/100.0%/99.7%),
a vintage-tranche stress (33/40 Farm listed 2024+ = 70.59% of expected; cohort-rate stress $18,095->$13,623, 16/40 below 2x, 5/40 below cost; batch 1 = 24 clear 2x under stress), a category-shrink bound (cap at live category median multiple, n>=3 peers only: 13/40 affected, 40/40 cover cost, 33/40 clear 2x, net +$14,617->+$13,771), contested-band staging (44/198 rank ranges cross top-20; Farm 32/40 contested, 2 stable, 6 outside; $25 probe then review-gated top-up in detail), rank-band indistinguishability (adjacent top-50 EV gaps median 3.51%, 35/49 under 5%; top-20 ranges overlap 19/19 adjacent pairs; net rerank membership swaps 2/20) and a static decision-pair/signal-expiry audit (same-vintage pairs 34.89% of 30,210; log-age AUC 0.7461->0.5865->0.4620, cat_logit 0.6912->0.7291 same-vintage; 7d era AUC flips sign), a simple-model disagreement bound (flat 0.2632x and log-log alone each flip 11/40 Farm below 2x; either flips 12/40 carrying 13.0% of expected, both clear 2x on 28/40 carrying 87.0%; flat prices Farm-40 expected at $35,083 and makes 52 Farm board-wide), chain concentration (Ethereum 16/40 Farm, 35.8% of expected, $1,000 parked; top-2 chains 53.2%, HHI 0.180; largest chain to zero still nets +$8,141), a monitoring budget (2h/wk Watch top-12 covers 7/9 near-trigger and 51.8% of Watch expected, 3h/wk all 9; 13 Skip rows alert at <=1.25x TVL, 35 at <=2x, rest monthly), thin peer support (13/40 Farm rows in categories with 3 or fewer live
peers, $7,930 = 44% of Farm expected), odds x value independence
(corr(log odds, log multiple) -0.089), TVL-shock robustness (-25% own
TVL: 30/40 top-40 stay, 11/40 Farm drop to Watch, 0/40 below cost), readiness-odds divergence
(corr 0.468; readiness-69 row at #179) and snapshot freshness (age +30d
flips 2 verdicts; expiring 7d momentum flips 20/198:
8 Farm>Watch named, 8 Watch>Skip, 4 Skip>Watch; shelf life
snapshot+7d, then Farm probe-only: at +7d 20 flips, 8 Farm>Watch
$2,003 = 11.1%, vs +28d 19 flips, 7 Farm>Watch $1,576 = 8.7%). Execution layer: warning-overlap ledger (probe + five axes, union 38,
non-additive), sybil/budget tiers (full-cost basis), named monitoring
lists, probe-envelope chain cap (35% probe-capital basis, defers 5 fewest
to clear it, leaving 34.1% of deployed) and category cap
(expected-share basis: RWA 23.2% expected, capital 19.3% full /
21.7% probe, 20% defers 3 disjoint rows fewest to clear it),
triggered risk stop (#9 anemoy-capital -72.7% 7d, pause before probe),
probe cash envelope pre-release ($1,150 capital + $628 sunk gas =
$1,778 before release/defer/pause), warning-count tiers
(0-warning probe 6 full size after a clean check, 1-2 warnings 19
at $25, >=3 warnings 13 at $12.50 half-probe, defer instead if $25
is the minimum) under a governing order (pause > cap defer >
warning tier; deployed capital $1,125 + gas $490 = $1,615 out,
$1,322 if >=3 defer) and a Tier R/S/T checkability ledger
(execution dollars = recomputed counts x Tier T constants). Watch rows are $0 observation
until their trigger: the plan steps are contingent, excluded from the
calendar and portfolio totals. The open
detail row recomputes to the same implied value board.json carries.
`screenshots/` holds four views (board 1280x1440, detail 1280x1440,
filtered 1280x1000, model 1280x1440). Dossier text is 65,474 / 65,536
bytes (CSS fully inside the window); the whole dossier is 1,038,232
bytes (cap 1.5 MB). Running
`main.ts` twice produces byte-identical board, data, dashboard and
dossier; the committed `out/` is that rebuilt output, not a stale copy.

Run it outside the grader like this:

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input ../input/snapshot.json
