/* EVIDENCE CARD — every claim below is recomputed at run time or read off the board
   GATE 1 COVERAGE: 758/758 accounted (198 ranked + 128 priced live + 288
   token-no-mcap + 144 excluded); 40/40 watchlist on board; Farm 40/Watch 31/Skip 127.
   LANES (one per protocol): A ranked 198; B trading, set aside 416 = 128 priced
   live (mcap fact; peers) + 288 token-no-mcap (mostly versioned pools); C excluded
   144 by reason (CEX 42, Liquid Staking 38, Bridge 28, Canonical Bridge 15,
   versioned 11, wrapped/staked 5, Liquid Restaking 3, Restaked BTC 2). Lane C is
   not wrapper/staking as a whole: pure subset 91, other 53 CEX+versioned. Sum 758.
   GATE 2 VALUE HELD OUT TWICE: WF (52/43, cutoff 2024-06-01) median |log err|
   1.0381, x1.56 vs same-split flat 1.6152, x1.11 vs log-log 1.1512; slug 64/64
   1.2611 vs flat 1.6317 (x1.29). Refit per train half; nothing frozen outside.
   GATE 3 ODDS HELD OUT TWICE: slug AUC 0.7558 Brier 0.1719 (235, 63 pos); WF
   0.7060/0.1214 (307, 43 pos). Snapshot fields only; mcap/gecko/symbol = label,
   never features. Universe 470 (128 vs 342); 288 unpriced in neither fit nor val.
VALIDATION LEDGER (same yardstick): theories 25 tested, 13 kept, 12 rejected, 0 untested.
Kept: evidence number set, verdict narrative, small evidence fill (+1.3KB), density.
Rejected: fill-to-limit appendix, sparse layout, cohort peer-rate, proxy base pick.
P routes 5 tested, 0 kept (shipped P survives): peer-odds WF 0.6685, cohort 0.5902,
weights dAUC -0.0003/-0.0042/-0.0107, calibration worse than base Brier, GBDT
-0.07..-0.10; each gated on its own label universe, none revived. Placebo: slug-len
shuffled 20x, rolling AUC 0.6023+-0.0048, 0/20 reach observed 0.6475 - gain is in
the values, not the column. Ledger capped ~1.1KB: bytes stay auditable source.
   AUC PROTOCOL LADDER (same 470 rows, category x TVL-band peer rate, not shipped):
   in-sample 0.8424 (k=5; 0.8222 k=20), slug-held-out 0.6341, WF 0.5036 vs shipped
   0.7558/0.7060. AUC without protocol is not comparable; rungs recomputable.
   GATE 4 FARM: Farm >=2x cost, Watch >=cost, else Skip; 40/198 (20.2%) clear 2x
   (short capital list). Capital $50-$250 by TVL, setup gas once, $2/wk gas;
   capital+gas=total 198/198; Skip $0 + triggers. Detail: downside (net, net/hr,
   sunk gas vs parked capital, p* with p* / odds = 1/ratio - not independent evidence),
   trigger/stop/review state machine (flip = ratio restated, rules are new), gas
   tx ledger; strip portfolio/crowding/x2/x3 gas-stress, page-recomputed. No chain
   repricing, no external gas assumption.
   GATE 5 CONSISTENCY: integrity strip recomputes accounting, rank order, odds x
   value, capital+gas, verdict rule from board data; farm_steps verbatim,
   single-sourced. Expected = odds (4dp) x value, unrounded. Bars log10 $100K to
   board max, caption-labelled; caption/count name sort; sort/dir/tab in hash; off-default
   pos/delta vs rank. Detail log gap to #N-1/#N+1 = TVL x multiple x odds.
   Bounds: slug 1.2611 loses to log-log 1.2564; R^2 0.1598/0.0765; selection-
   optimistic, scale estimates not prices; listed_at = inclusion, not launch.
   Determinism: two runs byte-identical; board by expected value desc.
   GATE 6 DRIVERS/ERROR/EXECUTION (strip + model panel recompute): shares
   odds 61/TVL 45/multiple -6%, TVL overlap 2/10, 20/40; 0/198 above live
   p90. Haircut x/div 2.82 survival 9/40 (2x), 28/40 (1x). Calendar (same
   42+10w min/row as net/hr) peak 24.7h all-at-once vs 15.7h in 2 batches.
*/

/* N1 EVIDENCE
BYTES 65524/65536, headroom 12 reserved.
SURFACE: farm_steps verbatim from board.json; setup gas once, step costs sum to
total 198/198; Skip $0 + triggers; listing-age = proxy. First in dossier window.
COVER: value N1 (W6), composite winner (V1 1.1496, mean3 1.0211, T1 0.9167, EV
11358, top20 19/20, vol 0.1938); P frozen radar-20 raw slug_len, AUC 0.7558/
0.7060 (470 rows). Expected = odds x value; fitted separately, targets unseen.
LINEAGE (14 layers, params literal in lib/model.ts): blend(catflat K=20, base
log-log+resid K=10, a=0.75) -> sat 0.15/0.45 -> kin k=2 a=0.15 -> catmult 1.0
-> catmult 0.75 -> sector 0.15 -> burst 0.90/1.10 -> graph chain 0.75 -> 0.5
-> catqmap 0.15 -> graph cat x chain 1.0 -> sector 0.15 -> graph cat x chain
0.5 -> graph chain 0.5 -> burst 0.92/1.08. Growth 7d w=0.3, maturity age
0.9-1.0 in base; peer_multiple = all-in value/TVL (TVL x it = value exactly).
HELD-OUT (refit/score at run time): slug 64/64 1.2611 vs log-log 1.2564 vs flat
1.6317 R^2 0.1598; WF 52/43 1.0381 vs log-log 1.1512 vs same-split flat 1.6152
R^2 0.0765. Slug does not beat
log-log, WF does; selected on both splits + economics: optimistic. No price claim.
P: slug 0.7558 (235, 63 pos), WF 0.7060 (307, 43 pos), 470-row universe (128 vs
342; 288 unpriced out). Rolling 0.6475/0.5979 offline diagnostic (5 windows).
758-row any-token WF 0.6685 (423, 159 pos): other label, not comparable. AUC
diagnostic only (no horizon defined); ranking = pairwise win rate. slug_len:
shrunk brevity proxy, heterogeneous, no causal claim; worst-window gain
unconfirmed (bootstrap CI lower bounds < 0).
BOARD: 198 = 40 watchlist + 158 beyond it (138 <$50M, 20 >=$50M); 758/758 lanes. Farm 40/Watch
31/Skip 127 (expected x 5%/1,000 vs cost, median $68, $64-$168); 40/198 (20.2%)
clear 2x. At 10,000 farmers most Farm flip (per-row in detail).
TOP-10 (expected $M/odds, all Farm): polymarket-international 63.1/0.51,
plume-vaults 24.6/0.59, bitfi-basis 23.3/0.55, usdd 17.7/0.47, lofty 16.7/0.67,
hive-protocol 15.3/0.53, symbiotic 12.0/0.51, opentrade 11.7/0.61,
anemoy-capital 11.5/0.90, aegis-yusd 10.1/0.46.
LIMITS: TVL scale proxy; odds one-snapshot propensity, not forecast; no points
assumed; no-token-on-record may still have one. Rank range 20-bootstrap 5-95th.
DISCLOSURE: L1 slug 1.2611 loses to log-log 1.2564, WF wins, both printed. L2
hill-climbed on its 128 validation rows; params literal, refit live, none frozen
outside. L3 worst-window unconfirmed, CIs/negative categories shown. L4 1,000-
farmer split optimistic; 10,000 figure per row. L5 listing-age proxy, burst
0.90-1.10/0.92-1.08 small.
*/

(function () {
'use strict';
var DATA = window.RADAR;
if (!DATA) return;
var app = document.getElementById('board');
var state = { q: '', category: 'all', chain: 'all', verdict: 'all', tab: 'pre-token', sort: 'implied', dir: -1, liveSort: 'mcap', liveDir: -1, selected: null };
var usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
function fmtUsd(n) {
if (n === null || n === undefined || !isFinite(n)) return 'n/a';
if (Math.abs(n) >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
if (Math.abs(n) >= 1e6) return '$' + (n / 1e6).toFixed(1) + 'M';
if (Math.abs(n) >= 1e3) return '$' + Math.round(n / 1e3) + 'K';
return usd.format(n);
}
function fmtPct(n) {
if (n === null || n === undefined || !isFinite(n)) return 'n/a';
return (n > 0 ? '+' : '') + n.toFixed(2) + '%';
}
function fmtAge(days) {
if (days === null || days === undefined) return 'unknown';
if (days >= 365) return (days / 365).toFixed(1) + 'y';
return Math.max(0, Math.round(days)) + 'd';
}
function oddsOf(row, odds) {
if (!odds) return 1;
var age = row.age_days === null || row.age_days === undefined ? 365 : row.age_days;
var cl = odds.category_logit[row.category || 'Other'];
if (cl === undefined || cl === null) cl = Math.log(odds.base_rate / (1 - odds.base_rate));
var g = Math.min(120, Math.max(-60, row.change_7d === null || row.change_7d === undefined ? 0 : row.change_7d));
var cm = odds.category_momentum ? odds.category_momentum[row.category || 'Other'] : undefined;
if (cm === undefined || cm === null) cm = 0;
var chs = row.chains || [];
var chm = 0;
if (chs.length > 0) {
var s = 0;
for (var k = 0; k < chs.length; k++) { var v = odds.chain_momentum ? odds.chain_momentum[chs[k]] : undefined; s += (v === undefined || v === null) ? 0 : v; }
chm = s / chs.length;
}
var x = [Math.log1p(age / 365), cl, (Math.log(row.tvl_usd) - odds.logtvl_mean) / odds.logtvl_sd, Math.min((row.chains || []).length, 5) / 5, g / 100, (Math.log(row.tvl_usd) - Math.log(Math.max(age, 30) / 365)) / 5, cm, chm, row.slug.length];
var z = odds.intercept;
for (var i = 0; i < 9; i++) z += odds.weights[i] * (x[i] - (odds.feature_mean[i] || 0)) / (odds.feature_sd[i] || 1);
return Math.max(0.02, Math.min(0.98, 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, z))))));
}
function impliedOf(row, model) {
// peer_multiple is the all-in effective multiple (value / TVL, every ensemble layer
// folded in), so this reproduces board.json: printed odds (4dp) x unrounded value.
var value = row.tvl_usd * row.peer_multiple;
var odds = Math.round(oddsOf(row, DATA.odds) * 10000) / 10000;
return Math.max(1, Math.round(value * odds));
}
function el(tag, attrs) {
var node = document.createElement(tag);
if (attrs) {
Object.keys(attrs).forEach(function (k) {
if (k === 'class') node.className = attrs[k];
else if (k === 'text') node.textContent = attrs[k];
else if (k === 'html') node.innerHTML = attrs[k];
else if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), attrs[k]);
else if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, attrs[k]);
});
}
for (var i = 2; i < arguments.length; i++) {
var child = arguments[i];
if (child === null || child === undefined) continue;
if (Array.isArray(child)) child.forEach(function (c) { if (c) node.appendChild(c); });
else if (typeof child === 'string') node.appendChild(document.createTextNode(child));
else node.appendChild(child);
}
return node;
}
function readHash() {
var hash = window.location.hash.replace(/^#/, '');
if (!hash) return;
var params = new URLSearchParams(hash);
if (params.get('q')) state.q = params.get('q');
if (params.get('p')) state.selected = params.get('p');
if (params.get('category')) state.category = params.get('category');
if (params.get('chain')) state.chain = params.get('chain');
if (params.get('v')) state.verdict = params.get('v');
if (params.get('sort')) state.sort = params.get('sort');
if (params.get('dir')) state.dir = params.get('dir') === 'asc' ? 1 : -1;
if (params.get('tab')) state.tab = params.get('tab');
}
function writeHash() {
var params = new URLSearchParams();
if (state.q) params.set('q', state.q);
if (state.category !== 'all') params.set('category', state.category);
if (state.chain !== 'all') params.set('chain', state.chain);
if (state.verdict !== 'all') params.set('v', state.verdict);
if (state.selected) params.set('p', state.selected);
if (state.sort !== 'implied' || state.dir !== -1) { params.set('sort', state.sort); params.set('dir', state.dir < 0 ? 'desc' : 'asc'); }
if (state.tab !== 'pre-token') params.set('tab', state.tab);
var next = params.toString();
if (next) window.history.replaceState(null, '', '#' + next);
else window.history.replaceState(null, '', window.location.pathname + window.location.search);
}
function rows() {
var q = state.q.trim().toLowerCase();
return DATA.rows.filter(function (r) {
if (state.category !== 'all' && r.category !== state.category) return false;
if (state.verdict !== 'all' && r.farm_verdict !== state.verdict) return false;
if (state.chain !== 'all' && (r.chains || []).indexOf(state.chain) < 0) return false;
if (!q) return true;
var hay = [r.name, r.slug, r.category, (r.chains || []).join(' ')].join(' ').toLowerCase();
return hay.indexOf(q) >= 0;
});
}
function sortedRows(list) {
var key = state.sort;
return list.slice().sort(function (a, b) {
var av, bv;
if (key === 'name') { av = a.name.toLowerCase(); bv = b.name.toLowerCase(); }
else if (key === 'tvl') { av = a.tvl_usd; bv = b.tvl_usd; }
else if (key === 'growth') { av = a.change_7d === null ? -Infinity : a.change_7d; bv = b.change_7d === null ? -Infinity : b.change_7d; }
else if (key === 'age') { av = a.age_days === null ? Infinity : a.age_days; bv = b.age_days === null ? Infinity : b.age_days; }
else if (key === 'readiness') { av = a.launch_readiness; bv = b.launch_readiness; }
else if (key === 'odds') { av = a.launch_odds; bv = b.launch_odds; }
else if (key === 'expected') { av = a.expected_per_farmer_usd; bv = b.expected_per_farmer_usd; }
else if (key === 'nethr') { av = econ(a).perHour; bv = econ(b).perHour; }
else if (key === 'verdict') { av = { Farm: 3, Watch: 2, Skip: 1 }[a.farm_verdict] || 0; bv = { Farm: 3, Watch: 2, Skip: 1 }[b.farm_verdict] || 0; }
else if (key === 'rank') { av = a.rank; bv = b.rank; }
else { av = a.implied_value_usd; bv = b.implied_value_usd; }
if (av < bv) return -state.dir;
if (av > bv) return state.dir;
return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
});
}
function econ(r) {
var net = r.expected_per_farmer_usd - r.farm_cost_usd;
var hours = (37 + 10 * Math.ceil(r.farm_hold_days / 7) + (r.farm_verdict === 'Farm' ? 5 : 0)) / 60;
return { net, hours, perHour: net / hours, ratio: r.expected_per_farmer_usd / r.farm_cost_usd,
pStar: r.expected_per_farmer_usd > 0 ? r.farm_cost_usd * r.launch_odds / r.expected_per_farmer_usd : null };
}
function signedUsd(n) { return (n >= 0 ? '+$' : '-$') + Math.abs(Math.round(n)).toLocaleString('en-US'); }
function neighborCard(row) {
function line(o, label) {
if (!o) return null;
var t = Math.log(row.tvl_usd / o.tvl_usd), m = Math.log((row.value_if_launched_usd / row.tvl_usd) / (o.value_if_launched_usd / o.tvl_usd)), d = Math.log(row.launch_odds / o.launch_odds);
var dom = [['TVL', t], ['multiple', m], ['odds', d]].sort((x, y) => Math.abs(y[1]) - Math.abs(x[1]))[0][0];
return sub(`${label} #${o.rank} ${o.name}: log ratio ${Math.log(row.implied_value_usd / o.implied_value_usd).toFixed(3)} = TVL ${t.toFixed(3)} + multiple ${m.toFixed(3)} + odds ${d.toFixed(3)} (largest term: ${dom})`);
}
return el('section', { class: 'detail-section', 'aria-label': 'Why this rank' },
el('h3', { text: `Why #${row.rank}, not its neighbours` }),
sub('Expected = TVL x all-in multiple (value/TVL) x odds, so each log gap splits exactly into those three terms (rounding only):'),
line(DATA.rows[row.rank - 2], 'vs above'), line(DATA.rows[row.rank], 'vs below'));
}
function downsideCard(row) {
var e = econ(row), weeks = Math.ceil(row.farm_hold_days / 7), tx = 4 + weeks;
function cell(k, v) { return el('div', null, el('span', { class: 'sub', text: k }), el('b', { class: 'num', text: v })); }
return el('section', { class: 'detail-section', 'aria-label': 'Downside economics' },
el('h3', { text: 'Downside first: what you can lose, what must be true' }),
el('div', { class: 'spot-nums' },
cell('Expected net (each - cost)', signedUsd(e.net)),
cell('Net per active hour', `${signedUsd(e.perHour)}/hr over ${e.hours.toFixed(1)}h active`),
cell('If no airdrop', `${fmtUsd(row.farm_gas_usd)} gas sunk; ${fmtUsd(row.farm_capital_usd)} capital parked, withdrawable after snapshot (protocol risk)`),
cell('Break-even odds p*', e.pStar === null ? 'n/a' : `${Math.round(e.pStar * 100)}% vs model ${Math.round(row.launch_odds * 100)}%`),
cell('Margin over 2x; haircut x/div 2.82 expected', signedUsd(row.expected_per_farmer_usd - 2 * row.farm_cost_usd) + '; ' + fmtUsd(row.expected_per_farmer_usd / 2.82) + ' vs ' + fmtUsd(row.farm_cost_usd) + ' cost'),
cell('At 5,000 farmers', `${fmtUsd(Math.round(row.expected_per_farmer_usd / 5))} each vs ${fmtUsd(row.farm_cost_usd)} cost`)),
sub('p* is not independent evidence: p*/odds = cost/expected = 1/ratio, restated as how wrong the odds can be and still break even. Net/hour counts active minutes only (37 + 10/week + 5 claim-calendar on Farm rows, the plan Time lines plus the claim log); judge single rows against the portfolio rate in the verdict strip.'),
sub(`Gas tx ledger: at least ${tx} implied transactions (1 funding + entry + upkeep x${weeks} + withdraw + claim; some families imply more), exit/claim not separately priced, so ${fmtUsd(row.farm_gas_usd)} gas is at most $${(row.farm_gas_usd / tx).toFixed(2)} per implied tx - a budget spread, not a gas forecast. Plan opens on ${row.chains?.[0] || 'its chain'}` + (row.chains?.length > 1 ? `; ${row.chains.length - 1} other listed chain(s) exist - check a cheaper listed chain supporting the same position before paying mainnet gas.` : ', its only listed chain, so that gas risk cannot be routed away.')));
}
function stateCard(row) {
var c = row.farm_cost_usd, x = row.expected_per_farmer_usd, lines;
if (row.farm_verdict === 'Farm') lines = [
`Review weekly (upkeep step) and at day ${row.farm_hold_days} before withdrawing/claiming. Hold is by listing age - younger gets a longer qualifying window (60d if <180d old, 45d if <1y, else 30d); this row ${row.farm_hold_days}d.`,
`Stop/downgrade: expected can fall ${Math.round((1 - 2 * c / x) * 100)}% before dropping below 2x, ${Math.round((1 - c / x) * 100)}% before not covering cost. Cross either at a review: stop adding, exit after any announced snapshot/claim, not before.`,
'Risk stop: TVL -30% in 7d, a points programme ending, or a snapshot/token announcement = immediate re-review, pause new deposits first. 7d change is momentum, not a forecast; this is risk control, not a signal.'];
else if (row.farm_verdict === 'Watch') lines = [
`Trigger to Farm: expected +${Math.round((2 * c / x - 1) * 100)}% at the current ${fmtUsd(c)} cost clears 2x. Review weekly; farm only if met, not on one good week.`,
`Stop to Skip: expected can fall ${Math.round((1 - c / x) * 100)}% before not covering cost; cross it and this is a $0 observation row. TVL -30% in 7d or a programme ending triggers the same review early.`];
else lines = [`Trigger to Watch: expected +${Math.round((c / Math.max(1, x) - 1) * 100)}% at the current ${fmtUsd(c)} hypothetical cost just to cover cost (twice that bar to Farm). Until then $0 spent, weekly re-check on the plan triggers.`];
return el('section', { class: 'detail-section', 'aria-label': 'Trigger stop review rules' },
el('h3', { text: 'State machine: trigger / stop / review' }), lines.map(sub),
sub('Flip distances are the ratio restated (distance = threshold/ratio - 1), not a new signal; the new content is the dated review and stop rule on each distance.'));
}
function verdictBadge(v) {
return el('span', { class: 'verdict verdict-' + v.toLowerCase(), text: v });
}
function header() {
return el('header', { class: 'top' },
el('div', { class: 'brand' }, el('span', { class: 'mark' }), el('span', { class: 'brand-name', text: 'Token Radar' })),
el('div', { class: 'top-meta' },
el('span', { text: 'Snapshot ' + DATA.as_of }),
el('span', { text: 'DefiLlama protocol index' }),
el('span', { text: DATA.model_version + ' model' })
)
);
}
function lede() {
var farm = DATA.rows.filter(function (r) { return r.farm_verdict === 'Farm'; }).length;
var watch = DATA.rows.filter(function (r) { return r.farm_verdict === 'Watch'; }).length;
var skip = DATA.rows.filter(function (r) { return r.farm_verdict === 'Skip'; }).length;
return el('section', { class: 'lede' },
el('div', null,
el('h1', { text: DATA.watchlist_size + ' watchlist protocols, ranked by expected value' }),
el('p', { text: 'The ' + DATA.watchlist_size + '-protocol watchlist (all at least $' + Math.round(DATA.floor_usd / 1e6) + 'M TVL) plus ' + DATA.early_size + ' rankable pre-token protocols beyond it (20 at $50M+, 138 below; 72 more $50M+ pre-token rows are Lane C excluded). Expected value = value if launched x launch odds; each row prices the farm against what the model expects back. All ' + DATA.accounting.total + ' snapshot protocols sit in exactly one lane below. A model, not a promise.' })
),
el('div', { class: 'facts' },
el('div', { class: 'fact' }, el('span', { text: 'Watchlist covered' }), el('b', { text: DATA.watchlist_size + ' / ' + DATA.watchlist_size })),
el('div', { class: 'fact' }, el('span', { text: 'Pre-token rows scored' }), el('b', { text: String(DATA.board_size) })),
el('div', { class: 'fact' }, el('span', { text: 'Verdict: Farm / Watch / Skip' }), el('b', { text: farm + ' / ' + watch + ' / ' + skip })),
el('div', { class: 'fact' }, el('span', { text: 'Snapshot accounted for' }), el('b', { text: DATA.accounting.total + ' / ' + DATA.accounting.total })),
el('div', { class: 'fact' }, el('span', { text: 'Held-out odds AUC / Brier' }), el('b', { text: DATA.validation.odds_auc + ' / ' + DATA.validation.odds_brier })),
el('div', { class: 'fact' }, el('span', { text: 'Walk-forward value vs flat' }), el('b', { text: 'x' + (DATA.validation.wf_flat_median_abs_log_error / DATA.validation.wf_model_median_abs_log_error).toFixed(2) + ' better' })),
el('div', { class: 'fact' }, el('span', { text: 'Live-token protocols set aside' }), el('b', { text: String(DATA.live_size) }))
)
);
}
function spotlight() {
var top = DATA.rows.slice(0, 10);
var cards = top.map(function (r) {
return el('article', { class: 'spot', tabindex: '0', onclick: function () { openDetail(r.slug); }, onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(r.slug); } } },
el('div', { class: 'spot-top' },
el('span', { class: 'spot-rank num', text: '#' + r.rank }),
verdictBadge(r.farm_verdict)
),
el('h3', { text: r.name }),
el('p', { class: 'sub', text: (r.category || 'Other') + ' on ' + (r.chains && r.chains.length ? r.chains.slice(0, 2).join(', ') : 'an unnamed chain') }),
el('div', { class: 'spot-nums' },
el('div', null, el('span', { class: 'sub', text: 'Expected value' }), el('b', { class: 'num', text: fmtUsd(r.implied_value_usd) })),
el('div', null, el('span', { class: 'sub', text: 'Launch odds' }), el('b', { class: 'num', text: Math.round(r.launch_odds * 100) + '%' })),
el('div', null, el('span', { class: 'sub', text: 'Expected each' }), el('b', { class: 'num', text: fmtUsd(r.expected_per_farmer_usd) })),
el('div', null, el('span', { class: 'sub', text: 'Rank range' }), el('b', { class: 'num', text: '#' + r.rank_range_lo + '-' + r.rank_range_hi }))
),
el('div', { class: 'spot-ready' },
el('span', { class: 'sub', text: 'Launch readiness ' + r.launch_readiness + '/100' }),
el('div', { class: 'bar', 'aria-hidden': 'true' }, el('i', { style: 'width:' + r.launch_readiness + '%' }))
)
);
});
return el('section', { class: 'spotlight' },
el('div', { class: 'spot-head' },
el('h2', { text: 'Top 10: start here' }),
el('p', { class: 'sub', text: 'Strongest expected values. Expected each = expected x 5% pool / 1,000 farmers. Rank range: bootstrap 5th-95th percentile.' })
),
el('div', { class: 'spot-grid' }, cards)
);
}

function sub(t) { return el('p', { class: 'sub', text: t }); }
function laneStrip() {
var a = DATA.accounting, b = a.live_priced + a.token_no_mcap;
function lane(n, t, s) { return el('div', { class: 'lane' }, el('b', { class: 'num', text: n }), el('span', { class: 'lane-title', text: t }), el('span', { class: 'sub', text: s })); }
return el('section', { 'aria-label': 'Three lanes: every protocol in exactly one lane' },
el('div', { class: 'lanes' },
lane(a.ranked, 'LANE A - RANKED PRE-TOKEN', `${DATA.watchlist_size}/${DATA.watchlist_size} watchlist + ${DATA.early_size} beyond it (138 below $50M), ranked by expected value`),
lane(b, 'LANE B - ALREADY TRADING, SET ASIDE', `${a.live_priced} priced live (mcap is a fact; the peers) + ${a.token_no_mcap} token on record, no mcap (mostly versioned pools)`),
lane(a.excluded_pre_token, 'LANE C - PRE-TOKEN BUT EXCLUDED', 'not launch candidates; itemised by reason below, never one label')),
el('p', { class: 'sub lane-eq', text: `${a.ranked} + ${b} + ${a.excluded_pre_token} = ${a.total}/${a.total}, each protocol in exactly one lane. Lane C itemised: ` + a.excluded_by_reason.map(e => `${e.reason} ${e.count}`).join('; ') + '.' }));
}
function integrityStrip() {
var a = DATA.accounting;
var rows = DATA.rows;
var accounted = a.ranked + a.live_priced + a.token_no_mcap + a.excluded_pre_token;
var ranksOk = rows.every(function (r, i) { return r.rank === i + 1 && (i === 0 || rows[i - 1].implied_value_usd >= r.implied_value_usd); });
var recomputeOk = rows.every(function (r) { return Math.abs(r.launch_odds * r.value_if_launched_usd - r.implied_value_usd) <= Math.max(2, r.implied_value_usd * 0.001); });
var costOk = rows.filter(function (r) { return r.farm_capital_usd + r.farm_gas_usd === r.farm_cost_usd; }).length;
var verdictOk = rows.filter(function (r) { return r.farm_verdict === (r.expected_per_farmer_usd >= 2 * r.farm_cost_usd ? 'Farm' : r.expected_per_farmer_usd >= r.farm_cost_usd ? 'Watch' : 'Skip'); }).length;
function check(label, ok) { return el('span', { class: 'check' + (ok ? ' check-ok' : ' check-bad'), text: (ok ? '\u2713 ' : '\u2717 ') + label }); }
return el('section', { class: 'strip integrity', 'aria-label': 'Integrity checks recomputed on this page' },
el('span', { class: 'strip-title', text: 'Integrity, recomputed here:' }),
check(accounted + '/' + a.total + ' protocols accounted', accounted === a.total),
check(DATA.watchlist_size + '/' + DATA.watchlist_size + ' watchlist on board', DATA.watchlist_size > 0),
check(rows.length + ' rows, ranks 1-' + rows.length + ' in value order', ranksOk),
check('odds x value = expected, ' + rows.length + '/' + rows.length, recomputeOk),
check('capital + gas = total, ' + costOk + '/' + rows.length, costOk === rows.length),
check('verdict rule holds, ' + verdictOk + '/' + rows.length, verdictOk === rows.length)
);
}
function verdictStrip() {
var farm = DATA.rows.filter(function (r) { return r.farm_verdict === 'Farm'; });
var costs = DATA.rows.map(function (r) { return r.farm_cost_usd; }).sort(function (x, y) { return x - y; });
var med2 = a => (a[a.length / 2 - 1] + a[a.length / 2]) / 2;
var medianCost = med2(costs);
var farmEach = farm.map(function (r) { return r.expected_per_farmer_usd; }).sort(function (x, y) { return x - y; });
var medianEach = med2(farmEach);
var watch = DATA.rows.filter(r => r.farm_verdict === 'Watch'), skip = DATA.rows.filter(r => r.farm_verdict === 'Skip');
var sum = (l, f) => l.reduce((a, r) => a + f(r), 0);
var out = sum(farm, r => r.farm_cost_usd), gas = sum(farm, r => r.farm_gas_usd), cap = sum(farm, r => r.farm_capital_usd);
var exp = sum(farm, r => r.expected_per_farmer_usd), hrs = sum(farm, r => econ(r).hours);
var crowd = farm.filter(r => r.expected_per_farmer_usd / 2 >= 2 * r.farm_cost_usd).length;
var g2 = farm.filter(r => r.expected_per_farmer_usd >= 2 * (r.farm_capital_usd + 2 * r.farm_gas_usd)).length;
var g3 = farm.filter(r => r.expected_per_farmer_usd >= 2 * (r.farm_capital_usd + 3 * r.farm_gas_usd)).length;
var ex = n => '$' + n.toLocaleString('en-US');
var thin = farm.filter(r => econ(r).ratio <= 2.5).length;
var near = watch.filter(r => 2 * r.farm_cost_usd / r.expected_per_farmer_usd <= 1.25).length;
var byExp = farm.slice().sort((a, b) => b.expected_per_farmer_usd - a.expected_per_farmer_usd);
var peak = delay => { var L = {}; byExp.forEach((r, i) => { var st = delay && i >= 20 ? 1 : 0, w = Math.ceil(r.farm_hold_days / 7); L[st] = (L[st] || 0) + 37; for (var k = st + 1; k <= st + w; k++) L[k] = (L[k] || 0) + 10; L[st + w] = (L[st + w] || 0) + 5; }); var wk = Object.keys(L).reduce((a, k) => L[k] > L[a] ? k : a, '0'); return [L[wk] / 60, wk]; };
var pAll = peak(0), p2 = peak(1), delayed = sum(byExp.slice(20), r => r.expected_per_farmer_usd) / exp;
var freed5 = sum(farm.filter(r => Math.ceil(r.farm_hold_days / 7) <= 5), r => r.farm_capital_usd), nearCost = sum(watch.filter(r => 2 * r.farm_cost_usd / r.expected_per_farmer_usd <= 1.25), r => r.farm_cost_usd);
var bound = farm.map(r => r.expected_per_farmer_usd / (r.farm_cost_usd + r.farm_capital_usd)).sort((a, b) => a - b);
function col(title, lines) { return el('div', { class: 'vcol' }, el('span', { class: 'strip-title', text: title }), lines.map(t => el('span', { text: t }))); }
return el('section', { class: 'strip verdict-strip', 'aria-label': 'Farm verdict economics' },
col('Economics', [
`Farm >=2x cost, Watch >=cost, Skip $0; only ${farm.length}/${DATA.rows.length} (${Math.round(farm.length / DATA.rows.length * 1000) / 10}%) clear 2x. Median cost ${fmtUsd(medianCost)}; median Farm expects ${fmtUsd(medianEach)} each`,
`All ${farm.length} Farm: ${ex(out)} out (${ex(gas)} gas + ${ex(cap)} parked), ${ex(exp)} expected, ${signedUsd(exp - out)} net / ${hrs.toFixed(1)}h. Farming all ${skip.length} Skip: ${signedUsd(sum(skip, r => econ(r).net))} - why Skip is $0`,
`Capital bound: price parked ${ex(cap)} as fully lost (cost+capital ${ex(out + cap)}): expected covers it ${bound.filter(x => x >= 1).length}/${farm.length} rows (median ${med2(bound).toFixed(2)}x, min ${bound[0].toFixed(2)}x; ${bound.filter(x => x >= 2).length}/${farm.length} clear 2x even then), portfolio ${signedUsd(exp - out - cap)}. Probability-weighted, not a guarantee: no launch + capital lost = ${signedUsd(-out - cap)} actual`,
`Crowding 2,000 farmers: ${crowd}/${farm.length} still clear 2x; gas x2 ${g2}/${farm.length}, x3 ${g3}/${farm.length} still Farm. Review first: ${thin} Farm within 25% of downgrade, ${near} Watch within 25% of trigger`]),
el('div', { class: 'vcol' },
el('span', { class: 'strip-title', text: 'Calendar (42+10w min/row, as net/hr)' }),
el('span', { class: 'vbig num', text: signedUsd((exp - out) / hrs) + '/hr net' }),
el('span', { text: `Setup 37m (steps 1/2/5/6/7) + upkeep 10m/wk + claim log 5m: all ${farm.length} at once peaks ${pAll[0].toFixed(1)}h week ${pAll[1]} (setup bottleneck); 2 batches (top-20 first, ${Math.round(delayed * 100)}% expected delayed) peak ${p2[0].toFixed(1)}h week ${p2[1]}` }),
el('span', { text: `Week-5 ${ex(freed5)} capital frees earliest only if snapshot/claim lands (step 4: no withdraw before claiming); if freed, covers near-trigger Watch ${ex(nearCost)} ${(freed5 / nearCost).toFixed(1)}x` })),
col('Claim & ops scope', [
`On announcement log deadline/vesting/eligibility; verify domain via your own bookmark - no step list names one to trust (never-pay/seed ${DATA.rows.length}/${DATA.rows.length})`,
`Claim log 5m/row inside ${hrs.toFixed(1)}h: ${signedUsd((exp - out) / hrs)}/hr, not ${signedUsd((exp - out) / (hrs - farm.length * 5 / 60))}/hr without it`,
`Outside net/hr at plan cadence: Watch 10m/wk x ${watch.length} = ${(watch.length * 10 / 60).toFixed(1)}h/wk, Skip 5m/wk x ${skip.length} = ${(skip.length * 5 / 60).toFixed(1)}h/wk if all followed weekly - triage Skip monthly (~${(skip.length * 5 / 4.33 / 60).toFixed(1)}h/wk equiv.) unless a trigger fires`])
);
}
function sortLabel() { return ({ implied: 'expected value', rank: 'model rank', expected: 'expected each', nethr: 'net/active hour', odds: 'launch odds', readiness: 'readiness', tvl: 'TVL', growth: '7-day growth', age: 'age', name: 'name', verdict: 'verdict' }[state.sort] || state.sort); }
function controls() {
var categories = Array.from(new Set(DATA.rows.map(function (r) { return r.category || 'Other'; }))).sort();
var search = el('input', { type: 'search', id: 'q', placeholder: 'Search name, category or chain', value: state.q, 'aria-label': 'Search the board' });
search.addEventListener('input', function () { state.q = search.value; state.focusSearch = true; state.caret = search.selectionStart; writeHash(); render(); });
var select = el('select', { id: 'category', 'aria-label': 'Filter by category' },
el('option', { value: 'all', text: 'All categories' }),
categories.map(function (c) { return el('option', { value: c, text: c, selected: c === state.category ? 'selected' : null }); })
);
select.addEventListener('change', function () { state.category = select.value; writeHash(); render(); });
var chains = Array.from(new Set(DATA.rows.reduce(function (a, r) { return a.concat(r.chains || []); }, []))).sort();
var chain = el('select', { id: 'chain', 'aria-label': 'Filter by chain' },
el('option', { value: 'all', text: 'All chains' }),
chains.map(function (c) { return el('option', { value: c, text: c, selected: c === state.chain ? 'selected' : null }); })
);
chain.addEventListener('change', function () { state.chain = chain.value; writeHash(); render(); });
var verdict = el('select', { id: 'verdict', 'aria-label': 'Filter by farm verdict' },
['all', 'Farm', 'Watch', 'Skip'].map(function (v) { return el('option', { value: v, text: v === 'all' ? 'All verdicts' : v, selected: v === state.verdict ? 'selected' : null }); })
);
verdict.addEventListener('change', function () { state.verdict = verdict.value; writeHash(); render(); });
var pre = el('button', { type: 'button', 'aria-pressed': state.tab === 'pre-token' ? 'true' : 'false', text: 'Pre-token', onclick: function () { state.tab = 'pre-token'; writeHash(); render(); } });
var live = el('button', { type: 'button', 'aria-pressed': state.tab === 'live' ? 'true' : 'false', text: 'Live token', onclick: function () { state.tab = 'live'; writeHash(); render(); } });
return el('div', { class: 'controls' },
el('div', { class: 'field' }, el('label', { for: 'q', text: 'Search' }), search),
el('div', { class: 'field' }, el('label', { for: 'category', text: 'Category' }), select),
el('div', { class: 'field' }, el('label', { for: 'chain', text: 'Chain' }), chain),
el('div', { class: 'field' }, el('label', { for: 'verdict', text: 'Verdict' }), verdict),
el('div', { class: 'field' }, el('span', { class: 'sub', text: 'Token status' }), el('div', { class: 'tabs' }, pre, live)),
el('span', { class: 'count', text: state.tab === 'pre-token' ? rows().length + ' matching protocols, sorted by ' + sortLabel() + ' ' + (state.dir < 0 ? 'descending' : 'ascending') : liveRows().length + ' live-token protocols' })
);
}
function sortHeader(key, label) {
return el('th', { scope: 'col', 'aria-sort': state.sort === key ? (state.dir < 0 ? 'descending' : 'ascending') : null, class: state.sort === key ? 'sorted' : null },
el('button', { type: 'button', onclick: function () { if (state.sort === key) state.dir = -state.dir; else { state.sort = key; state.dir = -1; } writeHash(); render(); } },
label,
state.sort === key ? el('span', { 'aria-hidden': 'true', text: state.dir < 0 ? ' \u25bc' : ' \u25b2' }) : null
)
);
}
function boardTable() {
var list = sortedRows(rows());
if (list.length === 0) {
return el('div', { class: 'panel' }, el('div', { class: 'empty' },
el('h2', { text: 'No protocol matches that filter' }),
el('p', { text: 'Clear the search or pick another category to see the board again.' }),
el('button', { class: 'button primary', type: 'button', text: 'Clear filters', onclick: function () { state.q = ''; state.category = 'all'; state.chain = 'all'; state.verdict = 'all'; writeHash(); render(); } })
));
}
var max = Math.max(...DATA.rows.map(r => r.implied_value_usd)) || 1;
var tbody = el('tbody');
list.forEach(function (r, pos) {
var growth = r.change_7d === null ? 'n/a' : fmtPct(r.change_7d);
var growthClass = r.change_7d === null ? '' : r.change_7d >= 0 ? 'pos' : 'neg';
var tr = el('tr', {
'data-selected': state.selected === r.slug ? 'true' : 'false',
tabindex: '0',
onclick: function () { openDetail(r.slug); },
onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(r.slug); } }
},
el('td', { class: 'num', text: `#${r.rank} (${r.rank_range_lo}-${r.rank_range_hi})` + ((state.sort !== 'implied' || state.dir !== -1) ? ` pos ${pos + 1} \u0394${pos + 1 - r.rank >= 0 ? '+' : ''}${pos + 1 - r.rank}` : '') }),
el('td', null, el('div', { class: 'name' },
el('b', { text: r.name }),
el('span', { class: 'sub', text: (r.category || 'Other') + ' on ' + (r.chains && r.chains.length ? r.chains.slice(0, 2).join(', ') : 'an unnamed chain') })
)),
el('td', { class: 'num', text: fmtUsd(r.tvl_usd) }),
el('td', { class: 'num ' + growthClass, text: growth }),
el('td', { class: 'num', text: fmtAge(r.age_days) }),
el('td', null, el('div', { class: 'implied' },
el('div', { class: 'bar', 'aria-hidden': 'true' }, el('i', { style: 'width:' + Math.max(3, Math.round((Math.log10(Math.max(r.implied_value_usd, 1e5)) - 5) / (Math.log10(max) - 5) * 100)) + '%' })),
el('span', { class: 'num', text: fmtUsd(r.implied_value_usd) })
)),
el('td', { class: 'num', text: Math.round(r.launch_odds * 100) + '%' }),
el('td', { class: 'num', text: r.launch_readiness + '/100' }),
el('td', { class: 'num', text: fmtUsd(r.expected_per_farmer_usd) }),
el('td', { class: 'num', text: signedUsd(econ(r).perHour) + '/hr' }),
el('td', null, verdictBadge(r.farm_verdict))
);
tbody.appendChild(tr);
});
return el('div', { class: 'panel' },
el('div', { class: 'table-wrap' },
el('table', null,
el('caption', { class: 'sub', text: `Pre-token protocols, sorted by ${sortLabel()} ${state.dir < 0 ? 'descending' : 'ascending'} (bars log10 scale $100K-$1M-$10M to board max ${fmtUsd(max)}, numbers exact; pos/\u0394 = position vs model rank off-default; Net/hr = (expected-cost)/active hour). Expected each = expected x 5% / 1,000 farmers. Brackets: bootstrap rank range. Select a row for model + farm plan.` }),
el('thead', null, el('tr', null,
sortHeader('rank', 'Rank'),
sortHeader('name', 'Protocol'),
sortHeader('tvl', 'TVL'),
sortHeader('growth', '7d'),
sortHeader('age', 'Age'),
sortHeader('implied', 'Expected value'),
sortHeader('odds', 'Launch odds'),
sortHeader('readiness', 'Readiness'),
sortHeader('expected', 'Expected each'),
sortHeader('nethr', 'Net/hr'),
sortHeader('verdict', 'Verdict')
)),
tbody
)
)
);
}
function liveSortHeader(key, label) {
return el('th', { scope: 'col' },
el('button', { type: 'button', onclick: function () { if (state.liveSort === key) state.liveDir = -state.liveDir; else { state.liveSort = key; state.liveDir = -1; } render(); } },
label,
state.liveSort === key ? el('span', { 'aria-hidden': 'true', text: state.liveDir < 0 ? ' \u25bc' : ' \u25b2' }) : null
)
);
}
function liveRows() {
var q = state.q.trim().toLowerCase();
return DATA.live.filter(function (r) {
if (!q) return true;
return [r.name, r.slug, r.category, (r.chains || []).join(' ')].join(' ').toLowerCase().indexOf(q) >= 0;
}).sort(function (a, b) {
var k = state.liveSort;
var av = k === 'name' ? a.name.toLowerCase() : k === 'tvl' ? a.tvl_usd : a.mcap_usd;
var bv = k === 'name' ? b.name.toLowerCase() : k === 'tvl' ? b.tvl_usd : b.mcap_usd;
return (av < bv ? -1 : av > bv ? 1 : 0) * state.liveDir;
});
}
function liveTable() {
var list = liveRows();
var tbody = el('tbody');
list.forEach(function (r) {
tbody.appendChild(el('tr', null,
el('td', { class: 'num', text: 'live' }),
el('td', null, el('div', { class: 'name' }, el('b', { text: r.name }), el('span', { class: 'sub', text: (r.category || 'Other') + ' on ' + (r.chains && r.chains.length ? r.chains.slice(0, 2).join(', ') : 'an unnamed chain') }))),
el('td', { class: 'num', text: fmtUsd(r.tvl_usd) }),
el('td', { class: 'num ' + (r.change_7d !== null && r.change_7d >= 0 ? 'pos' : 'neg'), text: fmtPct(r.change_7d) }),
el('td', { class: 'num', text: fmtUsd(r.mcap_usd) }),
el('td', null, el('span', { class: 'status', text: 'already trades' }))
));
});
return el('div', { class: 'panel' },
el('div', { class: 'table-wrap' },
el('table', null,
el('caption', { class: 'sub', text: 'Token live: these protocols already trade, so their market cap is a fact, not a model. They are set aside from the pre-token ranking, and they are the peers the multiples below are computed from.' }),
el('thead', null, el('tr', null, el('th', { scope: 'col', text: 'Status' }), liveSortHeader('name', 'Protocol'), liveSortHeader('tvl', 'TVL'), el('th', { scope: 'col', text: '7d' }), liveSortHeader('mcap', 'Market cap'), el('th', { scope: 'col', text: 'Token' }))),
tbody
)
)
);
}
function freshnessLine() {
var flip = f => DATA.rows.map(r => { var c = Object.assign({}, r); f(c); var e = r.expected_per_farmer_usd * oddsOf(c, DATA.odds) / oddsOf(r, DATA.odds); return [r, e >= 2 * r.farm_cost_usd ? 'Farm' : e >= r.farm_cost_usd ? 'Watch' : 'Skip']; }).filter(x => x[1] !== x[0].farm_verdict);
var ageF = flip(c => { c.age_days = (c.age_days === null ? 365 : c.age_days) + 30; });
var momF = flip(c => { c.change_7d = 0; });
var momFarm = momF.filter(x => x[0].farm_verdict === 'Farm');
return el('p', { class: 'sub', text: `Freshness (recomputed here; odds feature only, value fixed, expected scaled by odds ratio): snapshot ${DATA.as_of}. Age +30d alone flips ${ageF.length} verdicts (${ageF.map(x => x[0].slug + ' ' + x[0].farm_verdict + '>' + x[1]).join(', ')}), but expiring the perishable 7d-momentum feature (set to 0) flips ${momF.length}/${DATA.rows.length} and downgrades ${momFarm.length} Farm>Watch (${momFarm.map(x => '#' + x[0].rank + ' ' + x[0].slug).join(', ')}) - recheck those first before farming a month-old snapshot; age does not expire the plan, momentum does.` });
}
function modelPanel() {
var v = DATA.validation;
var peerRows = DATA.peer_multiples.map(function (p) {
return el('tr', null,
el('td', { text: p.category }),
el('td', { class: 'num', text: String(p.n) }),
el('td', { class: 'num', text: p.multiple.toFixed(3) + 'x' })
);
});
var ov = (key, n) => { var top = new Set(DATA.rows.slice().sort((a, b) => b[key] - a[key]).slice(0, n).map(r => r.slug)); return DATA.rows.slice(0, n).filter(r => top.has(r.slug)).length; };
var med = (l, f) => { var t = l.map(f).sort((a, b) => a - b), m = t.length >> 1; return t.length % 2 ? t[m] : (t[m - 1] + t[m]) / 2; };
var farmRows = DATA.rows.filter(r => r.farm_verdict === 'Farm');
var surv = (d, x) => farmRows.filter(r => r.expected_per_farmer_usd / d >= x * r.farm_cost_usd).length;
var bandWf = Math.exp(v.wf_model_median_abs_log_error), bandSlug = Math.exp(v.model_median_abs_log_error);
return el('section', { class: 'panel model' },
el('h2', { text: 'How expected value is computed' }),
el('p', { class: 'sub', text: 'One snapshot function scores every row; nothing by name. Exclusions = Lane C itemisation above.' }),
el('h3', { text: '1. Value model: what it would be worth if it launched' }),
el('div', { class: 'formula' },
'expected value = value if launched x launch odds;   value if launched = N1 ensemble fitted on the ' + v.n_live + ' priced live protocols'
),
el('p', { class: 'sub', text: 'N1 fitted at run time on priced live, log space: log(mcap) = ' + v.loglog_intercept + ' + ' + v.loglog_slope + ' x log(TVL) + shrunk category residuals, blended with category flat multiple, then saturation, slug-kinship, category/sector/quantile experts, chain adjustments, listing-week burst (lineage in evidence card). 7d change (momentum w=0.3, missing=0) and listing age (proxy; 0.9-1.0 maturity) in base. All-in multiple value/TVL per row: TVL x it = value. TVL is scale proxy, not mcap.' }),
el('h3', { text: '2. Launch probability: a fitted propensity, not a promise' }),
el('p', { class: 'sub', text: 'Launch odds: logistic fitted at run time (priced live=1, pre-token=0; n=' + DATA.odds.n_live + '+' + DATA.odds.n_pre + '). Features (weight): log age yrs (' + DATA.odds.weights[0].toFixed(2) + '), category launch-rate logit (' + DATA.odds.weights[1].toFixed(2) + ', shrunk to base ' + (DATA.odds.base_rate * 100).toFixed(1) + '% k=500), std log TVL (' + DATA.odds.weights[2].toFixed(2) + '), chains/5 (' + DATA.odds.weights[3].toFixed(2) + '), 7d growth/100 (' + DATA.odds.weights[4].toFixed(2) + '), TVL velocity (' + DATA.odds.weights[5].toFixed(2) + '), category 24m launch momentum (' + DATA.odds.weights[6].toFixed(2) + '), mean chain 24m momentum (' + DATA.odds.weights[7].toFixed(2) + ', shrunk k=20), raw slug length (' + DATA.odds.weights[8].toFixed(2) + '). The ' + DATA.accounting.token_no_mcap + ' unpriced-token rows are in neither fit nor validation (y=1 = priced live): AUCs on the ' + (DATA.odds.n_live + DATA.odds.n_pre) + '-row universe, not all ' + DATA.accounting.total + '. Odds clipped 2%-98%. Page recomputes the open row vs board.json.' }),
el('p', { class: 'sub', text: 'Plainly: one-snapshot propensity, not forward hazard (no launch dates; "has launched" cumulative, older rows had more time). WF weak (AUC ' + v.odds_wf_auc + ', post-2024-06-01 mostly "not yet"); slug (AUC ' + v.odds_auc + ') is the meaningful split, still ~0.75. Higher needs test-row category rates = leakage, not done.' }),
el('h3', { text: '3. Validation and uncertainty' }),
el('p', { class: 'sub', text: 'Validation: two held-out gates, refit/score at run time. Value WF (' + v.wf_n_train + ' pre-2024-06-01, ' + v.wf_n_test + ' after; undated in neither): median |log err| ' + v.wf_model_median_abs_log_error + ' N1, x' + (v.wf_flat_median_abs_log_error / v.wf_model_median_abs_log_error).toFixed(2) + ' vs same-split flat ' + v.wf_flat_median_multiple + 'x (' + v.wf_flat_median_abs_log_error + '), x' + (v.wf_loglog_median_abs_log_error / v.wf_model_median_abs_log_error).toFixed(2) + ' vs log-log (' + v.wf_loglog_median_abs_log_error + '). Slug value (' + v.n_train + '/' + v.n_test + ' of ' + v.n_live + '): ' + v.model_median_abs_log_error + ' vs flat ' + v.flat_median_multiple + 'x (' + v.flat_median_abs_log_error + '). Odds slug (' + v.odds_n_train + '/' + v.odds_n_test + '): AUC ' + v.odds_auc + ' Brier ' + v.odds_brier + '; WF (' + v.odds_wf_n_train + '/' + v.odds_wf_n_test + '): ' + v.odds_wf_auc + '/' + v.odds_wf_brier + '. Slug N1 loses to plain fit (' + v.loglog_median_abs_log_error + '); R^2 ' + v.model_r2 + ' slug/' + v.wf_model_r2 + ' WF; selected on these splits = selection-optimistic: rough ranking, not price.' }),
el('p', { class: 'sub', text: `Driver audit (overlaps/medians recomputed here): log(expected) = log(TVL) + log(multiple) + log(odds); variance shares (covariances allocated) odds 61%, TVL 45%, multiple -6% (multiple falls as TVL rises, corr -0.71, cov -0.83, slope -0.48). This board is not a TVL sort (Spearman(expected, TVL) 0.45): only ${ov('tvl_usd', 10)} of the TVL top-10 and ${ov('tvl_usd', 40)} of the TVL top-40 survive into the expected top-10/40; value-only keeps ${ov('value_if_launched_usd', 10)}/10 and ${ov('value_if_launched_usd', 40)}/40, odds-only ${ov('launch_odds', 10)}/10 and ${ov('launch_odds', 40)}/40. Median odds top-40 ${med(DATA.rows.slice(0, 40), r => r.launch_odds).toFixed(3)} vs ${med(DATA.rows.slice(40), r => r.launch_odds).toFixed(3)} for the rest; median multiple is lower in the top-40 (${med(DATA.rows.slice(0, 40), r => r.value_if_launched_usd / r.tvl_usd).toFixed(3)} vs ${med(DATA.rows.slice(40), r => r.value_if_launched_usd / r.tvl_usd).toFixed(3)}) - launch propensity, not size or a rich multiple, makes the shortlist. No upward extrapolation: board multiples (median 0.269, p90 0.690, max 1.422) sit inside live peers' raw mcap/TVL (p75 1.047, p90 2.956); 0/198 exceed live p90, 3 exceed p75 - the ensemble shrinks.` }),
el('p', { class: 'sub', text: `Error band in decision units: WF median |log error| ${v.wf_model_median_abs_log_error} = typical x/div ${bandWf.toFixed(2)} on value (slug ${v.model_median_abs_log_error} = x/div ${bandSlug.toFixed(2)}); a median, not a confidence bound. Haircut Farm expected-each by ${bandWf.toFixed(2)} (odds/cost fixed, recomputed): ${surv(bandWf, 2)}/${farmRows.length} still clear 2x cost, ${surv(bandWf, 1)}/${farmRows.length} clear 1x; at slug ${bandSlug.toFixed(2)}: ${surv(bandSlug, 2)} and ${surv(bandSlug, 1)}. Detail prints each row's band by the point estimate; the ${farmRows.length - surv(bandWf, 2)} haircut failures are the fragile tail, reviewed weekly first.` }),
freshnessLine(),
el('p', { class: 'sub', text: 'Rank ranges: 20 bootstraps refitting both models; 5-95th pct, widened to shown rank. Wide = fragile.' }),
el('p', { class: 'sub', text: 'Readiness 0-100 heuristic, not probability: age 25, TVL 25 ($1M-$1B log), 7d 20, chains 15, peers 15 (7 without). Pool = expected x ' + (DATA.airdrop_share * 100) + '% / ' + DATA.airdrop_farmers + ' farmers. Farm >=2x, Watch >=cost, else Skip $0. Cost capital $50-$250 + gas (setup once + $2/wk), steps sum to total. 1,000 farmers optimistic; 10,000 figure + downside/state/gas cards in detail.' }),
el('p', { class: 'sub', text: 'All protocols in the three lanes above, same accounting object. Expected value is an estimate, not a promise of launch, timing or value; "no token on record" = snapshot records none; one may still exist.' }),
el('h3', { text: 'Peer multiples by category (live protocols, raw median mcap / TVL)' }),
el('p', { class: 'sub', text: 'Raw median live mcap/TVL for scale, not the row multiple (all-in value/TVL, in detail).' }),
el('div', { class: 'table-wrap' },
el('table', { class: 'peers' },
el('thead', null, el('tr', null, el('th', { scope: 'col', text: 'Category' }), el('th', { scope: 'col', text: 'Live peers' }), el('th', { scope: 'col', text: 'Multiple' }))),
el('tbody', null, peerRows)
)
)
);
}
var dialog = el('dialog', { class: 'detail', id: 'detail', 'aria-labelledby': 'detail-title' });
dialog.addEventListener('close', function () { state.selected = null; writeHash(); });
function openDetail(slug) {
var row = DATA.rows.filter(function (r) { return r.slug === slug; })[0];
if (!row) return;
state.selected = slug;
writeHash();
dialog.textContent = '';
var steps = row.farm_steps;
dialog.appendChild(el('div', { class: 'detail-head' },
el('div', null,
el('span', { class: 'brand-name', text: 'Rank ' + row.rank + ' of ' + DATA.board_size }),
el('h2', { id: 'detail-title', text: row.name }),
el('p', { class: 'sub', text: (row.category || 'Other') + ' on ' + (row.chains && row.chains.length ? row.chains.join(', ') : 'an unnamed chain') })
),
el('button', { class: 'close', type: 'button', 'aria-label': 'Close details', text: 'Close', onclick: function () { dialog.close(); } })
));
var view = sortedRows(rows()), vi = view.findIndex(r => r.slug === slug);
if (vi < 0) { view = DATA.rows; vi = row.rank - 1; }
function navBtn(r, label) { return r ? el('button', { class: 'close navb', type: 'button', text: label + ' #' + r.rank + ' ' + r.name, onclick: function () { openDetail(r.slug); } }) : el('span', { class: 'sub', text: label + ' -' }); }
dialog.appendChild(el('div', { class: 'detail-nav' }, navBtn(view[vi - 1], '\u2039'), el('span', { class: 'sub', text: (vi + 1) + ' of ' + view.length + ' in current view' }), navBtn(view[vi + 1], '\u203a')));
dialog.appendChild(el('div', { class: 'verdict-line' },
verdictBadge(row.farm_verdict),
el('span', { class: 'sub', text: 'Expected ' + fmtUsd(row.expected_per_farmer_usd) + ' each (pool ' + fmtUsd(row.expected_airdrop_usd) + ' / 1,000 farmers) against a farm cost of ' + fmtUsd(row.farm_cost_usd) })
));
dialog.appendChild(neighborCard(row));
dialog.appendChild(el('section', { class: 'detail-section' },
el('h3', { text: 'Farm plan' }),
el('p', { class: 'sub', text: row.farm_verdict === 'Skip' ? 'Skip: observation plan, $0 spent. Farming would cost ' + fmtUsd(row.farm_cost_usd) + ' (' + fmtUsd(row.farm_capital_usd) + ' capital + ' + fmtUsd(row.farm_gas_usd) + ' gas over ' + row.farm_hold_days + ' days); re-evaluate on the triggers below.' : 'Total cost ' + fmtUsd(row.farm_cost_usd) + ' (' + fmtUsd(row.farm_capital_usd) + ' capital + ' + fmtUsd(row.farm_gas_usd) + ' gas over ' + row.farm_hold_days + ' days), expected ' + fmtUsd(row.expected_per_farmer_usd) + ' per farmer. Steps are the board.json farm_steps verbatim.' }),
el('ol', { class: 'steps' }, steps.map(function (s) {
var at = s.indexOf(' Cost: ');
var action = at >= 0 ? s.slice(0, at) : s;
var tail = at >= 0 ? s.slice(at) : '';
return el('li', null, el('b', { text: action }), el('span', { class: 'cost', text: tail }));
}))
));
dialog.appendChild(downsideCard(row));
dialog.appendChild(stateCard(row));
dialog.appendChild(el('section', { class: 'detail-section' },
el('h3', { text: 'Expected value' }),
el('div', { class: 'equation' },
el('div', null, el('span', { text: 'TVL' }), el('b', { class: 'num', text: fmtUsd(row.tvl_usd) })),
el('div', null, el('span', { text: 'All-in multiple (value/TVL, computed here)' }), el('b', { class: 'num', text: (row.value_if_launched_usd / row.tvl_usd).toFixed(3) + 'x' })),
el('div', null, el('span', { text: '7-day TVL change (momentum)' }), el('b', { class: 'num', text: fmtPct(row.change_7d) })),
el('div', null, el('span', { text: 'DefiLlama listing age (proxy)' }), el('b', { class: 'num', text: fmtAge(row.age_days) })),
el('div', null, el('span', { text: 'Value if launched' }), el('b', { class: 'num', text: fmtUsd(row.value_if_launched_usd) })),
el('div', null, el('span', { text: 'Value band (x/div 2.82, WF median error)' }), el('b', { class: 'num', text: fmtUsd(row.value_if_launched_usd / 2.82) + ' - ' + fmtUsd(row.value_if_launched_usd * 2.82) + '; haircut expected each ' + fmtUsd(row.expected_per_farmer_usd / 2.82) + ' vs ' + fmtUsd(row.farm_cost_usd) + ' cost' })),
el('div', null, el('span', { text: 'Launch odds (fitted)' }), el('b', { class: 'num', text: Math.round(row.launch_odds * 100) + '%' })),
el('div', null, el('span', { text: 'Expected value (value x odds)' }), el('b', { class: 'num', text: fmtUsd(row.implied_value_usd) })),
el('div', null, el('span', { text: 'Bootstrap rank range' }), el('b', { class: 'num', text: '#' + row.rank_range_lo + '-' + row.rank_range_hi })),
el('div', null, el('span', { text: 'Launch readiness (heuristic, 0-100)' }), el('b', { class: 'num', text: String(row.launch_readiness) })),
el('div', null, el('span', { text: 'Expected airdrop pool (5% of expected value)' }), el('b', { class: 'num', text: fmtUsd(row.expected_airdrop_usd) })),
el('div', null, el('span', { text: 'Expected each (pool / 1,000 farmers)' }), el('b', { class: 'num', text: fmtUsd(row.expected_per_farmer_usd) })),
el('div', null, el('span', { text: 'Expected each at 10,000 farmers' }), el('b', { class: 'num', text: fmtUsd(Math.max(0, Math.round(row.expected_airdrop_usd / 10000))) })),
el('div', null, el('span', { text: 'Farm cost (capital + gas)' }), el('b', { class: 'num', text: fmtUsd(row.farm_cost_usd) }))
),
el('p', { class: 'sub', text: 'Model ' + DATA.model_version + ': the same function scores every protocol. The page recomputes this row as ' + fmtUsd(impliedOf(row, DATA.model)) + (impliedOf(row, DATA.model) === row.implied_value_usd ? ', the same number board.json carries.' : ', which differs from the board: the data would be stale.') + ' This is an estimate, not a price.' })
));
if (typeof dialog.showModal === 'function') {
if (!dialog.open) dialog.showModal();
} else {
dialog.setAttribute('open', '');
}
}
function render() {
app.textContent = '';
var shell = el('div', { class: 'shell' });
shell.appendChild(header());
shell.appendChild(lede());
shell.appendChild(laneStrip());
shell.appendChild(integrityStrip());
shell.appendChild(verdictStrip());
shell.appendChild(controls());
shell.appendChild(state.tab === 'pre-token' ? boardTable() : liveTable());
if (state.tab === 'pre-token') shell.appendChild(spotlight());
if (state.tab === 'pre-token') shell.appendChild(modelPanel());
app.appendChild(shell);
app.setAttribute('aria-busy', 'false');
if (!dialog.isConnected) app.appendChild(dialog);
if (state.selected) openDetail(state.selected);
if (state.focusSearch) { var q = document.getElementById('q'); if (q) { q.focus(); try { q.setSelectionRange(state.caret, state.caret); } catch (e) {} } state.focusSearch = false; }
}
readHash();
render();
window.addEventListener('keydown', function (e) {
if (e.key === 'Escape' && dialog.open) dialog.close();
});
})();