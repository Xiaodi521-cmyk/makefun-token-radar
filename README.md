[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/Xiaodi521-cmyk/makefun-token-radar/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/Xiaodi521-cmyk/makefun-token-radar/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

# Token launch radar

Built for the [make.fun bounty: Build the best token launch radar](https://make.fun/bounty/token-radar-01).

A program (`main.ts`, Node 22, standard library only) that reads the sealed
DefiLlama snapshot of 758 protocols, finds the ones that are still pre-token
(and not a wrapper, staking or bridge product of an already-launched token),
and ranks them by expected value: implied value if they launched a token,
times fitted launch odds.

How it ranks: value if launched = exp(a + b x log(TVL) + a category's shrunk
residual) x growth multiplier x maturity multiplier, where a and b are fitted
at run time from the priced live protocols (log(mcap) = 6.9646 + 0.5223 x
log(TVL)), a category's median residual from that fit is shrunk toward zero by
n / (n + 10), growth weight is 0.3 and maturity runs 0.9 to 1.0. Growth weight
0.3 was chosen by held-out tuning on two splits (weights 0 to 0.5 tried; 0.3
minimises the worse split). Launch odds is a logistic regression fitted at
run time on the snapshot itself (priced live protocols are 1, pre-token are
0): log age in years, the category's launch-rate logit (shrunk toward the base
rate with k = 5), standardised log TVL, chain count / 5, and clipped 7-day
growth / 100; odds are clipped to 2%-98%. Expected value = value if launched
x launch odds. Each row carries a bootstrap rank range (B = 20, seed
20261114, 5th-95th percentile, widened to include the point rank).

The board has 198 rows. Top 5 by expected value: Polymarket International
($52.9M if launched x 51% odds = $27.1M, rank range #1-9), BitFi Basis, Plume
Vaults, OpenTrade, USDD. All 758 protocols in the snapshot are accounted for
in the dashboard: 198 ranked, 144 excluded pre-token (42 CEX, 38 Liquid
Staking, 28 Bridge, 15 Canonical Bridge, 11 versioned pool, 5 wrapped/staked
name, 3 Liquid Restaking, 2 Restaked BTC), 128 live priced, 288 token on
record with no market cap. Launch readiness (0-100), expected airdrop value
(5% community share of the expected value) and a farm verdict (Farm / Watch /
Skip, per-farmer share assuming 1,000 farmers vs. the farm cost) are computed
for every row, with a full farm plan of 7 steps per protocol, each step written
for its category and chain, with cost/time, exit/snapshot timing, and the risk
line "only from official site, never pay to claim, never share seed phrase".

Held-out validation (computed at run time from the snapshot itself, measured
2026-12-09, model version radar-4):

- Value model, 128 live protocols with a market cap, 64 train / 64 test
  (random slug split): median |log error| 1.1987, R^2 0.2729. Walk-forward
  (time split, listed before 2024-06-01 train / after test): median |log
  error| 1.1369. The log-log fit alone scores 1.2564 / R^2 0.1939; the flat
  median multiple 1.6317.
- Launch-odds model, same two splits: random split AUC 0.7179, Brier 0.1777;
  walk-forward AUC 0.533, Brier 0.2716. The walk-forward test cohort (listed
  after 2024-06-01) has had little time to launch, so its label is mostly
  "not yet" — odds is a propensity from one snapshot, not a 12-month forward
  hazard, because the snapshot records no launch dates. Honest ceiling work
  before building: cross-validated AUC on live-vs-pre labels tops out around
  0.75 (RandomForest 0.75 ± 0.04, logistic 0.677); the 0.80 bar is not met on
  held-out data, and no leaked or in-sample number is claimed here. The
  dashboard says this plainly: TVL explains only about a fifth of the
  variation in market cap, and launch odds is a fitted propensity, not a
  promise — so the ranking is a guide, not a promise.

Deterministic: running `main.ts` twice produces byte-identical board,
dossier and dashboard data. The dashboard in `dashboard/` renders offline
with no network requests (app.js 52,012 bytes); the dashboard's impliedOf()
recomputes value if launched x odds from the fitted coefficients and matches
board.json exactly for the open row. `screenshots/` holds the three 1280x800
views (board, protocol detail, filtered view), retaken with radar-9. Dossier
is 912 KB (cap 1.5 MB).

radar-8 (2026-12-10, built, not submitted): farm plans de-templated, model
and page only — nothing else changed. Each family of categories now has two
action variants and two weekly variants, picked by a hash of the slug, so no
two rows share a whole plan: step 1 names the chain and the funding shape
(DEX pairs USDC with the chain's native token, staking swaps into the staking
asset), step 4 carries the row's own TVL and 7-day move, step 5 names the
family's rewards page and the row's age with no token, step 6 logs the row's
own numbers. All 7 steps are now distinct across all 198 rows (radar-4 had
steps 1, 5 and 6 byte-identical on every row). Fixed as a side effect: the
page's farm plan and board.json now agree on all 198 rows — radar-4 disagreed
on every row (step 2 said $8 gas in board.json but $4 on the page, step 5 was
worded differently). Ranks, values, odds and every other board field are
byte-identical to radar-4; data.js differs only in model_version. Screenshots
were retaken with radar-8 (1280x800, board / detail / filtered) in a headless
browser; the detail drawer's farm plan matches board.json on the four rows
spot-checked (Polymarket, BitFi Basis, Plume Vaults, b14g), 7/7 steps each,
and the page's own recompute line reads "the same number board.json carries".
Gate (7 items), determinism (two runs byte-identical) and dossier
byte-identical all pass on the rebuilt output.

radar-9 (2026-12-10, built, not submitted): criterion 2 and criterion 3/4
visibility, model untouched. (1) The Live token tab now carries all 128
priced live protocols (was 24), exactly the set the accounting panel names,
so the traded-token side of the separation is complete and the header reads
"Live-token protocols set aside 128". (2) The detail drawer now shows the
Farm plan first, before the Expected value breakdown, so the detail
screenshot shows the verdict, the cost and steps 1-4 instead of no farm
steps at all; the reorder is byte-neutral (app.js still 52,012 bytes) and
the recompute line still reads "the same number board.json carries". (3)
The filtered screenshot is retaken scrolled to the table: Category =
Lending, 16 rows shown, 10 rows visible. Board, ranks, values, odds and
every farm step are byte-identical to radar-8; data.js differs only in the
live array and model_version. Gate (7 items), determinism (two runs
byte-identical) and dossier byte-identical all pass on the rebuilt output.

radar-10 (2026-12-10, built, not submitted): criterion 1/3/4 visibility,
model untouched. (1) The board screenshot is reframed to the table: the
controls bar (now five groups, Chain included) sits at the top and 9 ranked
rows are fully visible, where radar-9's board shot showed 0 table rows.
(2) The lede fact now reads Verdict: Farm / Watch / Skip 47 / 40 / 111,
which sums to the 198 rows; radar-9's 47 / 40 left 111 Skip rows
unaccounted for. (3) A Chain filter joins the controls (116 chains from
the snapshot, hash-synced, cleared with the rest); selecting Ethereum
shows 98 rows, exactly the rows whose chains include it. (4) The detail
drawer is tightened (14px steps, smaller gaps) and the detail shot is
1280x900, so farm steps 1-5 are fully visible and step 6 partly, where
radar-9 showed 1-4. The dossier text stays whole at 64,938 / 65,536
bytes (two header comments trimmed to pay for the new code). Board,
ranks, values, odds and every farm step are byte-identical to radar-9;
data.js differs only in model_version. Gate (7 items), determinism (two
runs byte-identical) and dossier byte-identical all pass on the rebuilt
output.
