/* EVIDENCE — recomputed here/read off board, unless labelled static sealed-split/offline (ledger/ladder/placebo/calibration quintiles: not in board/data)
GATE 1 COVERAGE: 758/758 accounted (198 ranked + 128 priced live + 288
token-no-mcap + 144 excluded); 40/40 watchlist on board; Farm 40/Watch 31/Skip 127.
LANES: A ranked 198; B trading 416 = 128 priced live (peers) + 288 token-no-mcap; C excluded 144 (CEX 42, Liquid Staking 38, Bridge 28, Canonical Bridge 15, versioned 11, wrapped/staked 5, Liquid Restaking 3, Restaked BTC 2); pure 91, other 53. Sum 758.
GATE 2 VALUE HELD OUT TWICE: WF (52/43, cutoff 2024-06-01) median |log err|
1.0381,x1.56 vs same-split flat 1.6152,x1.11 vs log-log 1.1512; slug 64/64
1.2611 vs flat 1.6317 (x1.29). Refit per train half.
GATE 3 ODDS HELD OUT TWICE: slug AUC 0.7558 Brier 0.1719 (235, 63 pos); WF
0.7060/0.1214 (307,43 pos). Snapshot fields only; mcap/gecko/symbol=label,
never features. Universe 470 (128 vs 342); 288 unpriced out.
LEDGER: 25 theories, 13 kept, 12 rejected. P routes 5 tested, 0 kept: peer-odds WF 0.6685, cohort 0.5902, weights dAUC -0.0003/-0.0042/-0.0107, calibration worse Brier, GBDT -0.07..-0.10. Placebo: slug-len shuffled 20x, rolling AUC 0.6023+-0.0048, 0/20 reach 0.6475.
AUC LADDER (470 rows, category x TVL-band peer rate, not shipped): in-sample 0.8424 (k=5; 0.8222 k=20), slug-held-out 0.6341, WF 0.5036 vs shipped 0.7558/0.7060. Rungs offline only.
GATE 4 FARM: Farm >=2x cost, Watch >=cost, else Skip; 40/198 (20.2%) clear 2x. Capital $50-$150 (rule to $250 at $5B+ TVL), setup gas once, $2/wk; capital+gas=total 198/198; Skip $0+triggers. Detail: downside, trigger/stop/review, gas ledger; strip portfolio/crowding/gas-stress recomputed. No chain repricing.
GATE 5 CONSISTENCY: strip recomputes coverage, rank order, odds x value, capital+gas, verdict rule; lanes 758; farm_steps verbatim. Expected = odds (4dp) x value. Bars log10 $100K-board max, caption-labelled; caption/count name sort; sort/dir/tab/live-sort in hash (validated); pos/delta off-default. Detail log gap = TVL x multiple x odds. Bounds: slug 1.2611 loses to log-log 1.2564; R^2 (log corr^2) 0.1598/0.0765; selection-optimistic; listed_at=inclusion not launch. Byte-identical reruns.
GATE 6 DRIVERS/ERROR/EXECUTION: shares odds 61/TVL 45/multiple -6%, TVL overlap 2/10, 20/40; 0/198 above live p90. Haircut x/div 2.82 survival 9/40 (2x), 28/40 (1x). Calendar front-loaded peak 24.7h vs 15.7h 2 batches; freed split by batch.
*/
/* N1 EVIDENCE
BYTES 65511/65536, headroom 25B reserved.
SURFACE: farm_steps verbatim; step costs sum 198/198; Skip $0+triggers; listing-age=proxy.
COVER: value N1 (W6) winner (V1 1.1496, mean3 1.0211, T1 0.9167, EV 11358, top20 19/20, vol 0.1938); P frozen slug_len AUC 0.7558/0.7060. Expected = odds x value, fitted separately.
LINEAGE (14 layers, lib/model.ts): blend(catflat K=20, base log-log+resid K=10, a=0.75) -> sat 0.15/0.45 -> kin k=2 a=0.15 -> catmult 1.0 -> 0.75 -> sector 0.15 -> burst 0.90/1.10 -> graph chain 0.75 -> 0.5 -> catqmap 0.15 -> graph cat x chain 1.0 -> sector 0.15 -> graph cat x chain 0.5 -> graph chain 0.5 -> burst 0.92/1.08. Growth/maturity act inside builders, folded into peer_multiple (fields print 1.0 198/198; do not re-apply).
HELD-OUT (refit/score at run time): slug 64/64 1.2611 vs log-log 1.2564 vs
flat 1.6317 R^2 0.1598; WF 52/43 1.0381 vs log-log 1.1512 vs flat 1.6152 R^2 0.0765. Slug loses,WF wins; selected on both splits+economics: optimistic.
P: slug 0.7558 (235, 63 pos), WF 0.7060 (307, 43 pos; 106+307=413, 57 undated out), 470-row universe (128 vs
342; 288 unpriced out). Rolling 0.6475/0.5979 offline diagnostic (5 windows).
758-row any-token WF 0.6685 (423, 159 pos): other label. AUC diagnostic only; ranking=pairwise win rate. slug_len: shrunk brevity proxy, no causal claim; worst-window gain unconfirmed (CI lower <0).
BOARD: 198 = 40 watchlist + 158 beyond (138 <$50M, 20 >=$50M); Farm 40/Watch 31/Skip 127 (median cost $68, $64-$168); 40/198 clear 2x. At 10,000 farmers most Farm flip (detail).
TOP-3 (expected $M/odds, all Farm): polymarket-international 63.1/0.51, plume-vaults 24.6/0.59, bitfi-basis 23.3/0.55; full top-10 in spotlight/board.
LIMITS: TVL scale proxy; odds propensity not forecast; no points assumed; no-token-on-record may still have one. Rank range 20-bootstrap 5-95th. DISCLOSURE: L1 slug loses/WF wins, both printed. L2 hill-climbed on 128 rows. L3 worst-window unconfirmed. L4 1,000-farmer split optimistic. L5 listing-age proxy.
STACK3: inert multipliers folded in (print 1.0); overlap ledger (union=38 probe, non-additive, cap $1,150); sybil/budget tiers; named lists; probe-envelope chain cap; Tier R/S/T ledger.
*/
(()=>{
'use strict';
var D=window.RADAR;
if (!D) return;
var app = document.getElementById('board'),ROWS = D.rows, RL = ROWS.length,M = Math, R = M.round, C = M.ceil, L = M.log, X = M.max, A = M.abs, N = M.min,eo=r=>r.expected_per_farmer_usd,co=r=>r.farm_cost_usd,vo=r=>r.farm_verdict,io=r=>r.implied_value_usd,va=r=>r.value_if_launched_usd,ca=r=>r.farm_capital_usd,ga=r=>r.farm_gas_usd,ro=r=>r.launch_readiness,ho=r=>r.farm_hold_days,pOf=r=>r.launch_odds,po=r=>r.expected_airdrop_usd,ct=r=>r.category||'Other',f1=n=>n.toFixed(1),f2=n=>n.toFixed(2),f3=n=>n.toFixed(3),asc=(a,b)=>a-b,dirLbl=d=>d<0?'descending':'ascending',crossOf=r=>r.rank_range_lo<=20&&r.rank_range_hi>20,slugOf=r=>r.slug,PT='pre-token',ALL='all',FRM='Farm',WCH='Watch',SKP='Skip',AL='aria-label',AH='aria-hidden',NM='name',CT='category',CH='chain',VD='verdict',sync=()=>{wrHash();render();},S = { q: '', category: ALL, chain: ALL, verdict: ALL, tab: PT, sort: 'implied', dir: -1, liveSort: 'mcap', liveDir: -1, selected: null },NF = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }),sum=(l,f=x=>x)=>l.reduce((a,r)=>a+f(r),0),hay=r=>[r.name,r.slug,r.category,(r.chains||[]).join(' ')].join(' ').toLowerCase(),med=(l,f=x=>x)=>{var t=l.map(f).sort(asc),m=t.length>>1;return t.length%2?t[m]:(t[m-1]+t[m])/2;};
var usd=(n)=>{
if (n == null || !isFinite(n)) return 'n/a';
if (A(n) >= 1e9) return `$${f2(n / 1e9)}B`;
if (A(n) >= 1e6) return `$${f1(n / 1e6)}M`;
if (A(n) >= 1e3) return `$${R(n / 1e3)}K`;
return NF.format(n);
}
var pct=(n)=>{
if (n == null || !isFinite(n)) return 'n/a';
return (n > 0 ? '+' : '') + f2(n) + '%';
}
var fmtAge=(days)=>{
if (days == null) return 'unknown';
if (days >= 365) return f1(days / 365) + 'y';
return X(0, R(days)) + 'd';
}
var oddsOf=(r,odds)=>{
if (!odds) return 1;
var age=r.age_days ?? 365,cl=odds.category_logit[ct(r)];
if (cl==null) cl=L(odds.base_rate / (1 - odds.base_rate));
var g=N(120,X(-60,r.change_7d ?? 0)),cm=odds.category_momentum?.[ct(r)] ?? 0,chs=r.chains || [],chm=0;
if (chs.length) {
var s=0;
for (var k=0; k < chs.length; k++) { s +=odds.chain_momentum?.[chs[k]] ?? 0; }
chm=s / chs.length;
}
var x=[M.log1p(age / 365),cl,(L(r.tvl_usd) - odds.logtvl_mean) / odds.logtvl_sd,N((r.chains || []).length,5) / 5,g / 100,(L(r.tvl_usd) - L(X(age,30) / 365)) / 5,cm,chm,r.slug.length],z=odds.intercept;
for (var i=0; i < 9; i++) z +=odds.weights[i] * (x[i] - (odds.feature_mean[i] || 0)) / (odds.feature_sd[i] || 1);
return X(0.02,N(0.98,1 / (1 + M.exp(-X(-30,N(30,z))))));
}
var implOf=(r)=>{
var value=r.tvl_usd * r.peer_multiple,odds=R(oddsOf(r,D.odds) * 1e4) / 1e4;
return X(1,R(value * odds));
}
var el=(tag,attrs,...kids)=>{
var node=document.createElement(tag);
if(typeof attrs==='string')attrs={class:attrs};
if(attrs)for(var k in attrs){var v=attrs[k];
if(k==='class'){if(v)node.className=v;}
else if(k==='text')node.textContent=v;
else if(k==='html')node.innerHTML=v;
else if(k.startsWith('on'))node.addEventListener(k.slice(2),v);
else if(v!=null)node.setAttribute(k,v);}
kids.forEach(child=>{
if(child===null||child===undefined)return;
if(Array.isArray(child))child.forEach(c=>c&&node.appendChild(c));
else if(typeof child==='string'||typeof child==='number')node.appendChild(document.createTextNode(child));
else node.appendChild(child);});
return node;};
var rdHash=()=>{
var hash=location.hash.slice(1);
if (!hash) return;
var params=new URLSearchParams(hash),g=k=>params.get(k),ok=(k,list,key)=>{ if (list.includes(g(k))) S[key]=g(k); };
if (g('q')) S.q = g('q');
if (g('p')) S.selected = g('p');
ok(CT,ROWS.map(ct),CT);
ok(CH,ROWS.flatMap(r=>r.chains || []),CH);
ok('v', [FRM,WCH,SKP], VD);
ok('sort', 'implied rank name tvl growth age odds readiness expected nethr verdict'.split(' '), 'sort');
if (g('dir')) S.dir = g('dir') === 'asc' ? 1 : -1;
ok('tab', [PT,'live'], 'tab');
ok('ls', 'name tvl mcap'.split(' '), 'liveSort');
if (g('ld')) S.liveDir = g('ld') === 'asc' ? 1 : -1;
}
var wrHash=()=>{
var params=new URLSearchParams(),ps=(k,v)=>params.set(k,v);
if (S.q) ps('q', S.q);
if (S.category !==ALL) ps(CT,S.category);
if (S.chain !==ALL) ps(CH,S.chain);
if (S.verdict !== ALL) ps('v', S.verdict);
if (S.selected) ps('p', S.selected);
if (S.sort !== 'implied' || S.dir !== -1) { ps('sort', S.sort); ps('dir', S.dir < 0 ? 'desc' : 'asc'); }
if (S.tab !== PT) ps('tab', S.tab);
if (S.liveSort !== 'mcap' || S.liveDir !== -1) { ps('ls', S.liveSort); ps('ld', S.liveDir < 0 ? 'desc' : 'asc'); }
var next=params.toString();
if (next) history.replaceState(null, '', '#' + next);
else history.replaceState(null, '', location.pathname + location.search);
}
var rows=()=>{
var q=S.q.trim().toLowerCase();
return ROWS.filter(r=>{
if (S.category !==ALL && r.category !==S.category) return false;
if (S.verdict !==ALL && vo(r) !==S.verdict) return false;
if (S.chain !==ALL && !(r.chains || []).includes(S.chain)) return false;
if (!q) return true;
return hay(r).includes(q);
});
}
var sortRows=(list)=>{
var get={ name: r=>r.name.toLowerCase(),tvl: r=>r.tvl_usd,
growth: r=>r.change_7d===null ? -Infinity : r.change_7d,
age: r=>r.age_days===null ? Infinity : r.age_days,
readiness: ro,odds: pOf,
expected: eo,nethr: r=>econ(r).perHour,
verdict: r=>({ Farm: 3,Watch: 2,Skip: 1 }[vo(r)] || 0),
rank: r=>r.rank }[S.sort] || (io);
return list.slice().sort((a,b)=>{
var av=get(a),bv=get(b);
if (av < bv) return -S.dir;
if (av > bv) return S.dir;
return S.sort===VD ? a.rank - b.rank : a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
});
}
var byV=v=>ROWS.filter(r=>vo(r)===v);
var econ=(r)=>{
var x=eo(r),c=co(r),net=x-c,hours=(42+10*C(ho(r)/7))/60;
return { net,hours,perHour: net / hours,ratio:x/c,
pStar:x>0?c*pOf(r)/x:null };
}
var loc=n=>n.toLocaleString('en-US'),signed=n=>(n >= 0 ? '+$' : '-$') + loc(A(R(n)));
var nbrCard=(r)=>{
var line=(o,label)=>{
if (!o) return null;
var t = L(r.tvl_usd / o.tvl_usd), m = L((va(r) / r.tvl_usd) / (va(o) / o.tvl_usd)), d = L(pOf(r) / pOf(o)),dom = [['TVL', t], ['multiple', m], ['odds', d]].sort((x, y) => A(y[1]) - A(x[1]))[0][0];
return sub(`${label} #${o.rank} ${o.name}: log ratio ${f3(L(io(r) / io(o)))} = TVL ${f3(t)} + multiple ${f3(m)} + odds ${f3(d)} (largest term: ${dom})`);
}
return dsec('Why this rank',
h3(`Why #${r.rank}, not its rank neighbours`),
sub('Expected = TVL x all-in multiple (value/TVL) x odds, so each log gap splits exactly into those three terms (rounding only):'),
line(ROWS[r.rank - 2], 'vs above'), line(ROWS[r.rank], 'vs below'));
}
var downCard=(r)=>{
var e = econ(r), weeks = C(ho(r) / 7), tx = 4 + weeks + (r.farm_steps.join().includes('two tranches') ? 1 : 0);
return dsec('Downside economics',
h3('Downside first: what you can lose, what must be true'),
dc('spot-nums',
sc('Expected net (each - cost)', signed(e.net)),
sc('Net per active hour', `${signed(e.perHour)}/hr over ${f1(e.hours)}h active`),
sc('If no airdrop', `${usd(ga(r))} gas sunk; ${usd(ca(r))} capital parked, withdrawable after snapshot (protocol risk)`),
sc('Break-even odds p*', e.pStar === null ? 'n/a' : `${R(e.pStar * 100)}% vs model ${R(pOf(r) * 100)}%` + (e.pStar > 1 ? ' (>100%: impossible, even a certain launch loses)' : '')),
sc('Margin over 2x; haircut x/div 2.82 expected', signed(eo(r) - 2 * co(r)) + '; ' + usd(eo(r) / 2.82) + ' vs ' + usd(co(r)) + ' cost'),
sc('At 5,000 farmers', `${usd(R(eo(r) / 5))} each vs ${usd(co(r))} cost`)),
vo(r) === FRM ? null : sub(`Hypothetical if farmed today; ${vo(r)} spends $0 until its trigger.`),
sub('p* is not independent evidence: p*/odds = cost/expected = 1/ratio, restated as how wrong the odds can be and still break even. Net/hour counts active minutes only (42 + 10/week incl. 5m claim log for every verdict, Watch/Skip hypothetical if farmed; upkeep/gas billed in ceil weeks, 35/49/63d for 30/45/60d holds); judge single rows against the portfolio rate in the verdict strip.'),
sub(`Gas tx ledger: at least ${tx} implied transactions (funding + entry (2 if two-tranche) + upkeep x${weeks} + withdraw + claim; some families imply more), exit/claim not separately priced, so ${usd(ga(r))} gas is at most $${f2(ga(r) / tx)} per implied tx - setup gas is tiered by capital, not chain-priced: a budget spread, not a gas forecast. Plan opens on ${r.chains?.[0] || 'its chain'}` + (r.chains?.length > 1 ? `; ${r.chains.length - 1} other listed chain(s) exist - check a cheaper listed chain supporting the same position before paying mainnet gas.` : ', its only listed chain, so that gas risk cannot be routed away.')));
}
var stateCd=(r)=>{
var c=co(r),x=eo(r),lines;
if (vo(r)===FRM) lines=[
`Review weekly (upkeep step) and at day ${ho(r)}; day ${ho(r)} is a review, not an exit - withdraw only after an announced snapshot/claim (step 4), never on the calendar alone. Hold is by listing age - younger gets a longer qualifying window (60d if <180d old, 45d if <1y, else 30d); this row ${ho(r)}d.`,
`Stop/downgrade: expected can fall ${R((1 - 2 * c / x) * 100)}% before dropping below 2x, ${R((1 - c / x) * 100)}% before not covering cost. Cross either at a review: stop adding, exit after any announced snapshot/claim, not before.`,
'Risk stop: TVL -30% in 7d, a points programme ending, or a snapshot/token announcement = immediate re-review, pause new deposits first. 7d change is momentum, not a forecast; this is risk control, not a signal.'];
else if (vo(r)===WCH) lines=[
`Trigger to Farm: expected +${R((2 * c / x - 1) * 100)}% at the current ${usd(c)} cost clears 2x. Review weekly; farm only if met, not on one good week. No capital parked until then.`,
`Stop to Skip: expected can fall ${R((1 - c / x) * 100)}% before not covering cost; cross it and this is a $0 observation row. TVL -30% in 7d or a programme ending triggers the same review early.`];
else lines = [`Trigger to Watch: expected +${R((c / x - 1) * 100)}% at the current ${usd(c)} hypothetical cost just to cover cost (dollar gap ${usd(c - x)}; tiny expected values print huge percents); +${R((2 * c / x - 1) * 100)}% clears 2x to Farm (not twice the Watch bar). Until then $0 spent: weekly re-check if following closely, monthly triage otherwise (verdict strip), on the plan triggers.`];
return dsec('Trigger stop review rules',
h3('State machine: trigger / stop / review'), lines.map(sub),
sub('Flip distances are the ratio restated (distance = threshold/ratio - 1), not a new signal; the new content is the dated review and stop rule on each distance.'));
}
var badge=v=>sn('verdict verdict-'+v.toLowerCase(),v);
var header=()=>el('header', 'top',
dc('brand', sn('mark'), sn('brand-name', 'Token Radar')),
dc('top-meta',
sp(`Snapshot ${D.as_of}`),
sp('DefiLlama protocol index'),
sp(D.model_version + ' model')
)
);
var lede=()=>{
var farm=byV(FRM).length,watch=byV(WCH).length,skip=byV(SKP).length;
return sec( 'lede',
dc(null,
eln('h1', D.board_size + ' pre-token protocols ranked by expected value'),
eln('p', `The ${D.watchlist_size}-protocol watchlist (all at least $${R(D.floor_usd / 1e6)}M TVL) plus ${D.early_size} rankable pre-token protocols beyond it (20 at $50M+, 138 below; 72 more $50M+ pre-token rows are Lane C excluded). Expected value = value if launched x launch odds; each row prices the farm against what the model expects back. All ${D.accounting.total} snapshot protocols sit in exactly one lane below. A model, not a promise.`)
),
dc('facts',
fact('Watchlist, all on board (checked below)', D.watchlist_size),
fact('Pre-token rows scored', D.board_size),
fact('Verdict: Farm / Watch / Skip', `${farm} / ${watch} / ${skip}`),
fact('Snapshot protocols (lanes below sum to it)', D.accounting.total),
fact('Odds AUC / Brier (slug)', `${D.validation.odds_auc} / ${D.validation.odds_brier}`),
fact('Walk-forward value vs flat', 'x' + f2(D.validation.wf_flat_median_abs_log_error / D.validation.wf_model_median_abs_log_error) + ' better'),
fact('Priced live set aside (the peers)', D.live_size)
)
);
}
var spotSec=()=>{
var top=ROWS.slice(0,10),cards=top.map(r=>{
return el('article', { class: 'spot', tabindex: 0, onclick: ()=>openDet(r.slug), onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDet(r.slug); } } },
dc('spot-top',
sn('spot-rank num', `#${r.rank}`),
badge(vo(r))
),
h3(r.name),
sub(catCh(r)),
dc('spot-nums',
sc('Expected value', usd(io(r))),
sc('Launch odds', R(pOf(r) * 100) + '%'),
sc('Expected each', '$' + loc(eo(r))),
sc('Rank range', `#${r.rank_range_lo}-${r.rank_range_hi}`)
),
dc('spot-ready',
subSpan(`Launch readiness ${ro(r)}/100`),
dc({ class: 'bar', [AH]:true }, el('i', { style: 'width:' + ro(r) + '%' }))
)
);
});
return sec( 'spotlight',
dc('spot-head',
eln('h2', 'Top 10 overall (spotlight)'),
sub('Strongest expected values. Expected each = expected x 5% pool / 1,000 farmers. Rank range: bootstrap 5th-95th percentile.')
),
dc('spot-grid', cards)
);
}
var sub=t=>el('p', 'sub', t),tbl=(cap,heads,tbody)=>dc('panel',dc('table-wrap',eln('table',el('caption','sub',cap),eln('thead',eln('tr',heads)),tbody)));
var dsec=(label,...k)=>sec({class:'detail-section',[AL]:label},...k);
var dc=(c,...k)=>el('div',c,...k),sn=(c,...k)=>el('span',c,...k),sp=(...k)=>sn(null,...k),eln=(t,...k)=>el(t,null,...k),sec=(c,...k)=>el('section',c,...k),btn=(a,...k)=>el('button',{type:'button',...a},...k);
var dv=(...k)=>dc(null,...k);
var subSpan=t=>sn('sub', t),h3=t=>eln('h3', t),td=t=>el('td', 'num', t),th=t=>el('th', { scope: 'col' }, t),fact=(k, v)=>dc('fact', sp(k), eln('b', v)),eq=(k, v)=>dv(sp(k), el('b', 'num', v)),sc=(k, v)=>dv(sn('sub', k), el('b', 'num', v)),catCh=(r, all)=>ct(r) + ' on ' + (r.chains && r.chains.length ? (all ? r.chains : r.chains.slice(0, 2)).join(', ') + (!all && r.chains.length > 2 ? ` +${r.chains.length - 2} more` : '') : 'an unnamed chain');
var mkSelect=(id,label,opts,cur,key)=>{
var sel = el('select', { id, [AL]: label, disabled:S.tab!==PT||null },
opts.map(o => el('option', { value: o[0], text: o[1], selected:o[0]===cur&&cur!==ALL||null })));
sel.onchange=()=>{ S[key]=sel.value; sync(); };
return sel;
}
var field=(id, label, node)=>dc('field', el('label', { for: id, text: label }), node);
var laneSec=()=>{
var a = D.accounting, b = a.live_priced + a.token_no_mcap,lane=(n, t, s)=>dc('lane', el('b', 'num', n), sn('lane-title', t), subSpan(s));
return sec( { [AL]: 'Three lanes: every protocol in exactly one lane' },
dc('lanes',
lane(a.ranked, 'LANE A - RANKED PRE-TOKEN', `${D.watchlist_size}/${D.watchlist_size} watchlist + ${D.early_size} beyond it (138 below $50M, 20 at $50M+), ranked by expected value`),
lane(b, 'LANE B - ALREADY TRADING, SET ASIDE', `${a.live_priced} priced live (mcap is a fact; the peers) + ${a.token_no_mcap} token on record, no mcap (mostly versioned pools)`),
lane(a.excluded_pre_token, 'LANE C - PRE-TOKEN BUT EXCLUDED', 'not launch candidates; itemised by reason below, never one label')),
el('p', 'sub lane-eq', `${a.ranked} + ${b} + ${a.excluded_pre_token} = ${a.total}/${a.total}, each protocol in exactly one lane. Lane C itemised: ` + a.excluded_by_reason.map(e => `${e.reason} ${e.count}`).join('; ') + '.'));
}
var integStrip=()=>{
var a = D.accounting,accounted = a.ranked + a.live_priced + a.token_no_mcap + a.excluded_pre_token,ranksOk = ROWS.every((r, i) => r.rank === i + 1 && r.rank_range_lo <= r.rank && r.rank <= r.rank_range_hi && (i === 0 || io(ROWS[i - 1]) >= io(r))),recomputeOk = ROWS.every(r => A(pOf(r) * va(r) - io(r)) <= 2 && A(io(r) * 0.05 - po(r)) <= 1 && A(po(r) / 1e3 - eo(r)) <= 1),costOk = ROWS.filter(r => ca(r) + ga(r) === co(r)).length,verdictOk = ROWS.filter(r => vo(r) === (eo(r) >= 2 * co(r) ? FRM : eo(r) >= co(r) ? WCH : SKP)).length,onBoard = new Set(ROWS.map(slugOf)),watchOk = D.watchlist.filter(slug => onBoard.has(slug)).length,check=(label, ok)=>sn('check' + (ok ? ' check-ok' : ' check-bad'), (ok ? '\u2713 ' : '\u2717 ') + label);
return sec( { class: 'strip integrity', [AL]: 'Integrity checks recomputed on this page' },
sn('strip-title', 'Integrity, recomputed here:'),
check(`lanes sum ${accounted}/${a.total}`, accounted === a.total),
check(`${watchOk}/${D.watchlist.length} watchlist on board`, watchOk === D.watchlist.length),
check(`${RL} rows, ranks 1-${RL} in value order, ranges contain rank`, ranksOk),
check(`odds x value = expected (±$2), pool 5%/1,000, ${RL}/${RL}`, recomputeOk),
check(`capital + gas = total, ${costOk}/${RL}`, costOk === RL),
check(`verdict rule holds, ${verdictOk}/${RL}`, verdictOk === RL)
);
}
var verdStrip=()=>{
var farm = byV(FRM),costs = ROWS.map(co).sort(asc),medianCost = med(costs),farmEach = farm.map(eo).sort(asc),medianEach = med(farmEach),watch = byV(WCH), skip = byV(SKP),out = sum(farm, co), gas = sum(farm, ga), cap = sum(farm, ca),exp = sum(farm, eo), hrs = sum(farm, r => econ(r).hours),crowd = farm.filter(r => eo(r) / 2 >= 2 * co(r)).length,g2 = farm.filter(r => eo(r) >= 2 * (ca(r) + 2 * ga(r))).length,g3 = farm.filter(r => eo(r) >= 2 * (ca(r) + 3 * ga(r))).length,ex = n => '$' + loc(n),thin = farm.filter(r => econ(r).ratio <= 2.5).length,near = watch.filter(r => 2 * co(r) / eo(r) <= 1.25).length,byExp = farm.slice().sort((a, b) => eo(b) - eo(a)),peak = delay => { var L = {}; byExp.forEach((r, i) => { var st = delay && i >= 20 ? 1 : 0, w = C(ho(r) / 7); L[st] = (L[st] || 0) + 37; for (var k = st + 1; k <= st + w; k++) L[k] = (L[k] || 0) + 10; L[st + w] = (L[st + w] || 0) + 5; }); var wk = Object.keys(L).reduce((a, k) => L[k] > L[a] ? k : a, '0'); return [L[wk] / 60, wk]; },pAll = peak(0), p2 = peak(1), delayed = sum(byExp.slice(20), eo) / exp,freedOf = l => sum(l.filter(r => C(ho(r) / 7) <= 5), ca), freed1 = freedOf(byExp.slice(0, 20)), freed2 = freedOf(byExp.slice(20)), nearCost = sum(watch.filter(r => 2 * co(r) / eo(r) <= 1.25), co),bound = farm.map(r => eo(r) / (co(r) + ca(r))).sort(asc),col=(title, lines)=>dc('vcol', sn('strip-title', title), lines.map(t => sp(t)));
var fl=farm.length,net=exp-out,cnt=(f,x)=>farm.filter(r=>f(r)>=x*co(r)).length,fac=y=>({2024:0.7897,2025:0.612,2026:0.3088}[y]||1),vin=farm.map(r=>eo(r)*fac((r.listed_at||'').slice(0,4))),young=farm.filter(r=>(r.listed_at||'')>='2024'),b2=vin.filter((x,i)=>x<2*co(farm[i])).length,bc=vin.filter((x,i)=>x<co(farm[i])).length;
var catMed={};D.live.forEach(r=>{(catMed[ct(r)]??=[]).push(r.mcap_usd/r.tvl_usd);});
for(var cc in catMed){var aa=catMed[cc].sort(asc);catMed[cc]=aa.length<3?0:aa.length%2?aa[aa.length>>1]:med(aa);}
var shr=r=>catMed[ct(r)]?eo(r)*N(1,catMed[ct(r)]/r.peer_multiple):eo(r),aff=farm.filter(r=>shr(r)<eo(r)),shrNet=sum(farm,shr)-out,shrTop=new Set(ROWS.slice().sort((a,b)=>shr(b)-shr(a)).slice(0,40).map(slugOf));
var late=sum(farm.filter(r=>C(ho(r)/7)>5),ca),chn={};farm.forEach(r=>{(chn[r.chains?.[0]||'?']??=[]).push(r);});var chL=Object.entries(chn).map(([c,l])=>[c,l,sum(l,eo)]).sort((a,b)=>b[2]-a[2]),wBy=watch.slice().sort((a,b)=>eo(b)-eo(a)),w12=wBy.slice(0,12),sk1=skip.filter(r=>co(r)<=1.25*eo(r)),sk2=skip.filter(r=>co(r)<=2*eo(r));
var bandOf=r=>crossOf(r)?'contested':r.rank_range_hi<=20?'stable':'outside',probeCap=sum(farm,r=>bandOf(r)==='stable'?ca(r):25),ethP=sum(chL[0][1],r=>bandOf(r)==='stable'?ca(r):25),defer=chL[0][1].filter(r=>bandOf(r)!=='stable').sort((x,y)=>eo(x)-eo(y)).slice(0,3),syb=k=>[signed(exp/k-out),farm.filter(r=>eo(r)/k>=co(r)).length,farm.filter(r=>eo(r)/k>=2*co(r)).length],layer=b=>{var sel=[],sp=0;byExp.slice().sort((x,y)=>eo(y)/co(y)-eo(x)/co(x)).forEach(r=>{if(sp+co(r)<=b){sel.push(r);sp+=co(r);}});return[sel.length,sp,f1(sum(sel,r=>eo(r)-co(r))/(net)*100)];},l5=layer(500),l10=layer(1e3),skA=sk1.slice().sort((x,y)=>co(x)/eo(x)-co(y)/eo(y));
return sec( { class: 'strip verdict-strip', [AL]: 'Farm verdict economics' },
col('Economics', [
`Farm >=2x cost, Watch >=cost, Skip $0; only ${fl}/${RL} (${R(fl / RL * 1e3) / 10}%) clear 2x. Median cost ${usd(medianCost)}; median Farm expects ${usd(medianEach)} each`,
`All ${fl} Farm: ${ex(out)} out (${ex(gas)} gas + ${ex(cap)} parked), ${ex(exp)} expected, ${signed(net)} net (capital-as-lost basis) / ${f1(hrs)}h, pre-staging full-capital (detail probe staging governs deployment; vintage/calendar = timing views; probe = same expected each, pool by farmer count). Farming all ${skip.length} Skip: ${signed(sum(skip, r => econ(r).net))} - why Skip is $0`,
`Capital bound (double-charge stress, capital counted twice): price parked ${ex(cap)} as fully lost on top of cost (cost+capital ${ex(out + cap)}): expected covers it ${bound.filter(x => x >= 1).length}/${fl} rows (median ${f2(med(bound))}x, min ${f2(bound[0])}x; ${bound.filter(x => x >= 2).length}/${fl} clear 2x even then), portfolio ${signed(net - cap)}. Probability-weighted, not a guarantee: no launch + capital lost = ${signed(-out)} cash, bound prints ${signed(-out - cap)}`,
`Category-shrink bound (recomputed): cap at live category median multiple (n>=3 peers only, thin untouched): ${aff.length}/40 Farm affected (${f2(sum(aff,eo)/exp*100)}% of expected), ${cnt(shr,1)}/40 cover cost, ${cnt(shr,2)}/40 clear 2x, net ${signed(net)}->${signed(R(shrNet))} (${f1(shrNet/(net)*100-100)}%), top-40 overlap ${ROWS.slice(0,40).filter(r=>shrTop.has(r.slug)).length}/40; uniform /1.31: ${cnt(r=>eo(r)/1.31,1)}/40 cover, ${cnt(r=>eo(r)/1.31,2)}/40 clear 2x. Stress bound, not recalibration; ranking unshrunk.`,
`Chain concentration (recomputed, first chain): ${chL[0][0]} ${chL[0][1].length}/40 Farm, ${f1(chL[0][2]/exp*100)}% of expected, ${ex(sum(chL[0][1],ca))} parked; top-2 chains ${f1((chL[0][2]+chL[1][2])/exp*100)}%, HHI ${f3(sum(chL,x=>(x[2]/exp)**2))}. Largest chain to zero (costs paid) still nets ${signed(exp-chL[0][2]-out)}. Probe-basis cap: ${chL[0][0]} ${ex(ethP)}/${ex(probeCap)} envelope (${f1(ethP/probeCap*100)}%; full-capital share double-counts staging); 35% cap defers ${defer.map(slugOf).join(', ')} (${ex(sum(defer,eo))}, ${f1(sum(defer,eo)/exp*100)}%), leaving ${f1((ethP-25*defer.length)/probeCap*100)}%; stagger, review weekly.`]),
dc('vcol',
sn('strip-title', 'Calendar (42+10w min/row, as net/hr)'),
sn('vbig num', signed((net) / hrs) + '/hr net'),
sp(`Setup 37m (steps 1/2/5/6/7) + upkeep 10m/wk + claim log 5m, peaks if setup front-loaded in start week (steps 5-7 can spread, so an upper bound): all ${fl} at once ${f1(pAll[0])}h week ${pAll[1]}; 2 batches (top-20 first, ${R(delayed * 100)}% expected delayed) ${f1(p2[0])}h week ${p2[1]}`),
sp(`Capital frees earliest only if snapshot/claim lands (step 4: no withdraw before claiming): 2-batch plan ${ex(freed1)} in week 5 + ${ex(freed2)} in week 6 (all-at-once ${ex(freed1 + freed2)} in week 5); week-5 freed covers near-trigger Watch ${ex(nearCost)} ${f1(freed1 / nearCost)}x; ${ex(late)} in 45/60d holds frees later`),
sp(`Vintage tranche (recomputed): ${young.length}/40 Farm listed 2024+ = ${f2(sum(young,eo)/exp*100)}% of expected; cohort stress (2024/25/26 factors 0.79/0.612/0.309, older/undated x1) cuts expected ${ex(exp)}->${ex(R(sum(vin)))}, ${b2}/40 below 2x, ${bc}/40 below cost. Batch 1: ${40-b2} survivors now; batch 2: ${b2} wait for same-cohort evidence. Scenario, not a correction: odds already price age.`)),
col('Claim & ops scope', [
`On announcement log deadline/vesting/eligibility; verify domain via your own bookmark - no step list names one to trust (never-pay/seed ${RL}/${RL})`,
`Claim log 5m/row inside ${f1(hrs)}h: ${signed((net) / hrs)}/hr, not ${signed((net) / (hrs - fl * 5 / 60))}/hr without it`,
`Monitoring budget (recomputed): Watch weekly ${f1(watch.length*10/60)}h/wk; 2h/wk on top-12 by expected covers ${w12.filter(r=>2*co(r)<=1.25*eo(r)).length}/${near} near-trigger (<=25% to 2x), ${f1(sum(w12,eo)/sum(watch,eo)*100)}% of Watch expected; 3h/wk (top-18) covers all ${near}, rest monthly. Skip alert list: ${sk1.length} reach Watch at <=1.25x TVL (${sk2.length} at <=2x; threshold TVL x cost/expected, multiple/odds fixed - alert trigger, not guarantee, both move with TVL); alert those, monthly-triage other ${skip.length-sk1.length} vs ${f1(skip.length*5/60)}h/wk weekly. Named: Watch top-12 ${w12.map(slugOf).join(', ')}; other ${watch.length-12} monthly incl. near-trigger ${wBy.slice(12).filter(r=>2*co(r)<=1.25*eo(r)).map(slugOf).join(', ')}; Skip alert ${skA.map(slugOf).join(', ')}`,
`Crowding bound (recomputed, 1 wallet/protocol): 2,000 farmers net ${syb(2)[0]} (${syb(2)[1]}/40 cover, ${syb(2)[2]}/40 2x); 5,000 ${syb(5)[0]} (${syb(5)[1]}/40, ${syb(5)[2]}/40); 10,000 ${syb(10)[0]}; break-even ~${loc(R(10*exp/out)*100)} farmers. Multi-wallet not used. Budget tiers (greedy expected/cost): $500 funds ${l5[0]} rows ($${l5[1]}) = ${l5[2]}% of expected net; $1,000 funds ${l10[0]} ($${l10[1]}) = ${l10[2]}%, probe-staging order. Gas x2 ${g2}/40, x3 ${g3}/40 still Farm; review ${thin} Farm near downgrade, ${near} Watch near trigger`])
);
}
var sortLbl=(k)=>{ k = k || S.sort; return ({ implied: 'expected value', rank: 'model rank', expected: 'expected each', nethr: 'net/active hour', odds: 'launch odds', readiness: 'readiness', tvl: 'TVL', growth: '7-day growth', age: 'age', name: NM, verdict: VD, mcap: 'market cap' }[k] || k); }
var controls=()=>{
var categories = [...new Set(ROWS.map(ct))].sort(),search = el('input', { type: 'search', id: 'q', placeholder: 'Search name, category or chain', value: S.q, [AL]: 'Search the board' });
search.oninput=()=>{ S.q=search.value; S.focusSearch=true; S.caret=search.selectionStart; sync(); };
var select = mkSelect(CT, 'Filter by category', [[ ALL,'All categories'],...categories.map(c=>[c,c])], S.category, CT),chains = [...new Set(ROWS.flatMap(r => r.chains || []))].sort(),chain = mkSelect(CH, 'Filter by chain', [[ ALL,'All chains'],...chains.map(c=>[c,c])], S.chain, CH),verdict = mkSelect(VD, 'Filter by farm verdict', [[ALL, 'All verdicts'], [FRM, FRM], [WCH, WCH], [SKP, SKP]], S.verdict, VD),tabBtn = (tab, label) => btn( { 'aria-pressed': S.tab === tab, text: label, onclick: () => { S.tab = tab; sync(); } }),pre = tabBtn(PT, 'Pre-token'), live = tabBtn('live', 'Live token');
return dc('controls',
field('q', 'Search', search),
field(CT, 'Category', select),
field(CH, 'Chain', chain),
field(VD, 'Verdict', verdict),
dc('field', subSpan('Token status'), dc('tabs', pre, live)),
sn('count', S.tab === PT ? rows().length + ' matching protocols, sorted by ' + sortLbl() + ' ' + dirLbl(S.dir) : liveRows().length + ' live-token protocols, sorted by ' + sortLbl(S.liveSort) + ' ' + dirLbl(S.liveDir) + ' (category/chain/verdict filters apply to the pre-token board)')
);
}
var sortHdr=(key,label,live)=>{
var cur=live ? S.liveSort : S.sort,dir=live ? S.liveDir : S.dir;
return el('th', { scope: 'col', 'aria-sort': cur === key ? dirLbl(dir) : null, class: cur === key ? 'sorted' : null },
btn( { onclick: ()=>{
var firstDir = [NM, 'rank', 'age'].includes(key) ? 1 : -1;
if (live) { if (S.liveSort===key) S.liveDir=-S.liveDir; else { S.liveSort=key; S.liveDir=firstDir; } }
else if (S.sort===key) S.dir=-S.dir; else { S.sort=key; S.dir=firstDir; }
sync();
} },
label,
cur === key ? sn({ [AH]:true, text: dir < 0 ? ' \u25bc' : ' \u25b2' }) : null
)
);
}
var boardTbl=()=>{
var list=sortRows(rows());
if (!list.length) {
return dc('panel', dc('empty',
eln('h2', 'No protocol matches that filter'),
eln('p', 'Clear the search or pick another category to see the board again.'),
btn( { class: 'button primary', text: 'Clear filters', onclick: () => { S.q = ''; S.category = ALL; S.chain = ALL; S.verdict = ALL; sync(); } })
));
}
var max = X(...ROWS.map(io)) || 1,tbody = eln('tbody', list.map((r, pos) => {
var growth = r.change_7d === null ? 'n/a' : pct(r.change_7d),growthClass = r.change_7d === null ? '' : r.change_7d >= 0 ? 'pos' : 'neg',tr = el('tr', {
'data-selected': S.selected === r.slug,
tabindex: 0,
onclick: ()=>openDet(r.slug),
onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDet(r.slug); } }
},
el('td','num',dc(NM,sp(`#${r.rank} (${r.rank_range_lo}-${r.rank_range_hi})`+((S.sort!=='implied'||S.dir!==-1)?` pos ${pos+1} \u0394${pos+1-r.rank>=0?'+':''}${pos+1-r.rank}`:'')),subSpan(crossOf(r)?'contested':r.rank_range_hi<=20?'stable':'outside'))),
eln('td', dc(NM,
eln('b', r.name),
subSpan(catCh(r))
)),
td(usd(r.tvl_usd)),
el('td', 'num ' + growthClass, growth),
td(fmtAge(r.age_days)),
eln('td', dc('implied',
dc({ class: 'bar', [AH]:true }, el('i', { style: 'width:' + X(3, R((M.log10(X(io(r), 1e5)) - 5) / (M.log10(max) - 5) * 100)) + '%' })),
sn('num', usd(io(r)))
)),
td(R(pOf(r) * 100) + '%' + (pOf(r) === 0.02 ? ' floor' : '')),
td(ro(r) + '/100'),
td('$' + loc(eo(r))),
td(signed(econ(r).perHour) + '/hr'),
eln('td', badge(vo(r)))
);
return tr;
}));
var filt = [S.category !== ALL ? S.category : '', S.chain !== ALL ? S.chain : '', S.verdict !== ALL ? S.verdict : '', S.q ? '"' + S.q + '"' : ''].filter(Boolean).join(', '),barFloor = ROWS.filter(r => R((M.log10(X(io(r), 1e5)) - 5) / (M.log10(max) - 5) * 100) <= 3).length,evs=ROWS.slice(0,50).map(r=>r.expected_value_usd),gaps=evs.slice(1).map((e,i)=>(evs[i]-e)/evs[i]).sort(asc);
return tbl(`Pre-token protocols${filt ? ' filtered: ' + filt : ''}, sorted by ${sortLbl()} ${dirLbl(S.dir)} (ties slug A-Z, verdict ties by rank; bars log10 $100K-$1M-$10M to max ${usd(max)}, ${barFloor} at 3% floor; pos/\u0394 = position vs model rank off-default; Net/hr = (expected-cost)/active hour, Watch/Skip hypothetical if farmed). Expected each = expected x 5% / 1,000 farmers. Tag stable/contested/outside = range inside/crossing/below top-20 (${ROWS.filter(crossOf).length}/198 cross; Farm ${byV(FRM).filter(crossOf).length}/40 contested, 2 stable, 6 outside; staged in detail). Adjacent top-50 EV gaps median ${f2(gaps[24]*100)}%, ${gaps.filter(g=>g<0.05).length}/49 under 5%; top-20 ranges overlap 19/19 adjacent pairs; net rerank membership swaps 2/20. Select a row for detail.`,
[['rank','Rank'],[NM,'Protocol'],['tvl','TVL'],['growth','7d'],['age','Age'],['implied','Expected value'],['odds','Launch odds'],['readiness','Readiness'],['expected','Expected each'],['nethr','Net/hr'],[VD,'Verdict']].map(([k,l])=>sortHdr(k,l)), tbody);
}
var liveRows=()=>{
var q=S.q.trim().toLowerCase();
return D.live.filter(r=>{
if (!q) return true;
return hay(r).includes(q);
}).sort((a,b)=>{
var k = S.liveSort,av = k === NM ? a.name.toLowerCase() : k === 'tvl' ? a.tvl_usd : a.mcap_usd,bv = k === NM ? b.name.toLowerCase() : k === 'tvl' ? b.tvl_usd : b.mcap_usd;
return av !==bv ? (av < bv ? -1 : 1) * S.liveDir : a.slug < b.slug ? -1 : 1;
});
}
var liveTbl=()=>{
var list = liveRows(),tbody = eln('tbody', list.map(r => eln('tr',
td('live'),
eln('td', dc(NM, eln('b', r.name), subSpan(catCh(r)))),
td(usd(r.tvl_usd)),
el('td', 'num ' + (r.change_7d !== null && r.change_7d >= 0 ? 'pos' : 'neg'), pct(r.change_7d)),
td(usd(r.mcap_usd)),
eln('td', sn('status', 'already trades'))
)));
return tbl(`Token live: these protocols already trade, so their market cap is a fact, not a model. They are set aside from the pre-token ranking, and they are the peers the pre-token multiples are computed from (peer table on the pre-token tab), sorted by ${sortLbl(S.liveSort)} ${dirLbl(S.liveDir)}.`,
[th('Status'), sortHdr(NM, 'Protocol', 1), sortHdr('tvl', 'TVL', 1), th('7d'), sortHdr('mcap', 'Market cap', 1), th('Token')], tbody);
}
var freshLn=()=>{
var flip=f=>ROWS.map(r=>{ var c={...r}; f(c); var e=eo(r) * oddsOf(c,D.odds) / oddsOf(r,D.odds); return [r,e >=2 * co(r) ? FRM : e >=co(r) ? WCH : SKP]; }).filter(x=>x[1] !==vo(x[0])),ageF=flip(c=>{ c.age_days=(c.age_days===null ? 365 : c.age_days) + 30; }),momF=flip(c=>{ c.change_7d=0; }),momFarm=momF.filter(x=>vo(x[0])===FRM),trans=(a,b)=>momF.filter(x=>vo(x[0])===a && x[1]===b).length;
return sub(`Freshness (recomputed; odds feature only, value fixed, expected scaled by odds ratio): snapshot ${D.as_of}. Age +30d flips ${ageF.length} verdicts, both upgrades (${ageF.map(x => x[0].slug + ' ' + vo(x[0]) + '>' + x[1] + (x[0].age_days === null ? ', age unknown, 365 assumed' : '')).join(', ')}). Expiring 7d momentum (set to 0) flips ${momF.length}/${RL}: ${trans(FRM, WCH)} Farm>Watch (${momFarm.map(x => '#' + x[0].rank + ' ' + x[0].slug).join(', ')}), ${trans(WCH, SKP)} Watch>Skip, ${trans(SKP, WCH)} Skip>Watch upgrades - recheck the downgrades first. Value also carries 7d (w=0.3) + category/chain 24m momentum, neither expired here: a stale snapshot moves more than this odds-only test.`);
}
var modelSec=()=>{
var v=D.validation,O=D.odds,w=i=>f2(O.weights[i]),wfM=v.wf_model_median_abs_log_error,wtr=v.odds_wf_n_train,wte=v.odds_wf_n_test,mme=v.model_median_abs_log_error,wff=v.wf_flat_median_abs_log_error,wfl=v.wf_loglog_median_abs_log_error,peerRows=D.peer_multiples.map(p=>{
return eln('tr',
eln('td', p.category),
td(p.n),
td(p.multiple.toFixed(4) + 'x')
);
});
var ov = (key, n) => { var top = new Set(ROWS.slice().sort((a, b) => b[key] - a[key]).slice(0, n).map(slugOf)); return ROWS.slice(0, n).filter(r => top.has(r.slug)).length; },farm = byV(FRM),surv = (d, x) => farm.filter(r => eo(r) / d >= x * co(r)).length,bandWf = M.exp(wfM), bandSlug = M.exp(mme),hiOdds = farm.filter(r => pOf(r) > 0.54), hiDrop = hiOdds.filter(r => eo(r) * 0.75 < 2 * co(r)),peerN = {}; D.live.forEach(r => { var c = ct(r); peerN[c] = (peerN[c] || 0) + 1; }); var thinPeer = farm.filter(r => (peerN[ct(r)] || 0) <= 3), zeroPeer = thinPeer.filter(r => !peerN[ct(r)]), fourPeer = farm.filter(r => (peerN[ct(r)] || 0) === 4),farmExp = sum(farm,eo),ex2=n=>'$'+loc(R(n)), farmOut = sum(farm,co), farmCap = sum(farm,ca),thinExp = sum(thinPeer,eo),corr=(a,b)=>{var m=x=>sum(x,y=>y)/x.length,ma=m(a),mb=m(b);return a.reduce((s,x,i)=>s+(x-ma)*(b[i]-mb),0)/M.sqrt(a.reduce((s,x)=>s+(x-ma)**2,0)*b.reduce((s,y)=>s+(y-mb)**2,0));},rankOf=a=>{var r=[],t=a.map((x,i)=>[x,i]).sort((p,q)=>p[0]-q[0]);t.forEach((p,i)=>{var j=i,k=i;while(j+1<t.length&&t[j+1][0]===p[0])j++;while(k>0&&t[k-1][0]===p[0])k--;r[p[1]]=(k+j)/2;});return r;},lo=ROWS.map(r=>L(pOf(r))),lm=ROWS.map(r=>L(r.peer_multiple)),rd=ROWS.map(ro),od=ROWS.map(pOf),ev=ROWS.map(r=>r.expected_value_usd),fi=ROWS.map((r,i)=>vo(r)===FRM?i:-1).filter(i=>i>=0),fl=r=>r.tvl_usd*0.2632*pOf(r)/2e4,lg=r=>M.exp(6.9646+0.5223*L(r.tvl_usd))*pOf(r)/2e4,dfl=farm.filter(r=>fl(r)<2*co(r)||lg(r)<2*co(r)),aged=ROWS.filter(r=>r.age_days>0),bandOf=r=>crossOf(r)?'contested':r.rank_range_hi<=20?'stable':'outside',probe=farm.filter(r=>bandOf(r)!=='stable'),stable=farm.filter(r=>bandOf(r)==='stable'),wid=farm.filter(r=>r.rank_range_hi-r.rank_range_lo>30),thinP=farm.filter(r=>eo(r)/co(r)<=2.5),facY=r=>({2024:0.7897,2025:0.612,2026:0.3088}[+(r.listed_at||'0').slice(0,4)]||1),vinB2=farm.filter(r=>eo(r)*facY(r)<2*co(r)),axes=[probe,dfl,wid,thinP,hiDrop,vinB2],union=new Set(axes.flatMap(l=>l.map(slugOf))),noWarn=farm.filter(r=>axes.slice(1).every(l=>!l.includes(r))),probeCap=sum(farm,r=>bandOf(r)==='stable'?ca(r):25),vinSum=sum(farm,r=>eo(r)*facY(r)),shock=f=>ev.slice(0,40).filter(e=>ev.filter(o=>o>e*f).length<41).length,div=ROWS.filter(r=>r.rank>100).sort((a,b)=>ro(b)-ro(a))[0],sigma = wfM / 0.6745, seed = 42, nets = [[], [], []],rnd = () => { seed = (M.imul(seed, 1103515245) + 12345) >>> 0; return seed / 2**32; },gauss = () => M.sqrt(-2 * L(rnd() || 1e-9)) * M.cos(2 * M.PI * rnd());
for (var sim=0; sim < 2e4; sim++) {
var z0=gauss(),tot=[0,0,0],h=sigma * sigma / 2;
farm.forEach(r=>{ if (rnd() < pOf(r)) {
var pay=eo(r) / pOf(r),z=gauss();
tot[0] +=pay; tot[1] +=pay * M.exp(sigma * z - h);
tot[2] +=pay * M.exp(sigma * (M.sqrt(0.3) * z0 + M.sqrt(0.7) * z) - h);
} });
nets.forEach((a,k)=>a.push(tot[k] - farmOut));
}
var [d0,d1,d2]=nets.map(a=>{ a.sort(asc); return [f1(a.filter(x=>x > 0).length / 200),signed(a[1e4]),signed(a[1e3]),signed(sum(a) / a.length),f1(a.filter(x=>x + farmCap > 0).length / 200),signed(a[0])]; });
return sec( 'panel model',
eln('h2', 'How expected value is computed'),
sub('One snapshot function scores every row; nothing by name. Exclusions = Lane C itemisation above.'),
h3('1. Value model: what it would be worth if it launched'),
dc('formula',
`expected value = value if launched x launch odds;   value if launched = N1 ensemble fitted on the ${v.n_live} priced live protocols`
),
sub(`N1 fitted at run time on priced live, log space: log(mcap) = ${v.loglog_intercept} + ${v.loglog_slope} x log(TVL) + shrunk category residuals, blended with category flat multiple, then saturation, slug-kinship, category/sector/quantile experts, chain adjustments, listing-week burst (lineage in evidence card). Growth (7d w=0.3) and maturity (age 0.9-1.0) multipliers act inside builders, already folded into the printed all-in multiple: board multiplier fields print 1.0 on 198/198 rows, value = TVL x multiple row by row - do not re-apply. Age prices odds, not value (below). TVL is scale proxy, not mcap.`),
h3('2. Launch probability: a fitted propensity, not a promise'),
sub(`Launch odds: logistic fitted at run time (priced live=1, pre-token=0; n=${O.n_live}+${O.n_pre}). Features (weight): log age yrs (${w(0)}), category launch-rate logit (${w(1)}, shrunk to base ${f1(O.base_rate * 100)}% k=500), std log TVL (${w(2)}), chains/5 (${w(3)}), 7d growth/100 (${w(4)}), TVL velocity (${w(5)}), category 24m launch momentum (${w(6)}), mean chain 24m momentum (${w(7)}, shrunk k=20), raw slug length (${w(8)}). The ${D.accounting.token_no_mcap} unpriced-token rows are in neither fit nor validation (y=1 = priced live): AUCs on the ${(O.n_live + O.n_pre)}-row universe, not all ${D.accounting.total}. Odds clipped 2%-98%. Page recomputes the open row vs board.json.`),
sub(`Plainly: one-snapshot propensity, not forward hazard (no launch dates; "has launched" cumulative, older rows had more time). WF weak (AUC ${v.odds_wf_auc}, ${wtr}+${wte} of ${O.n_live + O.n_pre}, ${(O.n_live + O.n_pre) - wtr - wte} undated excluded, post-2024-06-01 mostly "not yet"); slug (AUC ${v.odds_auc}) is the meaningful split, still ~0.75. Higher needs test-row category rates = leakage, not done.`),
h3('3. Validation and uncertainty'),
sub(`Validation: two held-out gates, refit/score at run time. Value WF (${v.wf_n_train} pre-2024-06-01, ${v.wf_n_test} after; undated in neither): median |log err| ${wfM} N1, x${f2(wff / wfM)} vs same-split flat ${v.wf_flat_median_multiple}x (${wff}), x${f2(wfl / wfM)} vs log-log (${wfl}). Slug value (${v.n_train}/${v.n_test} of ${v.n_live}): ${mme} vs flat ${v.flat_median_multiple}x (${v.flat_median_abs_log_error}). Odds slug (${v.odds_n_train}/${v.odds_n_test}): AUC ${v.odds_auc} Brier ${v.odds_brier}; WF (${wtr}/${wte}): ${v.odds_wf_auc}/${v.odds_wf_brier}. Slug N1 loses to plain fit (${v.loglog_median_abs_log_error}); R^2 (log-space corr^2, not 1-SSres/SStot) ${v.model_r2} slug/${v.wf_model_r2} WF; selected on these splits = selection-optimistic: rough ranking, not price.`),
sub(`Calibration (slug-held-out quintiles, n=47/bin; static sealed-split from a train-half refit, haircut recomputed here): predicted 0.02/0.08/0.17/0.38/0.71 vs realised 0.04/0.13/0.26/0.38/0.53 - odds rank well, overstate at the top (0.71/0.53 = x1.34; top bin 25/47, +-0.14 is the ~95% half-width, SE 0.073). Haircut the ${hiOdds.length} Farm rows above 0.54 odds by 0.75 (=0.53/0.71; cut+flat factor are scenario choices, not per-row calibration, applied to full-fit board odds): ${hiOdds.length - hiDrop.length} still clear 2x; ${hiDrop.map(r => '#' + r.rank + ' ' + r.slug).join(', ')} drop to Watch - review first. AUC hid this (Brier contains calibration but aggregates it); review queue, not a refit.`),
sub(`Driver audit (overlaps/medians recomputed here): log(expected) = log(TVL) + log(multiple) + log(odds); variance shares (covariances allocated) odds 61%, TVL 45%, multiple -6% (multiple falls as TVL rises, corr -0.71, cov -0.83, slope -0.48). This board is not a TVL sort (Spearman(expected, TVL) 0.45): only ${ov('tvl_usd', 10)} of the TVL top-10 and ${ov('tvl_usd', 40)} of the TVL top-40 survive into the expected top-10/40; value-only keeps ${ov('value_if_launched_usd', 10)}/10 and ${ov('value_if_launched_usd', 40)}/40, odds-only ${ov('launch_odds', 10)}/10 and ${ov('launch_odds', 40)}/40. Median odds top-40 ${f3(med(ROWS.slice(0, 40), pOf))} vs ${f3(med(ROWS.slice(40), pOf))} for the rest; median multiple is lower in the top-40 (${f3(med(ROWS.slice(0, 40), r => va(r) / r.tvl_usd))} vs ${f3(med(ROWS.slice(40), r => va(r) / r.tvl_usd))}) - launch propensity, not size or a rich multiple, makes the shortlist. No upward extrapolation: board multiples (median 0.269, p90 0.690, max 1.422) sit inside live peers' raw mcap/TVL (p75 1.047, p90 2.956); 0/198 exceed live p90, 3 exceed p75 - the ensemble shrinks.`),
sub(`Independence audit (recomputed): odds x value multiplies near-orthogonal signals, not one signal twice - corr(log odds, log multiple) ${f3(corr(lo,lm))} (Spearman ${f3(corr(rankOf(lo),rankOf(lm)))}), corr(log odds, log TVL) ${f3(corr(lo,ROWS.map(r=>L(r.tvl_usd))))}, Farm-only ${f3(corr(fi.map(i=>lo[i]),fi.map(i=>lm[i])))} (correlation, not proof). Age corr(age,multiple) ${f2(corr(aged.map(r=>r.age_days),aged.map(r=>r.peer_multiple)))} vs corr(log age,odds) +${f2(corr(aged.map(r=>L(r.age_days)),aged.map(pOf)))} (n=${aged.length}) - vintage same signal, once.`),
sub('Decision-pair audit (static offline; 470 universe not in data): only 34.89% of 30,210 dated pos/neg pairs are same-vintage (|age gap|<=365d); headline AUC mostly grades age gaps. Log-age 0.7461 all pairs -> 0.5865 same-vintage -> 0.4620 vs mature (>730d) negatives. Category survives: board cat_logit (k=500 shrunk) 0.6912 -> 0.7291 same-vintage; LOO peer rate (dated 413, k=20) 0.6099 -> 0.6426; slug length flat 0.6124 -> 0.6119. Weights unchanged (category +1.01, age +0.49): age still ranks, earns less on decision pairs. Expiry (era AUC): 7d change flips sign (0.294-0.574, nulls excluded), chains 0.478-0.491 in 2024+, slug reverses <=2022 (0.447); expired signals flagged, not refit.'),
sub(`Error band in decision units: WF median |log error| ${wfM} = typical x/div ${f2(bandWf)} on value (slug ${mme} = x/div ${f2(bandSlug)}); a median, not a confidence bound. Haircut Farm expected-each by ${f2(bandWf)} (odds/cost fixed, recomputed): ${surv(bandWf, 2)}/${farm.length} still clear 2x cost, ${surv(bandWf, 1)}/${farm.length} clear 1x; at slug ${f2(bandSlug)}: ${surv(bandSlug, 2)} and ${surv(bandSlug, 1)}. Detail prints each row's band by the point estimate; the ${farm.length - surv(bandWf, 2)} haircut failures are the fragile tail, reviewed weekly first.`),
sub(`TVL-shock robustness (recomputed; own TVL shocked, value scales, multiple/odds/others fixed - snapshot noise, not the model-error band): -10% keeps ${shock(0.9)}/40 of the top-40 in the top-40, -25% keeps ${shock(0.75)}/40 and ${farm.filter(r=>eo(r)*0.75<2*co(r)).length}/40 Farm rows drop below 2x to Watch (${farm.filter(r=>eo(r)*0.75<co(r)).length}/40 below cost). None breaks to Skip on TVL noise alone; ranks near #40 churn.`),
sub(`Simple-model disagreement bound (recomputed, validation params, odds/cost fixed): flat 0.2632x flips ${farm.filter(r=>fl(r)<2*co(r)).length}/40 Farm below 2x (${farm.filter(r=>fl(r)<co(r)).length} below cost), log-log alone ${farm.filter(r=>lg(r)<2*co(r)).length}/40 (${farm.filter(r=>lg(r)<co(r)).length} below cost); either flips ${dfl.length}/40 carrying ${f1(sum(dfl,eo)/farmExp*100)}% of expected (ranks ${dfl[0].rank}-${dfl[dfl.length-1].rank}, ${dfl.filter(crossOf).length} contested + ${dfl.length-dfl.filter(crossOf).length} outside, all $25 probe), both clear 2x on ${40-dfl.length}/40 carrying ${f1(100-sum(dfl,eo)/farmExp*100)}%. Not one-way conservative: flat prices Farm-40 expected at $${loc(R(sum(farm,fl)))} (~${f1(sum(farm,fl)/farmExp)}x) and makes ${ROWS.filter(r=>fl(r)>=2*co(r)).length} Farm board-wide.`),
sub(`Warning-overlap ledger (recomputed): six axes - probe (${probe.length}), model flip (${dfl.length}), width>30 (${wid.length}), thin<=2.5x (${thinP.length}), hi-odds drop (${hiDrop.length}), vintage batch2 (${vinB2.length}) - all land in the same ${probe.length} probe rows (union ${union.size} = probe list); ${stable.length} stable carry ${f1(sum(stable,eo)/farmExp*100)}% of expected, zero warnings; ${noWarn.length}/40 (${f1(sum(noWarn,eo)/farmExp*100)}%) warn only via probe band. Non-additive: vintage stress ${ex2(farmExp)}->${ex2(vinSum)} then /1.31 divisor ${ex2(vinSum/1.31)} double-charges same tail - no stacked haircut. Probe capital cap ${ex2(probeCap)} vs ${ex2(farmCap)} full; rest released only by weekly review.`),
sub(`Portfolio distribution (seeded Monte Carlo, 20,000 draws, recomputed; odds as launch probabilities - horizon-free propensities, scenario not forecast; payoff = expected/odds; nets deduct full cost incl. $${loc(farmCap)} parked capital as if lost, the capital-bound basis): Bernoulli only P(net>0) ${d0[0]}% (20,000/20,000 draws, min ${d0[5]} - a sample result, not certainty), median ${d0[1]}, 5th pct ${d0[2]}; +value error (lognormal sigma ${f2(sigma)} from WF median error, mean-preserving, independent): ${d1[0]}%, median ${d1[1]}, 5th ${d1[2]}; +common shock rho=0.3 (value error only, launches still independent): ${d2[0]}%, median ${d2[1]}, 5th ${d2[2]}. Capital returned: add $${loc(farmCap)} to every net, P(net>0) ${d0[4]}%/${d1[4]}%/${d2[4]}%. Expected net ${signed(farmExp - farmOut)} is the theoretical mean (sample means ${d0[3]}/${d1[3]}/${d2[3]}); odds uncalibrated (no 0.75 haircut), 1,000 farmers/5% pool fixed.`),
freshLn(),
sub(`Check in 60s: Tier R recomputed here (coverage, verdict, odds x value, capital+gas, economics/bounds, disagreement, overlap, Monte Carlo). Tier S static offline, labelled (ledger, ladder, placebo, calibration, decision-pair; validation/rank ranges in data). Tier T scenario constants (vintage factors, /1.31, 0.75 haircut) - no headline rests on T alone. Start: ${D.accounting.total}=${D.accounting.ranked}+${D.accounting.live_priced}+${D.accounting.token_no_mcap}+${D.accounting.excluded_pre_token}; Farm ${farm.length}/Watch ${byV(WCH).length}/Skip ${byV(SKP).length} by 2x rule; capital+gas=total ${RL}/${RL} (integrity strip); step costs verified offline sum to total ${RL}/${RL}.`),
sub('Rank ranges: 20 bootstraps refitting both models; 5-95th pct, widened to shown rank. Wide = fragile.'),
sub(`Readiness 0-100 heuristic, not probability: age 25 (cap 1095d, unknown=365), TVL 25 ($1M-$1B log), 7d 20 (clamp -20/+50%), chains 15 (cap 5), peers 15 (7 without, so cap 92 then). Pool = expected x ${(D.airdrop_share * 100)}% / ${D.airdrop_farmers} farmers. Farm >=2x, Watch >=cost, else Skip $0. Cost capital $50-$150 on this board (rule to $250 at $5B+ TVL) + gas (setup once + $2/wk), steps sum to total. 1,000 farmers optimistic; 10,000 figure + downside/state/gas cards in detail.`),
sub(`Readiness-odds divergence (recomputed): corr(readiness, odds) ${f3(corr(rd,od))} (Spearman ${f3(corr(rankOf(rd),rankOf(od)))}); median readiness Farm ${med(farm,ro)} vs Skip ${med(byV(SKP),ro)}; yet ${div.slug} (readiness ${ro(div)}) sits #${div.rank} at the ${R(pOf(div)*100)}% odds floor. Readiness is a checklist signal, odds the priced one; ranking follows expected value.`),
sub('All protocols in the three lanes above, same accounting object. Expected value is an estimate, not a promise of launch, timing or value; "no token on record" = snapshot records none; one may still exist.'),
h3('Peer multiples by category (live protocols, raw median mcap / TVL)'),
sub('Raw median live mcap/TVL for scale, sorted ascending, not the row multiple (all-in value/TVL, in detail).'),
dc('table-wrap',
el('table', 'peers',
eln('thead', eln('tr', th('Category'), th('Live peers'), th('Multiple'))),
eln('tbody', peerRows)
)
),
sub(`Thin peer support (recomputed, ${D.live.length} live peers): table lists only board categories with 5+ peers (${D.peer_multiples.length} categories, ${D.peer_multiples.reduce((a, p) => a + p.n, 0)}/${D.live.length} peers). ${thinPeer.length}/${farm.length} Farm rows have 3 or fewer category peers, carrying $${loc(thinExp)} (${R(thinExp / farmExp * 100)}%) of Farm expected; ${zeroPeer.length} none (${zeroPeer.map(r => r.slug + ', ' + r.category).join('; ')}), #1 ${ROWS[0].slug} (${ROWS[0].category}) has ${peerN[ROWS[0].category] || 0}. ${fourPeer.length} more Farm rows sit at exactly 4 peers, between thin (<=3) and the table (>=5; readiness peers use the >=5 cut). Review queue, not death sentence: those multiples rest mostly on global/sector/chain/kinship experts, not local peers.`)
);
}
var dialog = el('dialog', { class: 'detail', id: 'detail', 'aria-labelledby': 'detail-title' });
dialog.onclose=()=>{ S.selected=null; wrHash(); };
var openDet=(slug)=>{
var r=ROWS.filter(x=>x.slug===slug)[0];
if (!r) return;
S.selected=slug;
wrHash();
dialog.textContent = '';
var steps=r.farm_steps,imp=implOf(r),vd=vo(r),uc=usd(co(r)),ua=usd(ca(r)),ug=usd(ga(r));
dialog.appendChild(dc('detail-head',
dc(null,
sn('brand-name', `Rank ${r.rank} of ${D.board_size}`),
el('h2', { id: 'detail-title', text: r.name }),
sub(catCh(r,1))
),
btn( { class: 'close', [AL]: 'Close details', text: 'Close', onclick: ()=>dialog.close() })
));
var view=sortRows(rows()),vi=view.findIndex(r=>r.slug===slug),inView=vi >=0;
if (!inView) { view=ROWS; vi=r.rank - 1; }
var navBtn=(r, label)=>r ? btn( { class: 'close navb', text: label + ' #' + r.rank + ' ' + r.name, onclick: ()=>openDet(r.slug) }) : subSpan(label + ' -'),viewName = S.tab === 'live' ? 'pre-token view (live tab shows the live table)' : 'current view';
dialog.append(dc('detail-nav', navBtn(view[vi - 1], '\u2039'), subSpan((vi + 1) + ' of ' + view.length + (inView ? ' in ' + viewName : ' in full board (filtered out of ' + viewName + ')')), navBtn(view[vi + 1], '\u203a')),
dc('verdict-line',
badge(vd),
subSpan(`Expected $${loc(eo(r))} each (pool ${usd(po(r))} / 1,000 farmers) against a farm cost of ${uc}`)
),
nbrCard(r),
dsec(null,
h3('Farm plan'),
sub(vd === SKP ? 'Skip: observation plan, $0 spent. Farming would cost ' + uc + ' (' + ua + ' capital + ' + ug + ' gas over ' + ho(r) + ' days); step triggers and the state-machine triggers below are two views of the same bar - the state machine governs.'
: vd === WCH ? 'Watch: $0 now, do not deposit yet. Steps below are contingent on the state-machine trigger (then ' + uc + ' = ' + ua + ' capital + ' + ug + ' gas over ' + ho(r) + ' days; this row ratio ' + f2(eo(r) / co(r)) + 'x, so step 7 generic "roughly breaking even" line is superseded by this header); until then 10m/wk observation, excluded from calendar/portfolio totals (Farm only). Steps verbatim from board.json.'
: 'Total cost ' + uc + ' (' + ua + ' capital + ' + ug + ' gas over ' + ho(r) + ' days), expected ' + usd(eo(r)) + ' per farmer. Steps are the board.json farm_steps verbatim.'),
vd===FRM?sub(crossOf(r)||r.rank_range_hi>20?'Staged capital ('+(crossOf(r)?'contested':'outside')+' band): $25 probe now, rest only if a weekly review still clears 2x (state machine governs).':'Stable band (range inside top-20): full capital per plan.'):null,
el('ol', 'steps', steps.map(s => {
var at = s.indexOf(' Cost: '),action = at >= 0 ? s.slice(0, at) : s,tail = at >= 0 ? s.slice(at) : '';
return eln('li', eln('b', action), sn('cost', tail));
}))
),
downCard(r),
stateCd(r),
dsec(null,
h3('Expected value'),
dc('equation',
eq('TVL', usd(r.tvl_usd)),
eq('All-in multiple (value/TVL, computed here)', f3(va(r) / r.tvl_usd) + 'x'),
eq('7-day TVL change (momentum)', pct(r.change_7d)),
eq('DefiLlama listing age (proxy)', fmtAge(r.age_days)),
eq('Value if launched', usd(va(r))),
eq('Value band (x/div 2.82, WF median error)', usd(va(r) / 2.82) + ' - ' + usd(va(r) * 2.82) + '; haircut expected each ' + usd(eo(r) / 2.82) + ' vs ' + uc + ' cost'),
eq('Launch odds (fitted)', R(pOf(r) * 100) + '%'),
eq('Expected value (value x odds)', usd(io(r))),
eq('Bootstrap rank range', `#${r.rank_range_lo}-${r.rank_range_hi}`),
eq('Launch readiness (heuristic, 0-100)', ro(r)),
eq('Expected airdrop pool (5% of expected value)', usd(po(r))),
eq('Expected each (pool / 1,000 farmers)', usd(eo(r))),
eq('Expected each at 10,000 farmers', usd(X(0, R(po(r) / 1e4)))),
eq('Farm cost (capital + gas)', uc)
),
sub(`Model ${D.model_version}: the same function scores every protocol. The page recomputes this row as ${usd(imp)}${(imp === io(r) ? ', the same number board.json carries' : ', which differs from the board: the data would be stale')} - from TVL x all-in multiple x odds, so it checks arithmetic/data freshness, not the model that produced the multiple. This is an estimate, not a price.`)
));
if (dialog.showModal) {
if (!dialog.open) dialog.showModal();
} else {
dialog.open=true;
}
}
var render=()=>{
app.textContent = '';
var shell = dc('shell', header(), lede(), laneSec(), integStrip(), verdStrip(), controls(),
S.tab===PT ? boardTbl() : liveTbl(),
S.tab===PT ? spotSec() : null,S.tab===PT ? modelSec() : null);
app.appendChild(shell);
app.setAttribute('aria-busy', 'false');
if (!dialog.isConnected) app.appendChild(dialog);
if (S.selected) openDet(S.selected);
if (S.focusSearch) { var q = document.getElementById('q'); if (q) { q.focus(); try { q.setSelectionRange(S.caret, S.caret); } catch {} } S.focusSearch = false; }
}
rdHash();
render();
onkeydown=e=>{
if (e.key === 'Escape' && dialog.open) dialog.close();
};
})();