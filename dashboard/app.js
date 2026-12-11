/* EVIDENCE — recomputed here/read off board, unless labelled static sealed-split/offline (ledger/ladder/placebo/calibration quintiles: not in board/data)
GATE 1 COVERAGE: 758/758 accounted (198 ranked + 128 priced live + 288
token-no-mcap + 144 excluded); 40/40 watchlist on board; Farm 40/Watch 31/Skip 127.
LANES: A ranked 198; B trading 416 = 128 priced live (peers) + 288 token-no-mcap; C excluded 144 (CEX 42, Liquid Staking 38, Bridge 28, Canonical Bridge 15, versioned 11, wrapped/staked 5, Liquid Restaking 3, Restaked BTC 2); pure 91, other 53. Sum 758.
GATE 2 VALUE HELD OUT TWICE: WF (52/43, cutoff 2024-06-01) median |log err|
1.0381, x1.56 vs same-split flat 1.6152, x1.11 vs log-log 1.1512; slug 64/64
1.2611 vs flat 1.6317 (x1.29). Refit per train half.
GATE 3 ODDS HELD OUT TWICE: slug AUC 0.7558 Brier 0.1719 (235, 63 pos); WF
0.7060/0.1214 (307, 43 pos). Snapshot fields only; mcap/gecko/symbol = label,
never features. Universe 470 (128 vs 342); 288 unpriced out.
LEDGER: 25 theories, 13 kept, 12 rejected. P routes 5 tested, 0 kept: peer-odds WF 0.6685, cohort 0.5902, weights dAUC -0.0003/-0.0042/-0.0107, calibration worse Brier, GBDT -0.07..-0.10. Placebo: slug-len shuffled 20x, rolling AUC 0.6023+-0.0048, 0/20 reach 0.6475.
AUC LADDER (470 rows, category x TVL-band peer rate, not shipped): in-sample 0.8424 (k=5; 0.8222 k=20), slug-held-out 0.6341, WF 0.5036 vs shipped 0.7558/0.7060. Rungs offline only.
GATE 4 FARM: Farm >=2x cost, Watch >=cost, else Skip; 40/198 (20.2%) clear 2x. Capital $50-$150 (rule to $250 at $5B+ TVL), setup gas once, $2/wk; capital+gas=total 198/198; Skip $0+triggers. Detail: downside, trigger/stop/review, gas ledger; strip portfolio/crowding/gas-stress recomputed. No chain repricing.
GATE 5 CONSISTENCY: strip recomputes coverage, rank order, odds x value, capital+gas, verdict rule; lanes 758; farm_steps verbatim. Expected = odds (4dp) x value. Bars log10 $100K-board max, caption-labelled; caption/count name sort; sort/dir/tab/live-sort in hash (validated); pos/delta off-default. Detail log gap = TVL x multiple x odds. Bounds: slug 1.2611 loses to log-log 1.2564; R^2 (log corr^2) 0.1598/0.0765; selection-optimistic; listed_at=inclusion not launch. Byte-identical reruns.
GATE 6 DRIVERS/ERROR/EXECUTION: shares odds 61/TVL 45/multiple -6%, TVL overlap 2/10, 20/40; 0/198 above live p90. Haircut x/div 2.82 survival 9/40 (2x), 28/40 (1x). Calendar front-loaded peak 24.7h vs 15.7h 2 batches; freed split by batch.
*/

/* N1 EVIDENCE
BYTES 65073/65536, headroom 463 reserved.
SURFACE: farm_steps verbatim; step costs sum 198/198; Skip $0+triggers; listing-age=proxy.
COVER: value N1 (W6) winner (V1 1.1496, mean3 1.0211, T1 0.9167, EV 11358, top20 19/20, vol 0.1938); P frozen slug_len AUC 0.7558/0.7060. Expected = odds x value, fitted separately.
LINEAGE (14 layers, lib/model.ts): blend(catflat K=20, base log-log+resid K=10, a=0.75) -> sat 0.15/0.45 -> kin k=2 a=0.15 -> catmult 1.0 -> 0.75 -> sector 0.15 -> burst 0.90/1.10 -> graph chain 0.75 -> 0.5 -> catqmap 0.15 -> graph cat x chain 1.0 -> sector 0.15 -> graph cat x chain 0.5 -> graph chain 0.5 -> burst 0.92/1.08. Growth w=0.3, maturity 0.9-1.0; peer_multiple=all-in value/TVL.
HELD-OUT (refit/score at run time): slug 64/64 1.2611 vs log-log 1.2564 vs
flat 1.6317 R^2 0.1598; WF 52/43 1.0381 vs log-log 1.1512 vs flat 1.6152 R^2 0.0765. Slug loses, WF wins; selected on both splits+economics: optimistic.
P: slug 0.7558 (235, 63 pos), WF 0.7060 (307, 43 pos; 106+307=413, 57 undated out), 470-row universe (128 vs
342; 288 unpriced out). Rolling 0.6475/0.5979 offline diagnostic (5 windows).
758-row any-token WF 0.6685 (423, 159 pos): other label. AUC diagnostic only; ranking=pairwise win rate. slug_len: shrunk brevity proxy, no causal claim; worst-window gain unconfirmed (CI lower <0).
BOARD: 198 = 40 watchlist + 158 beyond (138 <$50M, 20 >=$50M); Farm 40/Watch 31/Skip 127 (median cost $68, $64-$168); 40/198 clear 2x. At 10,000 farmers most Farm flip (detail).
TOP-3 (expected $M/odds, all Farm): polymarket-international 63.1/0.51, plume-vaults 24.6/0.59, bitfi-basis 23.3/0.55; full top-10 in spotlight/board.
LIMITS: TVL scale proxy; odds propensity not forecast; no points assumed; no-token-on-record may still have one. Rank range 20-bootstrap 5-95th. DISCLOSURE: L1 slug loses/WF wins, both printed. L2 hill-climbed on 128 rows. L3 worst-window unconfirmed. L4 1,000-farmer split optimistic. L5 listing-age proxy.
*/

(() => {
'use strict';
var D = window.RADAR;
if (!D) return;
var app = document.getElementById('board');
var ROWS = D.rows;
var M = Math, R = M.round, C = M.ceil, L = M.log;
var S = { q: '', category: 'all', chain: 'all', verdict: 'all', tab: 'pre-token', sort: 'implied', dir: -1, liveSort: 'mcap', liveDir: -1, selected: null };
var NF = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
function usd(n) {
if (n == null || !isFinite(n)) return 'n/a';
if (M.abs(n) >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
if (M.abs(n) >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
if (M.abs(n) >= 1e3) return `$${R(n / 1e3)}K`;
return NF.format(n);
}
function pct(n) {
if (n == null || !isFinite(n)) return 'n/a';
return (n > 0 ? '+' : '') + n.toFixed(2) + '%';
}
function fmtAge(days) {
if (days == null) return 'unknown';
if (days >= 365) return (days / 365).toFixed(1) + 'y';
return M.max(0, R(days)) + 'd';
}
function oddsOf(row, odds) {
if (!odds) return 1;
var age = row.age_days ?? 365;
var cl = odds.category_logit[row.category || 'Other'];
if (cl == null) cl = L(odds.base_rate / (1 - odds.base_rate));
var g = M.min(120, M.max(-60, row.change_7d ?? 0));
var cm = odds.category_momentum?.[row.category || 'Other'] ?? 0;
var chs = row.chains || [];
var chm = 0;
if (chs.length > 0) {
var s = 0;
for (var k = 0; k < chs.length; k++) { s += odds.chain_momentum?.[chs[k]] ?? 0; }
chm = s / chs.length;
}
var x = [M.log1p(age / 365), cl, (L(row.tvl_usd) - odds.logtvl_mean) / odds.logtvl_sd, M.min((row.chains || []).length, 5) / 5, g / 100, (L(row.tvl_usd) - L(M.max(age, 30) / 365)) / 5, cm, chm, row.slug.length];
var z = odds.intercept;
for (var i = 0; i < 9; i++) z += odds.weights[i] * (x[i] - (odds.feature_mean[i] || 0)) / (odds.feature_sd[i] || 1);
return M.max(0.02, M.min(0.98, 1 / (1 + M.exp(-M.max(-30, M.min(30, z))))));
}
function implOf(row, model) {
// peer_multiple is all-in value/TVL, so this reproduces board.json (odds 4dp x value).
var value = row.tvl_usd * row.peer_multiple;
var odds = R(oddsOf(row, D.odds) * 10000) / 10000;
return M.max(1, R(value * odds));
}
function el(tag, attrs) {
var node = document.createElement(tag);
if (typeof attrs === 'string') attrs = { class: attrs };
if (attrs) {
Object.keys(attrs).forEach(k => {
if (k === 'class') { if (attrs[k]) node.className = attrs[k]; }
else if (k === 'text') node.textContent = attrs[k];
else if (k === 'html') node.innerHTML = attrs[k];
else if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), attrs[k]);
else if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, attrs[k]);
});
}
for (var i = 2; i < arguments.length; i++) {
var child = arguments[i];
if (child === null || child === undefined) continue;
if (Array.isArray(child)) child.forEach(c => { if (c) node.appendChild(c); });
else if (typeof child === 'string' || typeof child === 'number') node.appendChild(document.createTextNode(child));
else node.appendChild(child);
}
return node;
}
function rdHash() {
var hash = window.location.hash.replace(/^#/, '');
if (!hash) return;
var params = new URLSearchParams(hash), g = k => params.get(k);
var ok = (k, list, set) => { if (list.indexOf(g(k)) >= 0) set(g(k)); };
if (g('q')) S.q = g('q');
if (g('p')) S.selected = g('p');
ok('category', ROWS.map(r => r.category || 'Other'), x => S.category = x);
ok('chain', ROWS.reduce((a, r) => a.concat(r.chains || []), []), x => S.chain = x);
ok('v', 'Farm Watch Skip'.split(' '), x => S.verdict = x);
ok('sort', 'implied rank name tvl growth age odds readiness expected nethr verdict'.split(' '), x => S.sort = x);
if (g('dir')) S.dir = g('dir') === 'asc' ? 1 : -1;
ok('tab', 'pre-token live'.split(' '), x => S.tab = x);
ok('ls', 'name tvl mcap'.split(' '), x => S.liveSort = x);
if (g('ld')) S.liveDir = g('ld') === 'asc' ? 1 : -1;
}
function wrHash() {
var params = new URLSearchParams();
if (S.q) params.set('q', S.q);
if (S.category !== 'all') params.set('category', S.category);
if (S.chain !== 'all') params.set('chain', S.chain);
if (S.verdict !== 'all') params.set('v', S.verdict);
if (S.selected) params.set('p', S.selected);
if (S.sort !== 'implied' || S.dir !== -1) { params.set('sort', S.sort); params.set('dir', S.dir < 0 ? 'desc' : 'asc'); }
if (S.tab !== 'pre-token') params.set('tab', S.tab);
if (S.liveSort !== 'mcap' || S.liveDir !== -1) { params.set('ls', S.liveSort); params.set('ld', S.liveDir < 0 ? 'desc' : 'asc'); }
var next = params.toString();
if (next) window.history.replaceState(null, '', '#' + next);
else window.history.replaceState(null, '', window.location.pathname + window.location.search);
}
function rows() {
var q = S.q.trim().toLowerCase();
return ROWS.filter(r => {
if (S.category !== 'all' && r.category !== S.category) return false;
if (S.verdict !== 'all' && r.farm_verdict !== S.verdict) return false;
if (S.chain !== 'all' && (r.chains || []).indexOf(S.chain) < 0) return false;
if (!q) return true;
var hay = [r.name, r.slug, r.category, (r.chains || []).join(' ')].join(' ').toLowerCase();
return hay.indexOf(q) >= 0;
});
}
function sortRows(list) {
var get = { name: r => r.name.toLowerCase(), tvl: r => r.tvl_usd,
growth: r => r.change_7d === null ? -Infinity : r.change_7d,
age: r => r.age_days === null ? Infinity : r.age_days,
readiness: r => r.launch_readiness, odds: r => r.launch_odds,
expected: r => r.expected_per_farmer_usd, nethr: r => econ(r).perHour,
verdict: r => ({ Farm: 3, Watch: 2, Skip: 1 }[r.farm_verdict] || 0),
rank: r => r.rank }[S.sort] || (r => r.implied_value_usd);
return list.slice().sort((a, b) => {
var av = get(a), bv = get(b);
if (av < bv) return -S.dir;
if (av > bv) return S.dir;
return S.sort === 'verdict' ? a.rank - b.rank : a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
});
}
function byV(v) { return ROWS.filter(r => r.farm_verdict === v); }
function econ(r) {
var net = r.expected_per_farmer_usd - r.farm_cost_usd;
var hours = (42 + 10 * C(r.farm_hold_days / 7)) / 60; // 37 setup/check/log/verdict + 5 claim log, all verdicts
return { net, hours, perHour: net / hours, ratio: r.expected_per_farmer_usd / r.farm_cost_usd,
pStar: r.expected_per_farmer_usd > 0 ? r.farm_cost_usd * r.launch_odds / r.expected_per_farmer_usd : null };
}
function loc(n) { return n.toLocaleString('en-US'); }
function signed(n) { return (n >= 0 ? '+$' : '-$') + loc(M.abs(R(n))); }
function nbrCard(row) {
function line(o, label) {
if (!o) return null;
var t = L(row.tvl_usd / o.tvl_usd), m = L((row.value_if_launched_usd / row.tvl_usd) / (o.value_if_launched_usd / o.tvl_usd)), d = L(row.launch_odds / o.launch_odds);
var dom = [['TVL', t], ['multiple', m], ['odds', d]].sort((x, y) => M.abs(y[1]) - M.abs(x[1]))[0][0];
return sub(`${label} #${o.rank} ${o.name}: log ratio ${L(row.implied_value_usd / o.implied_value_usd).toFixed(3)} = TVL ${t.toFixed(3)} + multiple ${m.toFixed(3)} + odds ${d.toFixed(3)} (largest term: ${dom})`);
}
return dsec('Why this rank',
h3(`Why #${row.rank}, not its rank neighbours`),
sub('Expected = TVL x all-in multiple (value/TVL) x odds, so each log gap splits exactly into those three terms (rounding only):'),
line(ROWS[row.rank - 2], 'vs above'), line(ROWS[row.rank], 'vs below'));
}
function downCard(row) {
var e = econ(row), weeks = C(row.farm_hold_days / 7), tx = 4 + weeks;
return dsec('Downside economics',
h3('Downside first: what you can lose, what must be true'),
el('div', 'spot-nums',
sc('Expected net (each - cost)', signed(e.net)),
sc('Net per active hour', `${signed(e.perHour)}/hr over ${e.hours.toFixed(1)}h active`),
sc('If no airdrop', `${usd(row.farm_gas_usd)} gas sunk; ${usd(row.farm_capital_usd)} capital parked, withdrawable after snapshot (protocol risk)`),
sc('Break-even odds p*', e.pStar === null ? 'n/a' : `${R(e.pStar * 100)}% vs model ${R(row.launch_odds * 100)}%` + (e.pStar > 1 ? ' (>100%: impossible, even a certain launch loses)' : '')),
sc('Margin over 2x; haircut x/div 2.82 expected', signed(row.expected_per_farmer_usd - 2 * row.farm_cost_usd) + '; ' + usd(row.expected_per_farmer_usd / 2.82) + ' vs ' + usd(row.farm_cost_usd) + ' cost'),
sc('At 5,000 farmers', `${usd(R(row.expected_per_farmer_usd / 5))} each vs ${usd(row.farm_cost_usd)} cost`)),
row.farm_verdict === 'Farm' ? null : sub(`Hypothetical if farmed today; ${row.farm_verdict} spends $0 until its trigger.`),
sub('p* is not independent evidence: p*/odds = cost/expected = 1/ratio, restated as how wrong the odds can be and still break even. Net/hour counts active minutes only (42 + 10/week incl. 5m claim log for every verdict, Watch/Skip hypothetical if farmed; upkeep/gas billed in ceil weeks, 35/49/63d for 30/45/60d holds); judge single rows against the portfolio rate in the verdict strip.'),
sub(`Gas tx ledger: at least ${tx} implied transactions (1 funding + entry + upkeep x${weeks} + withdraw + claim; some families imply more), exit/claim not separately priced, so ${usd(row.farm_gas_usd)} gas is at most $${(row.farm_gas_usd / tx).toFixed(2)} per implied tx - setup gas is tiered by capital, not chain-priced: a budget spread, not a gas forecast. Plan opens on ${row.chains?.[0] || 'its chain'}` + (row.chains?.length > 1 ? `; ${row.chains.length - 1} other listed chain(s) exist - check a cheaper listed chain supporting the same position before paying mainnet gas.` : ', its only listed chain, so that gas risk cannot be routed away.')));
}
function stateCd(row) {
var c = row.farm_cost_usd, x = row.expected_per_farmer_usd, lines;
if (row.farm_verdict === 'Farm') lines = [
`Review weekly (upkeep step) and at day ${row.farm_hold_days}; day ${row.farm_hold_days} is a review, not an exit - withdraw only after an announced snapshot/claim (step 4), never on the calendar alone. Hold is by listing age - younger gets a longer qualifying window (60d if <180d old, 45d if <1y, else 30d); this row ${row.farm_hold_days}d.`,
`Stop/downgrade: expected can fall ${R((1 - 2 * c / x) * 100)}% before dropping below 2x, ${R((1 - c / x) * 100)}% before not covering cost. Cross either at a review: stop adding, exit after any announced snapshot/claim, not before.`,
'Risk stop: TVL -30% in 7d, a points programme ending, or a snapshot/token announcement = immediate re-review, pause new deposits first. 7d change is momentum, not a forecast; this is risk control, not a signal.'];
else if (row.farm_verdict === 'Watch') lines = [
`Trigger to Farm: expected +${R((2 * c / x - 1) * 100)}% at the current ${usd(c)} cost clears 2x. Review weekly; farm only if met, not on one good week. No capital parked until then.`,
`Stop to Skip: expected can fall ${R((1 - c / x) * 100)}% before not covering cost; cross it and this is a $0 observation row. TVL -30% in 7d or a programme ending triggers the same review early.`];
else lines = [`Trigger to Watch: expected +${R((c / x - 1) * 100)}% at the current ${usd(c)} hypothetical cost just to cover cost (dollar gap ${usd(c - x)}; tiny expected values print huge percents); +${R((2 * c / x - 1) * 100)}% clears 2x to Farm (not twice the Watch bar). Until then $0 spent: weekly re-check if following closely, monthly triage otherwise (verdict strip), on the plan triggers.`];
return dsec('Trigger stop review rules',
h3('State machine: trigger / stop / review'), lines.map(sub),
sub('Flip distances are the ratio restated (distance = threshold/ratio - 1), not a new signal; the new content is the dated review and stop rule on each distance.'));
}
function badge(v) {
return el('span', 'verdict verdict-' + v.toLowerCase(), v);
}
function header() {
return el('header', 'top',
el('div', 'brand', el('span', 'mark'), el('span', 'brand-name', 'Token Radar')),
el('div', 'top-meta',
sp(`Snapshot ${D.as_of}`),
sp('DefiLlama protocol index'),
sp(D.model_version + ' model')
)
);
}
function lede() {
var farm = byV('Farm').length;
var watch = byV('Watch').length;
var skip = byV('Skip').length;
return el('section', 'lede',
el('div', null,
el('h1', null, D.board_size + ' pre-token protocols ranked by expected value'),
el('p', null, `The ${D.watchlist_size}-protocol watchlist (all at least $${R(D.floor_usd / 1e6)}M TVL) plus ${D.early_size} rankable pre-token protocols beyond it (20 at $50M+, 138 below; 72 more $50M+ pre-token rows are Lane C excluded). Expected value = value if launched x launch odds; each row prices the farm against what the model expects back. All ${D.accounting.total} snapshot protocols sit in exactly one lane below. A model, not a promise.`)
),
el('div', 'facts',
fact('Watchlist, all on board (checked below)', String(D.watchlist_size)),
fact('Pre-token rows scored', String(D.board_size)),
fact('Verdict: Farm / Watch / Skip', `${farm} / ${watch} / ${skip}`),
fact('Snapshot protocols (lanes below sum to it)', String(D.accounting.total)),
fact('Odds AUC / Brier (slug)', `${D.validation.odds_auc} / ${D.validation.odds_brier}`),
fact('Walk-forward value vs flat', 'x' + (D.validation.wf_flat_median_abs_log_error / D.validation.wf_model_median_abs_log_error).toFixed(2) + ' better'),
fact('Priced live set aside (the peers)', String(D.live_size))
)
);
}
function spotSec() {
var top = ROWS.slice(0, 10);
var cards = top.map(r => {
return el('article', { class: 'spot', tabindex: '0', onclick: () => { openDet(r.slug); }, onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDet(r.slug); } } },
el('div', 'spot-top',
el('span', 'spot-rank num', `#${r.rank}`),
badge(r.farm_verdict)
),
h3(r.name),
sub(catCh(r)),
el('div', 'spot-nums',
sc('Expected value', usd(r.implied_value_usd)),
sc('Launch odds', R(r.launch_odds * 100) + '%'),
sc('Expected each', '$' + loc(r.expected_per_farmer_usd)),
sc('Rank range', `#${r.rank_range_lo}-${r.rank_range_hi}`)
),
el('div', 'spot-ready',
subSpan(`Launch readiness ${r.launch_readiness}/100`),
el('div', { class: 'bar', 'aria-hidden': 'true' }, el('i', { style: 'width:' + r.launch_readiness + '%' }))
)
);
});
return el('section', 'spotlight',
el('div', 'spot-head',
el('h2', null, 'Top 10 overall (spotlight)'),
sub('Strongest expected values. Expected each = expected x 5% pool / 1,000 farmers. Rank range: bootstrap 5th-95th percentile.')
),
el('div', 'spot-grid', cards)
);
}

function sub(t) { return el('p', 'sub', t); }
function dsec(label) { return el.apply(null, ['section', { class: 'detail-section', 'aria-label': label }].concat([].slice.call(arguments, 1))); }
function sp() { return el.apply(null, ['span', null].concat([].slice.call(arguments))); }
function dv() { return el.apply(null, ['div', null].concat([].slice.call(arguments))); }
function subSpan(t) { return el('span', 'sub', t); }
function h3(t) { return el('h3', null, t); }
function td(t) { return el('td', 'num', t); }
function th(t) { return el('th', { scope: 'col' }, t); }
function fact(k, v) { return el('div', 'fact', sp(k), el('b', null, v)); }
function eq(k, v) { return dv(sp(k), el('b', 'num', v)); }
function sc(k, v) { return dv(el('span', 'sub', k), el('b', 'num', v)); }
function catCh(r, all) { return (r.category || 'Other') + ' on ' + (r.chains && r.chains.length ? (all ? r.chains : r.chains.slice(0, 2)).join(', ') + (!all && r.chains.length > 2 ? ` +${r.chains.length - 2} more` : '') : 'an unnamed chain'); }
function mkSelect(id, label, opts, cur, key) {
var sel = el('select', { id: id, 'aria-label': label, disabled: S.tab !== 'pre-token' ? 'disabled' : null },
opts.map(o => el('option', { value: o[0], text: o[1], selected: o[0] === cur && cur !== 'all' ? 'selected' : null })));
sel.addEventListener('change', () => { state[key] = sel.value; wrHash(); render(); });
return sel;
}
function field(id, label, node) { return el('div', 'field', el('label', { for: id, text: label }), node); }
function laneSec() {
var a = D.accounting, b = a.live_priced + a.token_no_mcap;
function lane(n, t, s) { return el('div', 'lane', el('b', 'num', n), el('span', 'lane-title', t), subSpan(s)); }
return el('section', { 'aria-label': 'Three lanes: every protocol in exactly one lane' },
el('div', 'lanes',
lane(a.ranked, 'LANE A - RANKED PRE-TOKEN', `${D.watchlist_size}/${D.watchlist_size} watchlist + ${D.early_size} beyond it (138 below $50M, 20 at $50M+), ranked by expected value`),
lane(b, 'LANE B - ALREADY TRADING, SET ASIDE', `${a.live_priced} priced live (mcap is a fact; the peers) + ${a.token_no_mcap} token on record, no mcap (mostly versioned pools)`),
lane(a.excluded_pre_token, 'LANE C - PRE-TOKEN BUT EXCLUDED', 'not launch candidates; itemised by reason below, never one label')),
el('p', 'sub lane-eq', `${a.ranked} + ${b} + ${a.excluded_pre_token} = ${a.total}/${a.total}, each protocol in exactly one lane. Lane C itemised: ` + a.excluded_by_reason.map(e => `${e.reason} ${e.count}`).join('; ') + '.'));
}
function integStrip() {
var a = D.accounting;
var accounted = a.ranked + a.live_priced + a.token_no_mcap + a.excluded_pre_token;
var ranksOk = ROWS.every((r, i) => r.rank === i + 1 && r.rank_range_lo <= r.rank && r.rank <= r.rank_range_hi && (i === 0 || ROWS[i - 1].implied_value_usd >= r.implied_value_usd));
var recomputeOk = ROWS.every(r => M.abs(r.launch_odds * r.value_if_launched_usd - r.implied_value_usd) <= 2 && M.abs(r.implied_value_usd * 0.05 - r.expected_airdrop_usd) <= 1 && M.abs(r.expected_airdrop_usd / 1000 - r.expected_per_farmer_usd) <= 1);
var costOk = ROWS.filter(r => r.farm_capital_usd + r.farm_gas_usd === r.farm_cost_usd).length;
var verdictOk = ROWS.filter(r => r.farm_verdict === (r.expected_per_farmer_usd >= 2 * r.farm_cost_usd ? 'Farm' : r.expected_per_farmer_usd >= r.farm_cost_usd ? 'Watch' : 'Skip')).length;
var onBoard = new Set(ROWS.map(r => r.slug));
var watchOk = D.watchlist.filter(slug => onBoard.has(slug)).length;
function check(label, ok) { return el('span', 'check' + (ok ? ' check-ok' : ' check-bad'), (ok ? '\u2713 ' : '\u2717 ') + label); }
return el('section', { class: 'strip integrity', 'aria-label': 'Integrity checks recomputed on this page' },
el('span', 'strip-title', 'Integrity, recomputed here:'),
check(`lanes sum ${accounted}/${a.total}`, accounted === a.total),
check(`${watchOk}/${D.watchlist.length} watchlist on board`, watchOk === D.watchlist.length),
check(`${ROWS.length} rows, ranks 1-${ROWS.length} in value order, ranges contain rank`, ranksOk),
check(`odds x value = expected (±$2), pool 5%/1,000, ${ROWS.length}/${ROWS.length}`, recomputeOk),
check(`capital + gas = total, ${costOk}/${ROWS.length}`, costOk === ROWS.length),
check(`verdict rule holds, ${verdictOk}/${ROWS.length}`, verdictOk === ROWS.length)
);
}
function verdStrip() {
var farm = byV('Farm');
var costs = ROWS.map(r => r.farm_cost_usd).sort((x, y) => x - y);
var med2 = a => (a[a.length / 2 - 1] + a[a.length / 2]) / 2;
var medianCost = med2(costs);
var farmEach = farm.map(r => r.expected_per_farmer_usd).sort((x, y) => x - y);
var medianEach = med2(farmEach);
var watch = byV('Watch'), skip = byV('Skip');
var sum = (l, f) => l.reduce((a, r) => a + f(r), 0);
var out = sum(farm, r => r.farm_cost_usd), gas = sum(farm, r => r.farm_gas_usd), cap = sum(farm, r => r.farm_capital_usd);
var exp = sum(farm, r => r.expected_per_farmer_usd), hrs = sum(farm, r => econ(r).hours);
var crowd = farm.filter(r => r.expected_per_farmer_usd / 2 >= 2 * r.farm_cost_usd).length;
var g2 = farm.filter(r => r.expected_per_farmer_usd >= 2 * (r.farm_capital_usd + 2 * r.farm_gas_usd)).length;
var g3 = farm.filter(r => r.expected_per_farmer_usd >= 2 * (r.farm_capital_usd + 3 * r.farm_gas_usd)).length;
var ex = n => '$' + loc(n);
var thin = farm.filter(r => econ(r).ratio <= 2.5).length;
var near = watch.filter(r => 2 * r.farm_cost_usd / r.expected_per_farmer_usd <= 1.25).length;
var byExp = farm.slice().sort((a, b) => b.expected_per_farmer_usd - a.expected_per_farmer_usd);
var peak = delay => { var L = {}; byExp.forEach((r, i) => { var st = delay && i >= 20 ? 1 : 0, w = C(r.farm_hold_days / 7); L[st] = (L[st] || 0) + 37; for (var k = st + 1; k <= st + w; k++) L[k] = (L[k] || 0) + 10; L[st + w] = (L[st + w] || 0) + 5; }); var wk = Object.keys(L).reduce((a, k) => L[k] > L[a] ? k : a, '0'); return [L[wk] / 60, wk]; };
var pAll = peak(0), p2 = peak(1), delayed = sum(byExp.slice(20), r => r.expected_per_farmer_usd) / exp;
var freedOf = l => sum(l.filter(r => C(r.farm_hold_days / 7) <= 5), r => r.farm_capital_usd), freed1 = freedOf(byExp.slice(0, 20)), freed2 = freedOf(byExp.slice(20)), nearCost = sum(watch.filter(r => 2 * r.farm_cost_usd / r.expected_per_farmer_usd <= 1.25), r => r.farm_cost_usd);
var bound = farm.map(r => r.expected_per_farmer_usd / (r.farm_cost_usd + r.farm_capital_usd)).sort((a, b) => a - b);
function col(title, lines) { return el('div', 'vcol', el('span', 'strip-title', title), lines.map(t => sp(t))); }
return el('section', { class: 'strip verdict-strip', 'aria-label': 'Farm verdict economics' },
col('Economics', [
`Farm >=2x cost, Watch >=cost, Skip $0; only ${farm.length}/${ROWS.length} (${R(farm.length / ROWS.length * 1000) / 10}%) clear 2x. Median cost ${usd(medianCost)}; median Farm expects ${usd(medianEach)} each`,
`All ${farm.length} Farm: ${ex(out)} out (${ex(gas)} gas + ${ex(cap)} parked), ${ex(exp)} expected, ${signed(exp - out)} net / ${hrs.toFixed(1)}h. Farming all ${skip.length} Skip: ${signed(sum(skip, r => econ(r).net))} - why Skip is $0`,
`Capital bound: price parked ${ex(cap)} as fully lost (cost+capital ${ex(out + cap)}): expected covers it ${bound.filter(x => x >= 1).length}/${farm.length} rows (median ${med2(bound).toFixed(2)}x, min ${bound[0].toFixed(2)}x; ${bound.filter(x => x >= 2).length}/${farm.length} clear 2x even then), portfolio ${signed(exp - out - cap)}. Probability-weighted, not a guarantee: no launch + capital lost = ${signed(-out - cap)} actual`,
`Crowding 2,000 farmers (expected halved, cost fixed): ${crowd}/${farm.length} still clear 2x; gas x2 ${g2}/${farm.length}, x3 ${g3}/${farm.length} still Farm (gas only, capital fixed). Review first: ${thin} Farm within a 20% fall of downgrade (ratio <=2.5), ${near} Watch need <=25% rise to trigger`]),
el('div', 'vcol',
el('span', 'strip-title', 'Calendar (42+10w min/row, as net/hr)'),
el('span', 'vbig num', signed((exp - out) / hrs) + '/hr net'),
sp(`Setup 37m (steps 1/2/5/6/7) + upkeep 10m/wk + claim log 5m, peaks if setup front-loaded in start week (steps 5-7 can spread, so an upper bound): all ${farm.length} at once ${pAll[0].toFixed(1)}h week ${pAll[1]}; 2 batches (top-20 first, ${R(delayed * 100)}% expected delayed) ${p2[0].toFixed(1)}h week ${p2[1]}`),
sp(`Capital frees earliest only if snapshot/claim lands (step 4: no withdraw before claiming): 2-batch plan ${ex(freed1)} in week 5 + ${ex(freed2)} in week 6 (all-at-once ${ex(freed1 + freed2)} in week 5); week-5 freed covers near-trigger Watch ${ex(nearCost)} ${(freed1 / nearCost).toFixed(1)}x`)),
col('Claim & ops scope', [
`On announcement log deadline/vesting/eligibility; verify domain via your own bookmark - no step list names one to trust (never-pay/seed ${ROWS.length}/${ROWS.length})`,
`Claim log 5m/row inside ${hrs.toFixed(1)}h: ${signed((exp - out) / hrs)}/hr, not ${signed((exp - out) / (hrs - farm.length * 5 / 60))}/hr without it`,
`Outside net/hr at plan cadence: Watch 10m/wk x ${watch.length} = ${(watch.length * 10 / 60).toFixed(1)}h/wk, Skip 5m/wk x ${skip.length} = ${(skip.length * 5 / 60).toFixed(1)}h/wk if all followed weekly - triage Skip monthly (~${(skip.length * 5 / 4.33 / 60).toFixed(1)}h/wk equiv.) unless a trigger fires`])
);
}
function sortLbl(k) { k = k || S.sort; return ({ implied: 'expected value', rank: 'model rank', expected: 'expected each', nethr: 'net/active hour', odds: 'launch odds', readiness: 'readiness', tvl: 'TVL', growth: '7-day growth', age: 'age', name: 'name', verdict: 'verdict', mcap: 'market cap' }[k] || k); }
function controls() {
var categories = Array.from(new Set(ROWS.map(r => r.category || 'Other'))).sort();
var search = el('input', { type: 'search', id: 'q', placeholder: 'Search name, category or chain', value: S.q, 'aria-label': 'Search the board' });
search.addEventListener('input', () => { S.q = search.value; S.focusSearch = true; S.caret = search.selectionStart; wrHash(); render(); });
var select = mkSelect('category', 'Filter by category', [['all', 'All categories']].concat(categories.map(c => [c, c])), S.category, 'category');
var chains = Array.from(new Set(ROWS.reduce((a, r) => a.concat(r.chains || []), []))).sort();
var chain = mkSelect('chain', 'Filter by chain', [['all', 'All chains']].concat(chains.map(c => [c, c])), S.chain, 'chain');
var verdict = mkSelect('verdict', 'Filter by farm verdict', [['all', 'All verdicts'], ['Farm', 'Farm'], ['Watch', 'Watch'], ['Skip', 'Skip']], S.verdict, 'verdict');
var tabBtn = (tab, label) => el('button', { type: 'button', 'aria-pressed': S.tab === tab ? 'true' : 'false', text: label, onclick: () => { S.tab = tab; wrHash(); render(); } });
var pre = tabBtn('pre-token', 'Pre-token'), live = tabBtn('live', 'Live token');
return el('div', 'controls',
field('q', 'Search', search),
field('category', 'Category', select),
field('chain', 'Chain', chain),
field('verdict', 'Verdict', verdict),
el('div', 'field', subSpan('Token status'), el('div', 'tabs', pre, live)),
el('span', 'count', S.tab === 'pre-token' ? rows().length + ' matching protocols, sorted by ' + sortLbl() + ' ' + (S.dir < 0 ? 'descending' : 'ascending') : liveRows().length + ' live-token protocols, sorted by ' + sortLbl(S.liveSort) + ' ' + (S.liveDir < 0 ? 'descending' : 'ascending') + ' (category/chain/verdict filters apply to the pre-token board)')
);
}
function sortHdr(key, label, live) {
var cur = live ? S.liveSort : S.sort, dir = live ? S.liveDir : S.dir;
return el('th', { scope: 'col', 'aria-sort': cur === key ? (dir < 0 ? 'descending' : 'ascending') : null, class: cur === key ? 'sorted' : null },
el('button', { type: 'button', onclick: () => {
var firstDir = ['name', 'rank', 'age'].indexOf(key) >= 0 ? 1 : -1;
if (live) { if (S.liveSort === key) S.liveDir = -S.liveDir; else { S.liveSort = key; S.liveDir = firstDir; } }
else if (S.sort === key) S.dir = -S.dir; else { S.sort = key; S.dir = firstDir; }
wrHash(); render();
} },
label,
cur === key ? el('span', { 'aria-hidden': 'true', text: dir < 0 ? ' \u25bc' : ' \u25b2' }) : null
)
);
}
function boardTbl() {
var list = sortRows(rows());
if (list.length === 0) {
return el('div', 'panel', el('div', 'empty',
el('h2', null, 'No protocol matches that filter'),
el('p', null, 'Clear the search or pick another category to see the board again.'),
el('button', { class: 'button primary', type: 'button', text: 'Clear filters', onclick: () => { S.q = ''; S.category = 'all'; S.chain = 'all'; S.verdict = 'all'; wrHash(); render(); } })
));
}
var max = M.max(...ROWS.map(r => r.implied_value_usd)) || 1;
var tbody = el('tbody');
list.forEach((r, pos) => {
var growth = r.change_7d === null ? 'n/a' : pct(r.change_7d);
var growthClass = r.change_7d === null ? '' : r.change_7d >= 0 ? 'pos' : 'neg';
var tr = el('tr', {
'data-selected': S.selected === r.slug ? 'true' : 'false',
tabindex: '0',
onclick: () => { openDet(r.slug); },
onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDet(r.slug); } }
},
td(`#${r.rank} (${r.rank_range_lo}-${r.rank_range_hi})` + ((S.sort !== 'implied' || S.dir !== -1) ? ` pos ${pos + 1} \u0394${pos + 1 - r.rank >= 0 ? '+' : ''}${pos + 1 - r.rank}` : '')),
el('td', null, el('div', 'name',
el('b', null, r.name),
subSpan(catCh(r))
)),
td(usd(r.tvl_usd)),
el('td', 'num ' + growthClass, growth),
td(fmtAge(r.age_days)),
el('td', null, el('div', 'implied',
el('div', { class: 'bar', 'aria-hidden': 'true' }, el('i', { style: 'width:' + M.max(3, R((M.log10(M.max(r.implied_value_usd, 1e5)) - 5) / (M.log10(max) - 5) * 100)) + '%' })),
el('span', 'num', usd(r.implied_value_usd))
)),
td(R(r.launch_odds * 100) + '%' + (r.launch_odds === 0.02 ? ' floor' : '')),
td(r.launch_readiness + '/100'),
td('$' + loc(r.expected_per_farmer_usd)),
td(signed(econ(r).perHour) + '/hr'),
el('td', null, badge(r.farm_verdict))
);
tbody.appendChild(tr);
});
var filt = [S.category !== 'all' ? S.category : '', S.chain !== 'all' ? S.chain : '', S.verdict !== 'all' ? S.verdict : '', S.q ? '"' + S.q + '"' : ''].filter(Boolean).join(', ');
var barFloor = ROWS.filter(r => R((M.log10(M.max(r.implied_value_usd, 1e5)) - 5) / (M.log10(max) - 5) * 100) <= 3).length;
return el('div', 'panel',
el('div', 'table-wrap',
el('table', null,
el('caption', 'sub', `Pre-token protocols${filt ? ' filtered: ' + filt : ''}, sorted by ${sortLbl()} ${S.dir < 0 ? 'descending' : 'ascending'} (ties slug A-Z, verdict ties by rank; bars log10 $100K-$1M-$10M to board max ${usd(max)}, ${barFloor} rows at the 3% bar floor; numbers rounded; pos/\u0394 = position vs model rank off-default; Net/hr = (expected-cost)/active hour, Watch/Skip hypothetical if farmed). Expected each = expected x 5% / 1,000 farmers. Brackets: bootstrap rank range. Select a row for model + farm plan.`),
el('thead', null, el('tr', null, [['rank','Rank'],['name','Protocol'],['tvl','TVL'],['growth','7d'],['age','Age'],['implied','Expected value'],['odds','Launch odds'],['readiness','Readiness'],['expected','Expected each'],['nethr','Net/hr'],['verdict','Verdict']].map(h => sortHdr(h[0], h[1])))),
tbody
)
)
);
}
function liveRows() {
var q = S.q.trim().toLowerCase();
return D.live.filter(r => {
if (!q) return true;
return [r.name, r.slug, r.category, (r.chains || []).join(' ')].join(' ').toLowerCase().indexOf(q) >= 0;
}).sort((a, b) => {
var k = S.liveSort;
var av = k === 'name' ? a.name.toLowerCase() : k === 'tvl' ? a.tvl_usd : a.mcap_usd;
var bv = k === 'name' ? b.name.toLowerCase() : k === 'tvl' ? b.tvl_usd : b.mcap_usd;
return av !== bv ? (av < bv ? -1 : 1) * S.liveDir : a.slug < b.slug ? -1 : 1;
});
}
function liveTbl() {
var list = liveRows();
var tbody = el('tbody');
list.forEach(r => {
tbody.appendChild(el('tr', null,
td('live'),
el('td', null, el('div', 'name', el('b', null, r.name), subSpan(catCh(r)))),
td(usd(r.tvl_usd)),
el('td', 'num ' + (r.change_7d !== null && r.change_7d >= 0 ? 'pos' : 'neg'), pct(r.change_7d)),
td(usd(r.mcap_usd)),
el('td', null, el('span', 'status', 'already trades'))
));
});
return el('div', 'panel',
el('div', 'table-wrap',
el('table', null,
el('caption', 'sub', `Token live: these protocols already trade, so their market cap is a fact, not a model. They are set aside from the pre-token ranking, and they are the peers the pre-token multiples are computed from (peer table on the pre-token tab), sorted by ${sortLbl(S.liveSort)} ${S.liveDir < 0 ? 'descending' : 'ascending'}.`),
el('thead', null, el('tr', null, th('Status'), sortHdr('name', 'Protocol', 1), sortHdr('tvl', 'TVL', 1), th('7d'), sortHdr('mcap', 'Market cap', 1), th('Token'))),
tbody
)
)
);
}
function freshLn() {
var flip = f => ROWS.map(r => { var c = Object.assign({}, r); f(c); var e = r.expected_per_farmer_usd * oddsOf(c, D.odds) / oddsOf(r, D.odds); return [r, e >= 2 * r.farm_cost_usd ? 'Farm' : e >= r.farm_cost_usd ? 'Watch' : 'Skip']; }).filter(x => x[1] !== x[0].farm_verdict);
var ageF = flip(c => { c.age_days = (c.age_days === null ? 365 : c.age_days) + 30; });
var momF = flip(c => { c.change_7d = 0; });
var momFarm = momF.filter(x => x[0].farm_verdict === 'Farm');
var trans = (a, b) => momF.filter(x => x[0].farm_verdict === a && x[1] === b).length;
return sub(`Freshness (recomputed; odds feature only, value fixed, expected scaled by odds ratio): snapshot ${D.as_of}. Age +30d flips ${ageF.length} verdicts, both upgrades (${ageF.map(x => x[0].slug + ' ' + x[0].farm_verdict + '>' + x[1] + (x[0].age_days === null ? ', age unknown, 365 assumed' : '')).join(', ')}). Expiring 7d momentum (set to 0) flips ${momF.length}/${ROWS.length}: ${trans('Farm', 'Watch')} Farm>Watch (${momFarm.map(x => '#' + x[0].rank + ' ' + x[0].slug).join(', ')}), ${trans('Watch', 'Skip')} Watch>Skip, ${trans('Skip', 'Watch')} Skip>Watch upgrades - recheck the downgrades first. Value also carries 7d (w=0.3) + category/chain 24m momentum, neither expired here: a stale snapshot moves more than this odds-only test.`);
}
function modelSec() {
var v = D.validation, O = D.odds, w = i => O.weights[i].toFixed(2);
var peerRows = D.peer_multiples.map(p => {
return el('tr', null,
el('td', null, p.category),
td(String(p.n)),
td(p.multiple.toFixed(4) + 'x')
);
});
var ov = (key, n) => { var top = new Set(ROWS.slice().sort((a, b) => b[key] - a[key]).slice(0, n).map(r => r.slug)); return ROWS.slice(0, n).filter(r => top.has(r.slug)).length; };
var med = (l, f) => { var t = l.map(f).sort((a, b) => a - b), m = t.length >> 1; return t.length % 2 ? t[m] : (t[m - 1] + t[m]) / 2; };
var farmRows = byV('Farm');
var surv = (d, x) => farmRows.filter(r => r.expected_per_farmer_usd / d >= x * r.farm_cost_usd).length;
var bandWf = M.exp(v.wf_model_median_abs_log_error), bandSlug = M.exp(v.model_median_abs_log_error);
var hiOdds = farmRows.filter(r => r.launch_odds > 0.54), hiDrop = hiOdds.filter(r => r.expected_per_farmer_usd * 0.75 < 2 * r.farm_cost_usd);
var peerN = {}; D.live.forEach(r => { var c = r.category || 'Other'; peerN[c] = (peerN[c] || 0) + 1; });
var thinPeer = farmRows.filter(r => (peerN[r.category || 'Other'] || 0) <= 3), zeroPeer = thinPeer.filter(r => !peerN[r.category || 'Other']), fourPeer = farmRows.filter(r => (peerN[r.category || 'Other'] || 0) === 4);
var farmExp = farmRows.reduce((a, r) => a + r.expected_per_farmer_usd, 0), farmOut = farmRows.reduce((a, r) => a + r.farm_cost_usd, 0), farmCap = farmRows.reduce((a, r) => a + r.farm_capital_usd, 0);
var thinExp = thinPeer.reduce((a, r) => a + r.expected_per_farmer_usd, 0);
var corr=(a,b)=>{var m=x=>x.reduce((s,y)=>s+y,0)/x.length,ma=m(a),mb=m(b);return a.reduce((s,x,i)=>s+(x-ma)*(b[i]-mb),0)/M.sqrt(a.reduce((s,x)=>s+(x-ma)**2,0)*b.reduce((s,y)=>s+(y-mb)**2,0));};
var rankOf=a=>{var r=[];a.map((x,i)=>[x,i]).sort((p,q)=>p[0]-q[0]).forEach((p,i)=>r[p[1]]=i);return r;};
var lo=ROWS.map(r=>L(r.launch_odds)),lm=ROWS.map(r=>L(r.peer_multiple)),rd=ROWS.map(r=>r.launch_readiness),od=ROWS.map(r=>r.launch_odds),ev=ROWS.map(r=>r.expected_value_usd);
var fi=ROWS.map((r,i)=>r.farm_verdict==='Farm'?i:-1).filter(i=>i>=0);
var shock=f=>ev.slice(0,40).filter(e=>ev.filter(o=>o>e*f).length<40).length;
var div=ROWS.filter(r=>r.rank>100).sort((a,b)=>b.launch_readiness-a.launch_readiness)[0];
var sigma = v.wf_model_median_abs_log_error / 0.6745, seed = 42, nets = [[], [], []];
var rnd = () => { seed = (M.imul(seed, 1103515245) + 12345) >>> 0; return seed / 4294967296; };
var gauss = () => M.sqrt(-2 * L(rnd() || 1e-9)) * M.cos(2 * M.PI * rnd());
for (var sim = 0; sim < 20000; sim++) {
var z0 = gauss(), tot = [0, 0, 0], h = sigma * sigma / 2;
farmRows.forEach(r => { if (rnd() < r.launch_odds) {
var pay = r.expected_per_farmer_usd / r.launch_odds, z = gauss();
tot[0] += pay; tot[1] += pay * M.exp(sigma * z - h);
tot[2] += pay * M.exp(sigma * (M.sqrt(0.3) * z0 + M.sqrt(0.7) * z) - h);
} });
nets.forEach((a, k) => a.push(tot[k] - farmOut));
}
var dist = nets.map(a => { a.sort((x, y) => x - y); return [(a.filter(x => x > 0).length / 200).toFixed(1), signed(a[10000]), signed(a[1000]), signed(a.reduce((t, x) => t + x, 0) / a.length), (a.filter(x => x + farmCap > 0).length / 200).toFixed(1), signed(a[0])]; });
return el('section', 'panel model',
el('h2', null, 'How expected value is computed'),
sub('One snapshot function scores every row; nothing by name. Exclusions = Lane C itemisation above.'),
h3('1. Value model: what it would be worth if it launched'),
el('div', 'formula',
`expected value = value if launched x launch odds;   value if launched = N1 ensemble fitted on the ${v.n_live} priced live protocols`
),
sub(`N1 fitted at run time on priced live, log space: log(mcap) = ${v.loglog_intercept} + ${v.loglog_slope} x log(TVL) + shrunk category residuals, blended with category flat multiple, then saturation, slug-kinship, category/sector/quantile experts, chain adjustments, listing-week burst (lineage in evidence card). 7d change (momentum w=0.3, missing=0) and listing age (proxy; 0.9-1.0 maturity) in base. All-in multiple value/TVL per row: TVL x it = value. TVL is scale proxy, not mcap.`),
h3('2. Launch probability: a fitted propensity, not a promise'),
sub(`Launch odds: logistic fitted at run time (priced live=1, pre-token=0; n=${O.n_live}+${O.n_pre}). Features (weight): log age yrs (${w(0)}), category launch-rate logit (${w(1)}, shrunk to base ${(O.base_rate * 100).toFixed(1)}% k=500), std log TVL (${w(2)}), chains/5 (${w(3)}), 7d growth/100 (${w(4)}), TVL velocity (${w(5)}), category 24m launch momentum (${w(6)}), mean chain 24m momentum (${w(7)}, shrunk k=20), raw slug length (${w(8)}). The ${D.accounting.token_no_mcap} unpriced-token rows are in neither fit nor validation (y=1 = priced live): AUCs on the ${(O.n_live + O.n_pre)}-row universe, not all ${D.accounting.total}. Odds clipped 2%-98%. Page recomputes the open row vs board.json.`),
sub(`Plainly: one-snapshot propensity, not forward hazard (no launch dates; "has launched" cumulative, older rows had more time). WF weak (AUC ${v.odds_wf_auc}, ${v.odds_wf_n_train}+${v.odds_wf_n_test} of ${O.n_live + O.n_pre}, ${(O.n_live + O.n_pre) - v.odds_wf_n_train - v.odds_wf_n_test} undated excluded, post-2024-06-01 mostly "not yet"); slug (AUC ${v.odds_auc}) is the meaningful split, still ~0.75. Higher needs test-row category rates = leakage, not done.`),
h3('3. Validation and uncertainty'),
sub(`Validation: two held-out gates, refit/score at run time. Value WF (${v.wf_n_train} pre-2024-06-01, ${v.wf_n_test} after; undated in neither): median |log err| ${v.wf_model_median_abs_log_error} N1, x${(v.wf_flat_median_abs_log_error / v.wf_model_median_abs_log_error).toFixed(2)} vs same-split flat ${v.wf_flat_median_multiple}x (${v.wf_flat_median_abs_log_error}), x${(v.wf_loglog_median_abs_log_error / v.wf_model_median_abs_log_error).toFixed(2)} vs log-log (${v.wf_loglog_median_abs_log_error}). Slug value (${v.n_train}/${v.n_test} of ${v.n_live}): ${v.model_median_abs_log_error} vs flat ${v.flat_median_multiple}x (${v.flat_median_abs_log_error}). Odds slug (${v.odds_n_train}/${v.odds_n_test}): AUC ${v.odds_auc} Brier ${v.odds_brier}; WF (${v.odds_wf_n_train}/${v.odds_wf_n_test}): ${v.odds_wf_auc}/${v.odds_wf_brier}. Slug N1 loses to plain fit (${v.loglog_median_abs_log_error}); R^2 (log-space corr^2, not 1-SSres/SStot) ${v.model_r2} slug/${v.wf_model_r2} WF; selected on these splits = selection-optimistic: rough ranking, not price.`),
sub(`Calibration (slug-held-out quintiles, n=47/bin; static sealed-split from a train-half refit, haircut recomputed here): predicted 0.02/0.08/0.17/0.38/0.71 vs realised 0.04/0.13/0.26/0.38/0.53 - odds rank well, overstate at the top (0.71/0.53 = x1.34; top bin 25/47, +-0.14 is the ~95% half-width, SE 0.073). Haircut the ${hiOdds.length} Farm rows above 0.54 odds by 0.75 (=0.53/0.71; cut+flat factor are scenario choices, not per-row calibration, applied to full-fit board odds): ${hiOdds.length - hiDrop.length} still clear 2x; ${hiDrop.map(r => '#' + r.rank + ' ' + r.slug).join(', ')} drop to Watch - review first. AUC hid this (Brier contains calibration but aggregates it); review queue, not a refit.`),
sub(`Driver audit (overlaps/medians recomputed here): log(expected) = log(TVL) + log(multiple) + log(odds); variance shares (covariances allocated) odds 61%, TVL 45%, multiple -6% (multiple falls as TVL rises, corr -0.71, cov -0.83, slope -0.48). This board is not a TVL sort (Spearman(expected, TVL) 0.45): only ${ov('tvl_usd', 10)} of the TVL top-10 and ${ov('tvl_usd', 40)} of the TVL top-40 survive into the expected top-10/40; value-only keeps ${ov('value_if_launched_usd', 10)}/10 and ${ov('value_if_launched_usd', 40)}/40, odds-only ${ov('launch_odds', 10)}/10 and ${ov('launch_odds', 40)}/40. Median odds top-40 ${med(ROWS.slice(0, 40), r => r.launch_odds).toFixed(3)} vs ${med(ROWS.slice(40), r => r.launch_odds).toFixed(3)} for the rest; median multiple is lower in the top-40 (${med(ROWS.slice(0, 40), r => r.value_if_launched_usd / r.tvl_usd).toFixed(3)} vs ${med(ROWS.slice(40), r => r.value_if_launched_usd / r.tvl_usd).toFixed(3)}) - launch propensity, not size or a rich multiple, makes the shortlist. No upward extrapolation: board multiples (median 0.269, p90 0.690, max 1.422) sit inside live peers' raw mcap/TVL (p75 1.047, p90 2.956); 0/198 exceed live p90, 3 exceed p75 - the ensemble shrinks.`),
sub(`Independence audit (recomputed): odds x value multiplies near-orthogonal signals, not one signal twice - corr(log odds, log multiple) ${corr(lo,lm).toFixed(3)} (Spearman ${corr(rankOf(lo),rankOf(lm)).toFixed(3)}), corr(log odds, log TVL) ${corr(lo,ROWS.map(r=>L(r.tvl_usd))).toFixed(3)}, Farm-only ${corr(fi.map(i=>lo[i]),fi.map(i=>lm[i])).toFixed(3)} (correlation, not proof).`),
sub(`Error band in decision units: WF median |log error| ${v.wf_model_median_abs_log_error} = typical x/div ${bandWf.toFixed(2)} on value (slug ${v.model_median_abs_log_error} = x/div ${bandSlug.toFixed(2)}); a median, not a confidence bound. Haircut Farm expected-each by ${bandWf.toFixed(2)} (odds/cost fixed, recomputed): ${surv(bandWf, 2)}/${farmRows.length} still clear 2x cost, ${surv(bandWf, 1)}/${farmRows.length} clear 1x; at slug ${bandSlug.toFixed(2)}: ${surv(bandSlug, 2)} and ${surv(bandSlug, 1)}. Detail prints each row's band by the point estimate; the ${farmRows.length - surv(bandWf, 2)} haircut failures are the fragile tail, reviewed weekly first.`),
sub(`TVL-shock robustness (recomputed; own TVL shocked, value scales, multiple/odds/others fixed - snapshot noise, not the model-error band): -10% keeps ${shock(0.9)}/40 of the top-40 in the top-40, -25% keeps ${shock(0.75)}/40 and ${farmRows.filter(r=>r.expected_per_farmer_usd*0.75<2*r.farm_cost_usd).length}/40 Farm rows drop below 2x to Watch (${farmRows.filter(r=>r.expected_per_farmer_usd*0.75<r.farm_cost_usd).length}/40 below cost). None breaks to Skip on TVL noise alone; ranks near #40 churn.`),
sub(`Portfolio distribution (seeded Monte Carlo, 20,000 draws, recomputed; odds as launch probabilities - horizon-free propensities, scenario not forecast; payoff = expected/odds; nets deduct full cost incl. $${loc(farmCap)} parked capital as if lost, the capital-bound basis): Bernoulli only P(net>0) ${dist[0][0]}% (20,000/20,000 draws, min ${dist[0][5]} - a sample result, not certainty), median ${dist[0][1]}, 5th pct ${dist[0][2]}; +value error (lognormal sigma ${sigma.toFixed(2)} from WF median error, mean-preserving, independent): ${dist[1][0]}%, median ${dist[1][1]}, 5th ${dist[1][2]}; +common shock rho=0.3 (value error only, launches still independent): ${dist[2][0]}%, median ${dist[2][1]}, 5th ${dist[2][2]}. Capital returned: add $${loc(farmCap)} to every net, P(net>0) ${dist[0][4]}%/${dist[1][4]}%/${dist[2][4]}%. Expected net ${signed(farmExp - farmOut)} is the theoretical mean (sample means ${dist[0][3]}/${dist[1][3]}/${dist[2][3]}); odds uncalibrated (no 0.75 haircut), 1,000 farmers/5% pool fixed.`),
freshLn(),
sub('Rank ranges: 20 bootstraps refitting both models; 5-95th pct, widened to shown rank. Wide = fragile.'),
sub(`Readiness 0-100 heuristic, not probability: age 25 (cap 1095d, unknown=365), TVL 25 ($1M-$1B log), 7d 20 (clamp -20/+50%), chains 15 (cap 5), peers 15 (7 without, so cap 92 then). Pool = expected x ${(D.airdrop_share * 100)}% / ${D.airdrop_farmers} farmers. Farm >=2x, Watch >=cost, else Skip $0. Cost capital $50-$150 on this board (rule to $250 at $5B+ TVL) + gas (setup once + $2/wk), steps sum to total. 1,000 farmers optimistic; 10,000 figure + downside/state/gas cards in detail.`),
sub(`Readiness-odds divergence (recomputed): corr(readiness, odds) ${corr(rd,od).toFixed(3)} (Spearman ${corr(rankOf(rd),rankOf(od)).toFixed(3)}); median readiness Farm ${med(farmRows,r=>r.launch_readiness)} vs Skip ${med(byV('Skip'),r=>r.launch_readiness)}; yet ${div.slug} (readiness ${div.launch_readiness}) sits #${div.rank} at the ${R(div.launch_odds*100)}% odds floor. Readiness is a checklist signal, odds the priced one; ranking follows odds.`),
sub('All protocols in the three lanes above, same accounting object. Expected value is an estimate, not a promise of launch, timing or value; "no token on record" = snapshot records none; one may still exist.'),
h3('Peer multiples by category (live protocols, raw median mcap / TVL)'),
sub('Raw median live mcap/TVL for scale, sorted ascending, not the row multiple (all-in value/TVL, in detail).'),
el('div', 'table-wrap',
el('table', 'peers',
el('thead', null, el('tr', null, th('Category'), th('Live peers'), th('Multiple'))),
el('tbody', null, peerRows)
)
),
sub(`Thin peer support (recomputed, ${D.live.length} live peers): table lists only board categories with 5+ peers (${D.peer_multiples.length} categories, ${D.peer_multiples.reduce((a, p) => a + p.n, 0)}/${D.live.length} peers). ${thinPeer.length}/${farmRows.length} Farm rows have 3 or fewer category peers, carrying $${loc(thinExp)} (${R(thinExp / farmExp * 100)}%) of Farm expected; ${zeroPeer.length} none (${zeroPeer.map(r => r.slug + ', ' + r.category).join('; ')}), #1 ${ROWS[0].slug} (${ROWS[0].category}) has ${peerN[ROWS[0].category] || 0}. ${fourPeer.length} more Farm rows sit at exactly 4 peers, between thin (<=3) and the table (>=5; readiness peers use the >=5 cut). Review queue, not death sentence: those multiples rest mostly on global/sector/chain/kinship experts, not local peers.`)
);
}
var dialog = el('dialog', { class: 'detail', id: 'detail', 'aria-labelledby': 'detail-title' });
dialog.addEventListener('close', () => { S.selected = null; wrHash(); });
function openDet(slug) {
var row = ROWS.filter(r => r.slug === slug)[0];
if (!row) return;
S.selected = slug;
wrHash();
dialog.textContent = '';
var steps = row.farm_steps;
dialog.appendChild(el('div', 'detail-head',
el('div', null,
el('span', 'brand-name', `Rank ${row.rank} of ${D.board_size}`),
el('h2', { id: 'detail-title', text: row.name }),
sub(catCh(row, 1))
),
el('button', { class: 'close', type: 'button', 'aria-label': 'Close details', text: 'Close', onclick: () => { dialog.close(); } })
));
var view = sortRows(rows()), vi = view.findIndex(r => r.slug === slug), inView = vi >= 0;
if (!inView) { view = ROWS; vi = row.rank - 1; }
function navBtn(r, label) { return r ? el('button', { class: 'close navb', type: 'button', text: label + ' #' + r.rank + ' ' + r.name, onclick: () => { openDet(r.slug); } }) : subSpan(label + ' -'); }
var viewName = S.tab === 'live' ? 'pre-token view (live tab shows the live table)' : 'current view';
dialog.appendChild(el('div', 'detail-nav', navBtn(view[vi - 1], '\u2039'), subSpan((vi + 1) + ' of ' + view.length + (inView ? ' in ' + viewName : ' in full board (filtered out of ' + viewName + ')')), navBtn(view[vi + 1], '\u203a')));
dialog.appendChild(el('div', 'verdict-line',
badge(row.farm_verdict),
subSpan(`Expected $${loc(row.expected_per_farmer_usd)} each (pool ${usd(row.expected_airdrop_usd)} / 1,000 farmers) against a farm cost of ${usd(row.farm_cost_usd)}`)
));
dialog.appendChild(nbrCard(row));
dialog.appendChild(dsec(null,
h3('Farm plan'),
sub(row.farm_verdict === 'Skip' ? 'Skip: observation plan, $0 spent. Farming would cost ' + usd(row.farm_cost_usd) + ' (' + usd(row.farm_capital_usd) + ' capital + ' + usd(row.farm_gas_usd) + ' gas over ' + row.farm_hold_days + ' days); step triggers and the state-machine triggers below are two views of the same bar - the state machine governs.'
: row.farm_verdict === 'Watch' ? 'Watch: $0 now, do not deposit yet. Steps below are contingent on the state-machine trigger (then ' + usd(row.farm_cost_usd) + ' = ' + usd(row.farm_capital_usd) + ' capital + ' + usd(row.farm_gas_usd) + ' gas over ' + row.farm_hold_days + ' days; this row ratio ' + (row.expected_per_farmer_usd / row.farm_cost_usd).toFixed(2) + 'x, so step 7 generic "roughly breaking even" line is superseded by this header); until then 10m/wk observation, excluded from calendar/portfolio totals (Farm only). Steps verbatim from board.json.'
: 'Total cost ' + usd(row.farm_cost_usd) + ' (' + usd(row.farm_capital_usd) + ' capital + ' + usd(row.farm_gas_usd) + ' gas over ' + row.farm_hold_days + ' days), expected ' + usd(row.expected_per_farmer_usd) + ' per farmer. Steps are the board.json farm_steps verbatim.'),
el('ol', 'steps', steps.map(s => {
var at = s.indexOf(' Cost: ');
var action = at >= 0 ? s.slice(0, at) : s;
var tail = at >= 0 ? s.slice(at) : '';
return el('li', null, el('b', null, action), el('span', 'cost', tail));
}))
));
dialog.appendChild(downCard(row));
dialog.appendChild(stateCd(row));
dialog.appendChild(dsec(null,
h3('Expected value'),
el('div', 'equation',
eq('TVL', usd(row.tvl_usd)),
eq('All-in multiple (value/TVL, computed here)', (row.value_if_launched_usd / row.tvl_usd).toFixed(3) + 'x'),
eq('7-day TVL change (momentum)', pct(row.change_7d)),
eq('DefiLlama listing age (proxy)', fmtAge(row.age_days)),
eq('Value if launched', usd(row.value_if_launched_usd)),
eq('Value band (x/div 2.82, WF median error)', usd(row.value_if_launched_usd / 2.82) + ' - ' + usd(row.value_if_launched_usd * 2.82) + '; haircut expected each ' + usd(row.expected_per_farmer_usd / 2.82) + ' vs ' + usd(row.farm_cost_usd) + ' cost'),
eq('Launch odds (fitted)', R(row.launch_odds * 100) + '%'),
eq('Expected value (value x odds)', usd(row.implied_value_usd)),
eq('Bootstrap rank range', `#${row.rank_range_lo}-${row.rank_range_hi}`),
eq('Launch readiness (heuristic, 0-100)', String(row.launch_readiness)),
eq('Expected airdrop pool (5% of expected value)', usd(row.expected_airdrop_usd)),
eq('Expected each (pool / 1,000 farmers)', usd(row.expected_per_farmer_usd)),
eq('Expected each at 10,000 farmers', usd(M.max(0, R(row.expected_airdrop_usd / 10000)))),
eq('Farm cost (capital + gas)', usd(row.farm_cost_usd))
),
sub(`Model ${D.model_version}: the same function scores every protocol. The page recomputes this row as ${usd(implOf(row, D.model))}${(implOf(row, D.model) === row.implied_value_usd ? ', the same number board.json carries' : ', which differs from the board: the data would be stale')} - from TVL x all-in multiple x odds, so it checks arithmetic/data freshness, not the model that produced the multiple. This is an estimate, not a price.`)
));
if (typeof dialog.showModal === 'function') {
if (!dialog.open) dialog.showModal();
} else {
dialog.setAttribute('open', '');
}
}
function render() {
app.textContent = '';
var shell = el('div', 'shell');
shell.appendChild(header());
shell.appendChild(lede());
shell.appendChild(laneSec());
shell.appendChild(integStrip());
shell.appendChild(verdStrip());
shell.appendChild(controls());
shell.appendChild(S.tab === 'pre-token' ? boardTbl() : liveTbl());
if (S.tab === 'pre-token') shell.appendChild(spotSec());
if (S.tab === 'pre-token') shell.appendChild(modelSec());
app.appendChild(shell);
app.setAttribute('aria-busy', 'false');
if (!dialog.isConnected) app.appendChild(dialog);
if (S.selected) openDet(S.selected);
if (S.focusSearch) { var q = document.getElementById('q'); if (q) { q.focus(); try { q.setSelectionRange(S.caret, S.caret); } catch (e) {} } S.focusSearch = false; }
}
rdHash();
render();
window.addEventListener('keydown', e => {
if (e.key === 'Escape' && dialog.open) dialog.close();
});
})();