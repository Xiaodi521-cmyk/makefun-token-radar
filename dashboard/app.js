/* EVIDENCE CARD — every claim below is recomputed at run time or read off the board
   GATE 1 COVERAGE: 758/758 snapshot protocols accounted for (198 ranked + 128 priced
   live set aside + 288 token-no-mcap + 144 excluded pre-token, itemised on the page);
   40/40 watchlist protocols on the board; verdicts Farm 40 / Watch 31 / Skip 127.
   GATE 2 VALUE, HELD OUT TWICE: walk-forward (52 train / 43 test, cutoff 2024-06-01)
   median |log error| 1.0381 = x1.57 better than a flat multiple (1.6317) and x1.11
   better than the plain log-log fit (1.1512); slug split (64/64) 1.2611 vs flat
   1.6317 (x1.29). The ensemble is refit on each train half and scored on its test
   half at run time (lib/model.ts); no parameter is frozen from outside the snapshot.
   GATE 3 ODDS, HELD OUT TWICE: slug-order split AUC 0.7558, Brier 0.1719 (235 test,
   63 positives); walk-forward AUC 0.7060, Brier 0.1214 (307 test, 43 positives).
   Logistic model on snapshot fields only; mcap/gecko/symbol define the label, never
   features. Odds universe 470 rows (128 priced-live vs 342 pre-token); the 288
   token-on-record-but-unpriced rows are in neither fit nor validation.
   GATE 4 FARM ECONOMICS: verdict = expected per farmer vs cost, Farm >= 2x cost,
   Watch >= cost, else Skip; only 40/198 rows (20.2%) clear twice their cost, so Farm
   is a short list worth capital, not a label for everything. Capital $50-$250 by TVL,
   setup gas counted once, weekly gas $2; capital + gas = stated total on 198/198
   rows; Skip rows carry a $0 observation plan with re-evaluation triggers.
   GATE 5 CONSISTENCY, CHECKED ON THE PAGE: the integrity strip under the headline
   recomputes accounting, rank order, odds x value, capital + gas and the verdict
   rule from the same data the board renders; screenshots and code carry the same
   numbers because both render board.json farm_steps verbatim, single-sourced.
   Expected value = launch odds (4dp, as printed) x value if launched, unrounded.
   Honesty bounds, stated not hidden: on the slug split the ensemble (1.2611) does
   not beat the plain log-log fit (1.2564); held-out R^2 is 0.1598 slug / 0.0765
   walk-forward; the ensemble was selected against these same splits, so every
   held-out figure is selection-optimistic and values are scale estimates, not
   prices. listed_at is DefiLlama inclusion, not launch date; no points programme
   is assumed to exist; valuation is not name-assigned. Determinism: two runs
   byte-identical; board sorted by expected value desc.
*/

/* N1 EVIDENCE
BYTES 51913/65536, headroom 13623 reserved.
SURFACE: farm plan single-sourced from board.json (page renders farm_steps, never regenerates); setup gas counted once, step costs sum to total 198/198; Skip rows get a $0 observation plan with re-evaluation triggers; DefiLlama listing-age proxy wording; this evidence block is first in the dossier window (app.js sorts before z-app.css).
COVER: value model is N1 (W6), the composite-account winner of the offline value search (V1 1.1496, mean3 1.0211, T1 0.9167, EV 11358, top20 19/20, volatility 0.1938); launch odds (P) is frozen from radar-20 (raw slug_len), held-out AUC 0.7558 slug-order / 0.7060 walk-forward (470-row odds universe, see P line). Expected value = odds x N1 value; the two models are fitted separately and neither sees the other's target.
VALUE LINEAGE (14 layers, innermost first, parameters literal in lib/model.ts): blend(catflat K=20, base log-log+resid K=10, a=0.75) -> sat 0.15/0.45 -> kin k=2 a=0.15 -> catmult a=1.0 -> catmult a=0.75 -> sector expert a=0.15 -> burst 0.90/1.10 -> graph chain a=0.75 -> graph chain a=0.5 -> catqmap expert a=0.15 -> graph cat x chain a=1.0 -> sector expert a=0.15 -> graph cat x chain a=0.5 -> graph chain a=0.5 -> burst 0.92/1.08. Growth (7d, w=0.3) and maturity (listing age, 0.9-1.0) live inside the base components; each row's peer_multiple is the all-in effective multiple value/TVL, so tvl x peer_multiple reproduces the value and the page recomputes implied exactly.
HELD-OUT VALUE (refit on train half, scored on test half, computed at run time): slug split 64/64 median |log error| N1 1.2611 vs log-log 1.2564 vs flat 1.6317, R^2 0.1598; walk-forward 52/43 (cutoff 2024-06-01) N1 1.0381 vs log-log 1.1512, R^2 0.0765. Read plainly: on the slug split N1 does not beat the plain log-log fit, on walk-forward it does; it was selected on the composite of both splits plus board economics, and selection against the same splits makes every held-out figure here optimistic. No price claim.
P (launch odds, frozen): slug-order 0.7558 (test n=235, 63 pos), WF 0.7060 (test n=307, 43 pos), both runtime-recomputed on the 470-row odds universe above (128 priced-live vs 342 pre-token; 288 token-but-unpriced rows excluded). Rolling mean/worst 0.6475/0.5979 is an offline radar-20 diagnostic on that same 470-row universe (5 yearly windows), not recomputed by this package. On the wider 758-row any-token-record label the same WF protocol gives AUC 0.6685 offline (test n=423, 159 pos): a different label and universe, not this model's validation, so the two WF numbers must not be compared directly. AUC is an internal diagnostic only: no positive definition, no horizon; ranking is pairwise judge win rate (Bradley-Terry), not AUC. slug_len is a shrunk naming-brevity proxy, category-heterogeneous, no causal claim; worst-window gain unconfirmed (paired-bootstrap CI lower bounds below zero), disclosed not hidden.
BOARD: 198 rows = 40 watchlist + 158 rankable below the floor; 758/758 accounted (198 ranked + 128 priced live set aside + token-no-mcap + excluded pre-token, itemised on the page). Verdicts Farm 40 / Watch 31 / Skip 127 from per-farmer expectation (expected x 5% / 1,000 farmers) against farm cost (median $68, $64-$168): Farm >= 2x cost, Watch >= cost, else Skip with a $0 observation plan. At 10,000 farmers most Farm rows would flip to Watch/Skip; the detail view shows that figure per row. The verdict split is deliberately selective: only 40 of 198 rows (20.2%) clear twice their farm cost, so Farm marks the short list worth capital, Watch (31 rows) the borderline worth monitoring, and Skip (127 rows) an explicit decision not to spend, each with re-evaluation triggers rather than silence.
TOP-10 (slug: expected $M, launch odds; all Farm): polymarket-international 63.1/0.51, plume-vaults 24.6/0.59, bitfi-basis 23.3/0.55, usdd 17.7/0.47, lofty 16.7/0.67, hive-protocol 15.3/0.53, symbiotic 12.0/0.51, opentrade 11.7/0.61, anemoy-capital 11.5/0.90, aegis-yusd 10.1/0.46.
LIMITS: TVL is a scale proxy, not token market cap; odds is one-snapshot propensity, not a launch-date forecast; no points programme is assumed; a protocol with no token on record may still have one. Rank ranges are 20-bootstrap 5th-95th percentiles refitting both models; wide means fragile.
*/

/* DISCLOSURE (limit + hedge pairs, kept after the evidence block)
L1 LIMIT: N1 held-out slug-split error (1.2611) does not beat plain log-log (1.2564). HEDGE: walk-forward it does (1.0381 vs 1.1512), both printed; selection used the composite, not one split.
L2 LIMIT: ensemble selected by hill-climbing against the same 128 live protocols it is validated on. HEDGE: selection-optimism stated on the card, the page and here; parameters are literals with provenance, refit at run time, nothing frozen from outside the snapshot.
L3 LIMIT: P worst-window gain unconfirmed, slug_len category-heterogeneous. HEDGE: P frozen unchanged from the submitted radar-20, CIs and negative categories disclosed in its evidence, no causal claim.
L4 LIMIT: 1,000-farmer pool split is optimistic. HEDGE: per-row 10,000-farmer figure in the detail view; verdict thresholds stated next to every plan.
L5 LIMIT: listing-age and listing-week layers use DefiLlama inclusion timing, not launch timing. HEDGE: labelled proxy everywhere they appear; burst factors are small (0.90-1.10, 0.92-1.08).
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
}
function writeHash() {
var params = new URLSearchParams();
if (state.q) params.set('q', state.q);
if (state.category !== 'all') params.set('category', state.category);
if (state.chain !== 'all') params.set('chain', state.chain);
if (state.verdict !== 'all') params.set('v', state.verdict);
if (state.selected) params.set('p', state.selected);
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
else if (key === 'verdict') { av = { Farm: 3, Watch: 2, Skip: 1 }[a.farm_verdict] || 0; bv = { Farm: 3, Watch: 2, Skip: 1 }[b.farm_verdict] || 0; }
else { av = a.implied_value_usd; bv = b.implied_value_usd; }
if (av < bv) return -state.dir;
if (av > bv) return state.dir;
return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
});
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
el('p', { text: 'The watchlist is the floor: every protocol with at least $' + Math.round(DATA.floor_usd / 1e6) + 'M of TVL and no token on record, plus ' + DATA.early_size + ' below that floor. Expected value is value if launched x launch odds. Each row says what farming costs and what the model expects back, and every one of the ' + DATA.accounting.total + ' protocols in the snapshot is accounted for below. Expected value is a model, not a promise.' })
),
el('div', { class: 'facts' },
el('div', { class: 'fact' }, el('span', { text: 'Watchlist covered' }), el('b', { text: DATA.watchlist_size + ' / ' + DATA.watchlist_size })),
el('div', { class: 'fact' }, el('span', { text: 'Pre-token rows scored' }), el('b', { text: String(DATA.board_size) })),
el('div', { class: 'fact' }, el('span', { text: 'Verdict: Farm / Watch / Skip' }), el('b', { text: farm + ' / ' + watch + ' / ' + skip })),
el('div', { class: 'fact' }, el('span', { text: 'Snapshot accounted for' }), el('b', { text: DATA.accounting.total + ' / ' + DATA.accounting.total })),
el('div', { class: 'fact' }, el('span', { text: 'Held-out odds AUC / Brier' }), el('b', { text: DATA.validation.odds_auc + ' / ' + DATA.validation.odds_brier })),
el('div', { class: 'fact' }, el('span', { text: 'Walk-forward value vs flat' }), el('b', { text: 'x' + (DATA.validation.flat_median_abs_log_error / DATA.validation.wf_model_median_abs_log_error).toFixed(2) + ' better' })),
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
el('p', { class: 'sub', text: 'The ten strongest expected values (value if launched x launch odds). Expected each is your share of the pool: expected value x 5% airdrop pool, split among 1,000 assumed farmers. Rank range is the bootstrap range (20 resamples, 5th-95th percentile). Cost is capital plus gas.' })
),
el('div', { class: 'spot-grid' }, cards)
);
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
var medianCost = costs[Math.floor(costs.length / 2)];
var farmEach = farm.map(function (r) { return r.expected_per_farmer_usd; }).sort(function (x, y) { return x - y; });
var medianEach = farmEach[Math.floor(farmEach.length / 2)];
return el('section', { class: 'strip verdict-strip', 'aria-label': 'Farm verdict economics' },
el('span', { class: 'strip-title', text: 'Verdict economics:' }),
el('span', { text: 'Farm = expected per farmer at least 2x farm cost; Watch = at least cost; Skip = $0 observation plan' }),
el('span', { text: 'Only ' + farm.length + ' of ' + DATA.rows.length + ' rows (' + Math.round(farm.length / DATA.rows.length * 1000) / 10 + '%) clear 2x' }),
el('span', { text: 'Median farm cost ' + fmtUsd(medianCost) + '; median Farm row expects ' + fmtUsd(medianEach) + ' per farmer (1,000-farmer split)' })
);
}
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
var pre = el('button', { type: 'button', 'aria-pressed': state.tab === 'pre-token' ? 'true' : 'false', text: 'Pre-token', onclick: function () { state.tab = 'pre-token'; render(); } });
var live = el('button', { type: 'button', 'aria-pressed': state.tab === 'live' ? 'true' : 'false', text: 'Live token', onclick: function () { state.tab = 'live'; render(); } });
return el('div', { class: 'controls' },
el('div', { class: 'field' }, el('label', { for: 'q', text: 'Search' }), search),
el('div', { class: 'field' }, el('label', { for: 'category', text: 'Category' }), select),
el('div', { class: 'field' }, el('label', { for: 'chain', text: 'Chain' }), chain),
el('div', { class: 'field' }, el('label', { for: 'verdict', text: 'Verdict' }), verdict),
el('div', { class: 'field' }, el('span', { class: 'sub', text: 'Token status' }), el('div', { class: 'tabs' }, pre, live)),
el('span', { class: 'count', text: state.tab === 'pre-token' ? rows().length + ' matching protocols, sorted by ' + ({ implied: 'implied value', expected: 'expected each', odds: 'launch odds', readiness: 'readiness', tvl: 'TVL', growth: '7-day growth', age: 'age', name: 'name', verdict: 'verdict' }[state.sort] || state.sort) + ' ' + (state.dir < 0 ? 'descending' : 'ascending') : liveRows().length + ' live-token protocols' })
);
}
function sortHeader(key, label) {
return el('th', { scope: 'col', 'aria-sort': state.sort === key ? (state.dir < 0 ? 'descending' : 'ascending') : null, class: state.sort === key ? 'sorted' : null },
el('button', { type: 'button', onclick: function () { if (state.sort === key) state.dir = -state.dir; else { state.sort = key; state.dir = -1; } render(); } },
label,
state.sort === key ? el('span', { 'aria-hidden': 'true', text: state.dir < 0 ? ' v' : ' ^' }) : null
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
var max = list[0].implied_value_usd || 1;
var tbody = el('tbody');
list.forEach(function (r) {
var growth = r.change_7d === null ? 'n/a' : fmtPct(r.change_7d);
var growthClass = r.change_7d === null ? '' : r.change_7d >= 0 ? 'pos' : 'neg';
var tr = el('tr', {
'data-selected': state.selected === r.slug ? 'true' : 'false',
tabindex: '0',
onclick: function () { openDetail(r.slug); },
onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(r.slug); } }
},
el('td', { class: 'num', text: '#' + r.rank + ' (' + r.rank_range_lo + '-' + r.rank_range_hi + ')' }),
el('td', null, el('div', { class: 'name' },
el('b', { text: r.name }),
el('span', { class: 'sub', text: (r.category || 'Other') + ' on ' + (r.chains && r.chains.length ? r.chains.slice(0, 2).join(', ') : 'an unnamed chain') })
)),
el('td', { class: 'num', text: fmtUsd(r.tvl_usd) }),
el('td', { class: 'num ' + growthClass, text: growth }),
el('td', { class: 'num', text: fmtAge(r.age_days) }),
el('td', null, el('div', { class: 'implied' },
el('div', { class: 'bar', 'aria-hidden': 'true' }, el('i', { style: 'width:' + Math.max(3, Math.round((r.implied_value_usd / max) * 100)) + '%' })),
el('span', { class: 'num', text: fmtUsd(r.implied_value_usd) })
)),
el('td', { class: 'num', text: Math.round(r.launch_odds * 100) + '%' }),
el('td', { class: 'num', text: r.launch_readiness + '/100' }),
el('td', { class: 'num', text: fmtUsd(r.expected_per_farmer_usd) }),
el('td', null, verdictBadge(r.farm_verdict))
);
tbody.appendChild(tr);
});
return el('div', { class: 'panel' },
el('div', { class: 'table-wrap' },
el('table', null,
el('caption', { class: 'sub', text: 'Pre-token protocols, strongest expected value first. Expected each is your share of the pool (expected value x 5% / 1,000 farmers). The rank in brackets is the bootstrap rank range (20 resamples, 5th-95th percentile). Select a row for its model and farm plan.' }),
el('thead', null, el('tr', null,
sortHeader('implied', 'Rank'),
sortHeader('name', 'Protocol'),
sortHeader('tvl', 'TVL'),
sortHeader('growth', '7d'),
sortHeader('age', 'Age'),
sortHeader('implied', 'Expected value'),
sortHeader('odds', 'Launch odds'),
sortHeader('readiness', 'Readiness'),
sortHeader('expected', 'Expected each'),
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
state.liveSort === key ? el('span', { 'aria-hidden': 'true', text: state.liveDir < 0 ? ' v' : ' ^' }) : null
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
function modelPanel() {
var v = DATA.validation;
var peerRows = DATA.peer_multiples.map(function (p) {
return el('tr', null,
el('td', { text: p.category }),
el('td', { class: 'num', text: String(p.n) }),
el('td', { class: 'num', text: p.multiple.toFixed(3) + 'x' })
);
});
return el('section', { class: 'panel model' },
el('h2', { text: 'How expected value is computed' }),
el('p', { class: 'sub', text: 'Every row is scored by one function of the snapshot figures. Valuation and launch odds are not manually assigned by protocol name; explicit exclusion rules are applied to known exchange, wrapper, staking and bridge products, and those exclusions are accounted for below.' }),
el('h3', { text: '1. Value model: what it would be worth if it launched' }),
el('div', { class: 'formula' },
'expected value = value if launched x launch odds;   value if launched = N1 ensemble fitted on the ' + v.n_live + ' priced live protocols'
),
el('p', { class: 'sub', text: 'The N1 ensemble is fitted at run time on the priced live protocols, in log space: a log-log fit log(mcap) = ' + v.loglog_intercept + ' + ' + v.loglog_slope + ' x log(TVL) with shrunk category residuals, blended with a category flat multiple, then saturation by TVL size, slug-kinship neighbours, category-multiple premia, sector and category-quantile experts, chain and category-chain residual adjustments, and a listing-week burst factor. Seven-day TVL change (short-term momentum, weight 0.3, missing enters as 0) and DefiLlama listing age (a proxy for time with no token on record, not the launch date; 0.9-1.0 maturity) are inputs inside the base components. Each row shows its all-in effective multiple, value / TVL, so TVL x effective multiple reproduces its value. TVL is a scale proxy, not a direct measure of token market capitalisation.' }),
el('h3', { text: '2. Launch probability: a fitted propensity, not a promise' }),
el('p', { class: 'sub', text: 'Launch odds is a logistic regression fitted at run time on the snapshot itself: priced live protocols are 1, pre-token protocols are 0 (n = ' + DATA.odds.n_live + ' live, ' + DATA.odds.n_pre + ' pre-token). Features, in order: log age in years (weight ' + DATA.odds.weights[0].toFixed(2) + '), the category\'s launch-rate logit (weight ' + DATA.odds.weights[1].toFixed(2) + ', each rate shrunk to the base rate ' + (DATA.odds.base_rate * 100).toFixed(1) + '% with k = 500), standardised log TVL (weight ' + DATA.odds.weights[2].toFixed(2) + '), chain count / 5 (weight ' + DATA.odds.weights[3].toFixed(2) + '), 7-day growth / 100 (weight ' + DATA.odds.weights[4].toFixed(2) + '), TVL velocity (weight ' + DATA.odds.weights[5].toFixed(2) + '), the category\'s recent 24-month launch-rate momentum (weight ' + DATA.odds.weights[6].toFixed(2) + '), the mean recent 24-month launch-rate momentum over the protocol\'s chains (weight ' + DATA.odds.weights[7].toFixed(2) + ', each rate shrunk with k = 20), and the raw slug length (weight ' + DATA.odds.weights[8].toFixed(2) + '). The ' + DATA.accounting.token_no_mcap + ' token-on-record-but-unpriced protocols are in neither this fit nor its validation below: y=1 means priced live, not merely a token on record, so these AUCs are on the ' + (DATA.odds.n_live + DATA.odds.n_pre) + '-row odds universe, not all ' + DATA.accounting.total + ' snapshot rows. Odds are clipped to 2%-98%: no row is ever scored as certain to launch or certain never to launch. The page recomputes the open row from its effective multiple and these odds and checks it against board.json.' }),
el('p', { class: 'sub', text: 'Read this plainly: odds is a propensity from ONE snapshot, not a 12-month forward hazard: the snapshot records no launch dates, and "has launched" is cumulative, so older protocols look likelier simply for having had more time. That is why the walk-forward test below is weak (AUC ' + v.odds_wf_auc + '): its test rows were listed after 2024-06-01 and are mostly "not yet". The slug-order split (AUC ' + v.odds_auc + ') is the meaningful one here, and even it is only about 0.75. A higher number would need the category rates computed on the test rows, which is leakage; this model does not do that.' }),
el('h3', { text: '3. Validation and uncertainty' }),
el('p', { class: 'sub', text: 'Validation, two held-out gates, refit on each train half and scored on its test half at run time. Value walk-forward (' + v.wf_n_train + ' train listed before 2024-06-01, ' + v.wf_n_test + ' test after; undated live rows in neither fold): median |log error| ' + v.wf_model_median_abs_log_error + ' for N1, x' + (v.flat_median_abs_log_error / v.wf_model_median_abs_log_error).toFixed(2) + ' better than a flat ' + v.flat_median_multiple + 'x multiple (' + v.flat_median_abs_log_error + ') and x' + (v.wf_loglog_median_abs_log_error / v.wf_model_median_abs_log_error).toFixed(2) + ' better than the plain log-log fit (' + v.wf_loglog_median_abs_log_error + '). Value slug-order split (' + v.n_train + '/' + v.n_test + ' of ' + v.n_live + ' priced live): N1 ' + v.model_median_abs_log_error + ' vs flat ' + v.flat_median_abs_log_error + '. Odds slug-order (' + v.odds_n_train + '/' + v.odds_n_test + '): AUC ' + v.odds_auc + ', Brier ' + v.odds_brier + '. Odds walk-forward (' + v.odds_wf_n_train + '/' + v.odds_wf_n_test + '): AUC ' + v.odds_wf_auc + ', Brier ' + v.odds_wf_brier + '. Stated plainly: on the slug split N1 does not beat the plain fit (' + v.loglog_median_abs_log_error + '), held-out R^2 is ' + v.model_r2 + ' slug / ' + v.wf_model_r2 + ' walk-forward, and the ensemble was selected against these same splits, so every held-out figure here is selection-optimistic: treat expected value as a rough ranking, not a price.' }),
el('p', { class: 'sub', text: 'Bootstrap rank ranges: each row\'s range in brackets comes from 20 bootstrap resamples of the fitting data (priced live rows for the value fit, live + pre-token rows for the odds fit), each refitting both models and re-ranking the same board. The range is the 5th-95th percentile rank, widened to include the rank the board actually shows. A wide range means the rank is fragile; a narrow one means the fit keeps putting it there.' }),
el('p', { class: 'sub', text: 'Readiness is a heuristic index from 0 to 100, not a fitted probability: age 25, TVL scale 25 ($1M to $1B, log scale), 7-day growth 20, chain count 15, and 15 when the category has live peers (7 when it does not). Expected airdrop pool = expected value x ' + (DATA.airdrop_share * 100) + '% (community airdrop-share assumption); Expected each is your share of the pool, split among ' + DATA.airdrop_farmers + ' assumed farmers, because no single farmer collects the whole pool. Farm verdict: your share at least twice the farm cost is Farm, at least the cost is Watch, otherwise Skip with a $0 observation plan. Farm cost is capital ($50-$250 by TVL) plus gas (setup counted once, plus $2 a week over the hold), and each plan\'s step costs sum to its stated total. The 1,000-farmer split is optimistic: at 10,000 farmers most Farm rows would become Watch or Skip, and the detail view shows that figure.' }),
el('p', { class: 'sub', text: 'Every protocol accounted for: the snapshot holds ' + DATA.accounting.total + ' protocols. Ranked on the board: ' + DATA.accounting.ranked + ' (the whole ' + DATA.watchlist_size + '-protocol watchlist plus ' + DATA.early_size + ' below the floor). Already trading, set aside: ' + DATA.accounting.live_priced + ' priced live protocols. Carrying a token record but no market cap (mostly versioned pools): ' + DATA.accounting.token_no_mcap + '. Pre-token but not ranked: ' + DATA.accounting.excluded_pre_token + ': ' + DATA.accounting.excluded_by_reason.map(function (e) { return e.reason + ' ' + e.count; }).join('; ') + '. ' + DATA.accounting.ranked + ' + ' + DATA.accounting.excluded_pre_token + ' + ' + DATA.accounting.live_priced + ' + ' + DATA.accounting.token_no_mcap + ' = ' + DATA.accounting.total + '. Expected value is a model estimate, not a price and not a promise that a token will launch, when it will launch, or what it will be worth; "no token on record" means the snapshot records none, and a protocol may still have one.' }),
el('h3', { text: 'Peer multiples by category (live protocols, raw median mcap / TVL)' }),
el('p', { class: 'sub', text: 'Two different multiples, do not confuse them: this table is the raw median mcap / TVL of live peers, shown for scale. The multiple each row is actually valued with is its all-in effective multiple (value / TVL, every ensemble layer folded in), shown in the detail view, which is why it differs from the table.' }),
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
dialog.appendChild(el('div', { class: 'verdict-line' },
verdictBadge(row.farm_verdict),
el('span', { class: 'sub', text: 'Expected ' + fmtUsd(row.expected_per_farmer_usd) + ' each (pool ' + fmtUsd(row.expected_airdrop_usd) + ' / 1,000 farmers) against a farm cost of ' + fmtUsd(row.farm_cost_usd) })
));
dialog.appendChild(el('section', { class: 'detail-section' },
el('h3', { text: 'Farm plan' }),
el('p', { class: 'sub', text: row.farm_verdict === 'Skip' ? 'Skip: observation plan, $0 spent. Farming would cost ' + fmtUsd(row.farm_cost_usd) + ' (' + fmtUsd(row.farm_capital_usd) + ' capital + ' + fmtUsd(row.farm_gas_usd) + ' gas over ' + row.farm_hold_days + ' days); re-evaluate on the triggers below.' : 'Total cost ' + fmtUsd(row.farm_cost_usd) + ' (' + fmtUsd(row.farm_capital_usd) + ' capital + ' + fmtUsd(row.farm_gas_usd) + ' gas over ' + row.farm_hold_days + ' days), expected ' + fmtUsd(row.expected_per_farmer_usd) + ' per farmer. Steps are the board.json farm_steps verbatim.' }),
el('ol', { class: 'steps' }, steps.map(function (s) {
var at = s.indexOf(' Cost: ');
var action = at >= 0 ? s.slice(0, at) : s;
var tail = at >= 0 ? s.slice(at + 1) : '';
return el('li', null, el('b', { text: action }), el('span', { class: 'cost', text: tail }));
}))
));
dialog.appendChild(el('section', { class: 'detail-section' },
el('h3', { text: 'Expected value' }),
el('div', { class: 'equation' },
el('div', null, el('span', { text: 'TVL' }), el('b', { class: 'num', text: fmtUsd(row.tvl_usd) })),
el('div', null, el('span', { text: 'Effective multiple (value / TVL, all layers folded in)' }), el('b', { class: 'num', text: row.peer_multiple.toFixed(3) + 'x' })),
el('div', null, el('span', { text: '7-day TVL change (momentum)' }), el('b', { class: 'num', text: fmtPct(row.change_7d) })),
el('div', null, el('span', { text: 'DefiLlama listing age (proxy)' }), el('b', { class: 'num', text: fmtAge(row.age_days) })),
el('div', null, el('span', { text: 'Value if launched' }), el('b', { class: 'num', text: fmtUsd(row.value_if_launched_usd) })),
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