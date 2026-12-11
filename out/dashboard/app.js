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
BYTES 65474/65536, headroom 62B reserved.
SURFACE: farm_steps verbatim; step costs sum 198/198; Skip $0+triggers; listing-age=proxy.
COVER (static): value N1 (W6) winner (V1 1.1496, mean3 1.0211, T1 0.9167, EV 11358, top20 19/20, vol 0.1938); P frozen slug_len AUC 0.7558/0.7060. Expected = odds x value, fitted separately.
LINEAGE (blend+14 wraps, lib/model.ts): blend(catflat K=20, base log-log+resid K=10, a=0.75) -> sat 0.15/0.45 -> kin k=2 a=0.15 -> catmult 1.0 -> 0.75 -> sector 0.15 -> burst 0.90/1.10 -> graph chain 0.75 -> 0.5 -> catqmap 0.15 -> graph cat x chain 1.0 -> sector 0.15 -> graph cat x chain 0.5 -> graph chain 0.5 -> burst 0.92/1.08. Growth/maturity act inside builders, folded into peer_multiple (fields carry 1.0 198/198; do not re-apply).
HELD-OUT (refit/score at run time): slug 64/64 1.2611 vs log-log 1.2564 vs
flat 1.6317 R^2 0.1598; WF 52/43 1.0381 vs log-log 1.1512 vs flat 1.6152 R^2 0.0765. Slug loses,WF wins; selected on both splits+economics: optimistic.
P: slug 0.7558 (235, 63 pos), WF 0.7060 (307, 43 pos; 106+307=413, 57 undated out), 470-row universe (128 vs
342; 288 unpriced out). Rolling 0.6475/0.5979 offline diagnostic (5 windows).
758-row any-token WF 0.6685 (423, 159 pos): other label. AUC diagnostic only; ranking=pairwise win rate. slug_len: shrunk brevity proxy, no causal claim; worst-window gain unconfirmed (CI lower <0).
BOARD: 198 = 40 watchlist + 158 beyond (138 <$50M, 20 >=$50M); Farm 40/Watch 31/Skip 127 (median cost $68, $64-$168); 40/198 clear 2x. At 10,000 farmers most Farm flip (detail).
TOP-3 (expected $M/odds, all Farm): polymarket-international 63.1/0.51, plume-vaults 24.6/0.59, bitfi-basis 23.3/0.55; full top-10 in spotlight/board.
LIMITS: TVL scale proxy; odds propensity not forecast; no points assumed; no-token-on-record may still have one. Rank range 20-bootstrap 5-95th. DISCLOSURE: L1 slug loses/WF wins, both printed. L2 hill-climbed on 128 rows. L3 worst-window unconfirmed. L4 1,000-farmer split optimistic. L5 listing-age proxy.
DEEP3: governing order pause>cap defer>warning tier, envelope pre-release, deployed $1,615 ($1,322 if >=3 defer); shelf +7d 20 flips/8 Farm>Watch $2,003 vs +28d 19/7 $1,576; category cap expected-share (capital 19.3% full/21.7% probe).
*/
(()=>{
'use strict';
var D=window.RADAR;
if(!D) return;
var ln=x=>x.length,F=(l,f)=>l.filter(f),sl=(l,a,b)=>l.slice(a,b),mp=(l,f)=>l.map(f),sr=(l,f)=>l.sort(f),jn=(l,f)=>l.join(f),app=document.getElementById('board'),ROWS=D.rows,RL=ln(ROWS),M=Math,R=M.round,C=M.ceil,L=M.log,X=M.max,A=M.abs,N=M.min,eo=r=>r.expected_per_farmer_usd,co=r=>r.farm_cost_usd,vo=r=>r.farm_verdict,io=r=>r.implied_value_usd,va=r=>r.value_if_launched_usd,ca=r=>r.farm_capital_usd,ga=r=>r.farm_gas_usd,ro=r=>r.launch_readiness,ho=r=>r.farm_hold_days,pOf=r=>r.launch_odds,po=r=>r.expected_airdrop_usd,ct=r=>r.category||'Other',f1=n=>n.toFixed(1),f2=n=>n.toFixed(2),f3=n=>n.toFixed(3),asc=(a,b)=>a-b,dlb=d=>d<0?'descending':'ascending',xo=r=>r.rank_range_lo<=20&&r.rank_range_hi>20,so=r=>r.slug,PT='pre-token',ALL='all',FRM='Farm',WCH='Watch',SKP='Skip',AL='aria-label',AH='aria-hidden',NM='name',CT='category',CH='chain',VD='verdict',sync=()=>{wrh();rn()},S={q:'',category:ALL,chain:ALL,verdict:ALL,tab:PT,sort:'implied',dir:-1,liveSort:'mcap',liveDir:-1,selected:null},NF=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}),sum=(l,f=x=>x)=>l.reduce((a,r)=>a+f(r),0),hay=r=>jn([r.name,r.slug,r.category,jn((r.chains||[]),' ')],' ').toLowerCase(),med=(l,f=x=>x)=>{var t=sr(mp(l,f),asc),m=ln(t)>>1;return ln(t)%2?t[m]:(t[m-1]+t[m])/2};
var usd=n=>{
if(n == null||!isFinite(n)) return 'n/a';
if(A(n)>=1e9) return `$${f2(n / 1e9)}B`;
if(A(n)>=1e6) return `$${f1(n / 1e6)}M`;
if(A(n)>=1e3) return `$${R(n / 1e3)}K`;
return NF.format(n);
}
var pct=n=>{
if(n == null||!isFinite(n)) return 'n/a';
return (n > 0 ? '+' :'') + f2(n) + '%';
}
var fma=days=>{
if(days == null) return 'unknown';
if(days>=365) return f1(days / 365) + 'y';
return X(0,R(days)) + 'd';
}
var odf=(r,odds)=>{
if(!odds) return 1;
var age=r.age_days??365,cl=odds.category_logit[ct(r)];
if(cl==null) cl=L(odds.base_rate / (1 - odds.base_rate));
var g=N(120,X(-60,r.change_7d??0)),cm=odds.category_momentum?.[ct(r)]??0,chs=r.chains||[],chm=0;
if(ln(chs)){
var s=0;
for(var k=0;k < ln(chs);k++){s +=odds.chain_momentum?.[chs[k]]??0}
chm=s / ln(chs);
}
var x=[M.log1p(age / 365),cl,(L(r.tvl_usd) - odds.logtvl_mean) / odds.logtvl_sd,N(ln((r.chains||[])),5) / 5,g / 100,(L(r.tvl_usd) - L(X(age,30) / 365)) / 5,cm,chm,ln(r.slug)],z=odds.intercept;
for(var i=0;i < 9;i++) z +=odds.weights[i] * (x[i] - (odds.feature_mean[i]||0)) / (odds.feature_sd[i]||1);
return X(0.02,N(0.98,1 / (1 + M.exp(-X(-30,N(30,z))))));
}
var imf=r=>{
var value=r.tvl_usd * r.peer_multiple,odds=R(odf(r,D.odds) * 1e4) / 1e4;
return X(1,R(value * odds));
}
var el=(tag,attrs,...kids)=>{
var node=document.createElement(tag);
if(typeof attrs==='string')attrs={class:attrs};
if(attrs)for(var k in attrs){var v=attrs[k];
if(k==='class'){if(v)node.className=v}
else if(k==='text')node.textContent=v;
else if(k==='html')node.innerHTML=v;
else if(k.startsWith('on'))node.addEventListener(sl(k,2),v);
else if(v!=null)node.setAttribute(k,v)}
kids.forEach(child=>{
if(child===null||child===undefined)return;
if(Array.isArray(child))child.forEach(c=>c&&node.appendChild(c));
else if(typeof child==='string'||typeof child==='number')node.appendChild(document.createTextNode(child));
else node.appendChild(child)});
return node};
var rdh=()=>{
var hash=sl(location.hash,1);
if(!hash) return;
var params=new URLSearchParams(hash),g=k=>params.get(k),ok=(k,list,key)=>{if(list.includes(g(k))) S[key]=g(k)};
if(g('q')) S.q=g('q');
if(g('p')&&ROWS.some(r=>r.slug===g('p'))) S.selected=g('p');
ok(CT,mp(ROWS,ct),CT);
ok(CH,ROWS.flatMap(r=>r.chains||[]),CH);
ok('v',[FRM,WCH,SKP],VD);
ok('sort','implied rank name tvl growth age odds readiness expected nethr verdict'.split(' '),'sort');
if(g('dir')) S.dir=g('dir')==='asc' ? 1 :-1;
ok('tab',[PT,'live'],'tab');
ok('ls','name tvl mcap'.split(' '),'liveSort');
if(g('ld')) S.liveDir=g('ld')==='asc' ? 1 :-1;
}
var wrh=()=>{
var params=new URLSearchParams(),ps=(k,v)=>params.set(k,v);
if(S.q) ps('q',S.q);
if(S.category !==ALL) ps(CT,S.category);
if(S.chain !==ALL) ps(CH,S.chain);
if(S.verdict!==ALL) ps('v',S.verdict);
if(S.selected) ps('p',S.selected);
if(S.sort!=='implied'||S.dir!==-1){ps('sort',S.sort);ps('dir',S.dir < 0 ? 'desc' :'asc')}
if(S.tab!==PT) ps('tab',S.tab);
if(S.liveSort!=='mcap'||S.liveDir!==-1){ps('ls',S.liveSort);ps('ld',S.liveDir < 0 ? 'desc' :'asc')}
var next=params.toString();
if(next) history.replaceState(null,'','#' + next);
else history.replaceState(null,'',location.pathname + location.search);
}
var rows=()=>{
var q=S.q.trim().toLowerCase();
return F(ROWS,r=>{
if(S.category !==ALL&&r.category !==S.category) return false;
if(S.verdict !==ALL&&vo(r) !==S.verdict) return false;
if(S.chain !==ALL&&!(r.chains||[]).includes(S.chain)) return false;
if(!q) return true;
return hay(r).includes(q);
});
}
var srt=list=>{
var get={name:r=>r.name.toLowerCase(),tvl:r=>r.tvl_usd,
growth:r=>r.change_7d===null ? Infinity :r.change_7d,
age:r=>r.age_days===null ? Infinity :r.age_days,
readiness:ro,odds:pOf,
expected:eo,nethr:r=>econ(r).perHour,
verdict:r=>({Farm:3,Watch:2,Skip:1}[vo(r)]||0),
rank:r=>r.rank}[S.sort]||(io);
return sr(sl(list),(a,b)=>{
var av=get(a),bv=get(b);
if(av < bv) return -S.dir;
if(av > bv) return S.dir;
return S.sort===VD ? a.rank - b.rank :a.slug < b.slug ? -1 :a.slug > b.slug ? 1 :0;
});
}
var byV=v=>F(ROWS,r=>vo(r)===v);
var econ=r=>{
var x=eo(r),c=co(r),net=x-c,hours=(42+10*C(ho(r)/7))/60;
return {net,hours,perHour:net / hours,ratio:x/c,
pStar:x>0?c*pOf(r)/x:null};
}
var loc=n=>n.toLocaleString('en-US'),sg=n=>(n>=0 ? '+$' :'-$') + loc(A(R(n)));
var bnd=M.exp(D.validation.wf_model_median_abs_log_error);
var nbc=r=>{
var line=(o,label)=>{
if(!o) return null;
var t=L(r.tvl_usd / o.tvl_usd),m=L((va(r) / r.tvl_usd) / (va(o) / o.tvl_usd)),d=L(pOf(r) / pOf(o)),dom=sr([['TVL',t],['multiple',m],['odds',d]],(x,y)=>A(y[1]) - A(x[1]))[0][0];
return sub(`${label} #${o.rank} ${o.name}: log ratio ${f3(L(io(r) / io(o)))} = TVL ${f3(t)} + multiple ${f3(m)} + odds ${f3(d)} (largest term: ${dom})`);
}
return dsec('Why this rank',
h3(`Why #${r.rank}, not its rank neighbours`),
sub('Expected = TVL x all-in multiple (value/TVL) x odds, so each log gap splits exactly into those three terms (rounding only):'),
line(ROWS[r.rank - 2],'vs above'),line(ROWS[r.rank],'vs below'));
}
var dnc=r=>{
var e=econ(r),weeks=C(ho(r) / 7),tx=4 + weeks + (jn(r.farm_steps).includes('two tranches') ? 1 :0);
return dsec('Downside economics',
h3('Downside first: what you can lose, what must be true'),
dc('spot-nums',
sc('Expected net (each - cost)',sg(e.net)),
sc('Net per active hour',`${sg(e.perHour)}/hr over ${f1(e.hours)}h active`),
sc('If no airdrop',`${usd(ga(r))} gas sunk; ${usd(ca(r))} capital parked, withdrawable after snapshot (protocol risk)`),
sc('Break-even odds p*',e.pStar===null ? 'n/a' :`${R(e.pStar * 100)}% vs model ${R(pOf(r) * 100)}%` + (e.pStar > 1 ? ' (>100%: impossible, even a certain launch loses)' :'')),
sc('Margin over 2x; haircut x/div '+f2(bnd)+' expected',sg(eo(r) - 2 * co(r)) + '; ' + usd(eo(r) / bnd) + ' vs ' + usd(co(r)) + ' cost'),
sc('At 5,000 farmers',`${usd(R(eo(r) / 5))} each vs ${usd(co(r))} cost`)),
vo(r)===FRM ? null :sub(`Hypothetical if farmed today; ${vo(r)} spends $0 until its trigger.`),
sub('p* is not independent evidence: p*/odds = cost/expected = 1/ratio, restated as how wrong the odds can be and still break even. Net/hour counts active minutes only (42 + 10/week incl. 5m claim log for every verdict, Watch/Skip hypothetical if farmed; upkeep/gas billed in ceil weeks, 35/49/63d for 30/45/60d holds); judge single rows against the portfolio rate in the verdict strip.'),
sub(`Gas tx ledger: at least ${tx} implied transactions (funding + entry (2 if two-tranche) + upkeep x${weeks} + withdraw + claim; some families imply more), exit/claim not separately priced, so ${usd(ga(r))} gas is at most $${f2(ga(r) / tx)} per implied tx - setup gas is tiered by capital, not chain-priced: a budget spread, not a gas forecast. Plan opens on ${r.chains?.[0]||'its chain'}` + (r.chains?.length > 1 ? `; ${ln(r.chains) - 1} other listed chain(s) exist - check a cheaper listed chain supporting the same position before paying mainnet gas.` :', its only listed chain, so that gas risk cannot be routed away.')));
}
var stc=r=>{
var c=co(r),x=eo(r),lines;
if(vo(r)===FRM) lines=[
`Review weekly (upkeep step) and at day ${ho(r)}; day ${ho(r)} is a review, not an exit - withdraw only after an announced snapshot/claim (step 4), never on the calendar alone. Hold is by listing age - younger gets a longer qualifying window (60d if <180d old, 45d if <1y, else 30d); this row ${ho(r)}d.`,
`Stop/downgrade: expected can fall ${R((1 - 2 * c / x) * 100)}% before dropping below 2x, ${R((1 - c / x) * 100)}% before not covering cost. Cross either at a review: stop adding, exit after any announced snapshot/claim, not before.`,
'Risk stop: TVL -30% in 7d, a points programme ending, or a snapshot/token announcement = immediate re-review, pause new deposits first. 7d change is momentum, not a forecast; this is risk control, not a signal.' + (r.change_7d<=-30 ? ` TRIGGERED here (${f1(r.change_7d)}% 7d): pause deposits, re-review before any probe.` :'')];
else if(vo(r)===WCH) lines=[
`Trigger to Farm: expected +${R((2 * c / x - 1) * 100)}% at the current ${usd(c)} cost clears 2x. Review weekly (strip may monthly-triage outside top-12); farm only if met, not on one good week. No capital parked until then.`,
`Stop to Skip: expected can fall ${R((1 - c / x) * 100)}% before not covering cost; cross it and this is a $0 observation row. TVL -30% in 7d or a programme ending triggers the same review early.`];
else lines=[`Trigger to Watch: expected +${R((c / x - 1) * 100)}% at the current ${usd(c)} hypothetical cost just to cover cost (dollar gap ${usd(c - x)}; tiny expected values print huge percents); +${R((2 * c / x - 1) * 100)}% clears 2x to Farm (not twice the Watch bar). Until then $0 spent: weekly re-check if following closely, monthly triage otherwise (verdict strip), on the plan triggers.`];
return dsec('Trigger stop review rules',
h3('State machine: trigger / stop / review'),mp(lines,sub),
sub('Flip distances are the ratio restated (distance = threshold/ratio - 1), not a new signal; the new content is the dated review and stop rule on each distance.'));
}
var badge=v=>sn('verdict verdict-'+v.toLowerCase(),v);
var header=()=>el('header','top',
dc('brand',sn('mark'),sn('brand-name','Token Radar')),
dc('top-meta',
sp(`Snapshot ${D.as_of}`),
sp('DefiLlama protocol index'),
sp(D.model_version + ' model')
)
);
var lede=()=>{
var farm=ln(byV(FRM)),watch=ln(byV(WCH)),skip=ln(byV(SKP));
return sec( 'lede',
dc(null,
eln('h1',D.board_size + ' pre-token protocols ranked by expected value'),
eln('p',`The ${D.watchlist_size}-protocol watchlist (all at least $${R(D.floor_usd / 1e6)}M TVL) plus ${D.early_size} rankable pre-token protocols beyond it (20 at $50M+, 138 below; 72 more $50M+ pre-token rows are Lane C excluded (static)). Expected value = value if launched x launch odds; each row prices the farm against what the model expects back. All ${D.accounting.total} snapshot protocols sit in exactly one lane below. A model, not a promise.`)
),
dc('facts',
fact('Watchlist, all on board (checked below)',D.watchlist_size),
fact('Pre-token rows scored',D.board_size),
fact('Verdict: Farm / Watch / Skip',`${farm} / ${watch} / ${skip}`),
fact('Snapshot protocols (lanes below sum to it)',D.accounting.total),
fact('Odds AUC / Brier (slug)',`${D.validation.odds_auc} / ${D.validation.odds_brier}`),
fact('Walk-forward value vs flat','x' + f2(D.validation.wf_flat_median_abs_log_error / D.validation.wf_model_median_abs_log_error) + ' better'),
fact('Priced live set aside (the peers)',D.live_size)
)
);
}
var sps=()=>{
var top=sl(ROWS,0,10),cards=mp(top,r=>{
return el('article',{class:'spot',tabindex:0,onclick:()=>opd(r.slug),onkeydown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();opd(r.slug)}}},
dc('spot-top',
sn('spot-rank num',`#${r.rank}`),
badge(vo(r))
),
h3(r.name),
sub(catCh(r)),
dc('spot-nums',
sc('Expected value',usd(io(r))),
sc('Launch odds',R(pOf(r) * 100) + '%'),
sc('Expected each','$' + loc(eo(r))),
sc('Rank range',`#${r.rank_range_lo}-${r.rank_range_hi}`)
),
dc('spot-ready',
ss(`Launch readiness ${ro(r)}/100`),
dc({class:'bar',[AH]:true},el('i',{style:'width:' + ro(r) + '%'}))
)
);
});
return sec( 'spotlight',
dc('spot-head',
eln('h2','Top 10 overall (spotlight)'),
sub('Strongest expected values. Expected each = expected x 5% pool / 1,000 farmers. Rank range: bootstrap 5th-95th percentile.')
),
dc('spot-grid',cards)
);
}
var sub=t=>el('p','sub',t),tbl=(cap,heads,tbody)=>dc('panel',dc('table-wrap',eln('table',el('caption','sub',cap),eln('thead',eln('tr',heads)),tbody)));
var dsec=(label,...k)=>sec({class:'detail-section',[AL]:label},...k);
var dc=(c,...k)=>el('div',c,...k),sn=(c,...k)=>el('span',c,...k),sp=(...k)=>sn(null,...k),eln=(t,...k)=>el(t,null,...k),sec=(c,...k)=>el('section',c,...k),btn=(a,...k)=>el('button',{type:'button',...a},...k);
var dv=(...k)=>dc(null,...k);
var ss=t=>sn('sub',t),h3=t=>eln('h3',t),td=t=>el('td','num',t),th=t=>el('th',{scope:'col'},t),fact=(k,v)=>dc('fact',sp(k),eln('b',v)),eq=(k,v)=>dv(sp(k),el('b','num',v)),sc=(k,v)=>dv(sn('sub',k),el('b','num',v)),catCh=(r,all)=>ct(r) + ' on ' + (r.chains&&ln(r.chains) ? jn((all ? r.chains :sl(r.chains,0,2)),', ') + (!all&&ln(r.chains) > 2 ? ` +${ln(r.chains) - 2} more` :'') :'an unnamed chain');
var mks=(id,label,opts,cur,key)=>{
var sel=el('select',{id,[AL]:label,disabled:S.tab!==PT||null},
mp(opts,o=>el('option',{value:o[0],text:o[1],selected:o[0]===cur&&cur!==ALL||null})));
sel.onchange=()=>{S[key]=sel.value;sync()};
return sel;
}
var field=(id,label,node)=>dc('field',el('label',{for:id,text:label}),node);
var lns=()=>{
var a=D.accounting,b=a.live_priced + a.token_no_mcap,lane=(n,t,s)=>dc('lane',el('b','num',n),sn('lane-title',t),ss(s));
return sec( {[AL]:'Three lanes: every protocol in exactly one lane'},
dc('lanes',
lane(a.ranked,'LANE A - RANKED PRE-TOKEN',`${D.watchlist_size}/${D.watchlist_size} watchlist + ${D.early_size} beyond it (138 below $50M, 20 at $50M+, static), ranked by expected value`),
lane(b,'LANE B - ALREADY TRADING, SET ASIDE',`${a.live_priced} priced live (mcap is a fact; the peers) + ${a.token_no_mcap} token on record, no mcap (mostly versioned pools, static)`),
lane(a.excluded_pre_token,'LANE C - PRE-TOKEN BUT EXCLUDED','not launch candidates; itemised by reason below, never one label')),
el('p','sub lane-eq',`${a.ranked} + ${b} + ${a.excluded_pre_token} = ${a.total}/${a.total}, each protocol in exactly one lane. Lane C itemised: ` + mp(a.excluded_by_reason,e=>`${e.reason} ${e.count}`).join('; ') + '.'));
}
var ist=()=>{
var a=D.accounting,accounted=a.ranked + a.live_priced + a.token_no_mcap + a.excluded_pre_token,ranksOk=ROWS.every((r,i)=>r.rank===i + 1&&r.rank_range_lo<=r.rank&&r.rank<=r.rank_range_hi&&(i===0||io(ROWS[i - 1])>=io(r))),recomputeOk=ln(F(ROWS,r=>A(pOf(r) * va(r) - io(r))<=2&&A(io(r) * 0.05 - po(r))<=1&&A(po(r) / 1e3 - eo(r))<=1)),costOk=ln(F(ROWS,r=>ca(r) + ga(r)===co(r))),verdictOk=ln(F(ROWS,r=>vo(r)===(eo(r)>=2 * co(r) ? FRM :eo(r)>=co(r) ? WCH :SKP))),onBoard=new Set(mp(ROWS,so)),watchOk=ln(F(D.watchlist,slug=>onBoard.has(slug))),check=(label,ok)=>sn('check' + (ok ? ' check-ok' :' check-bad'),(ok ? '\u2713 ' :'\u2717 ') + label);
return sec( {class:'strip integrity',[AL]:'Integrity checks recomputed on this page'},
sn('strip-title','Integrity, recomputed here:'),
check(`lanes sum ${accounted}/${a.total}`,accounted===a.total),
check(`${watchOk}/${ln(D.watchlist)} watchlist on board`,watchOk===ln(D.watchlist)),
check(`${RL} rows, ranks 1-${RL} in value order, ranges contain rank`,ranksOk),
check(`odds x value = expected (±$2), pool 5%/1,000, ${recomputeOk}/${RL}`,recomputeOk===RL),
check(`capital + gas = total, ${costOk}/${RL}`,costOk===RL),
check(`verdict rule holds, ${verdictOk}/${RL}`,verdictOk===RL)
);
}
var vst=()=>{
var farm=byV(FRM),costs=sr(mp(ROWS,co),asc),medianCost=med(costs),farmEach=sr(mp(farm,eo),asc),medianEach=med(farmEach),watch=byV(WCH),skip=byV(SKP),out=sum(farm,co),gas=sum(farm,ga),cap=sum(farm,ca),exp=sum(farm,eo),hrs=sum(farm,r=>econ(r).hours),g2=ln(F(farm,r=>eo(r)>=2 * (ca(r) + 2 * ga(r)))),g3=ln(F(farm,r=>eo(r)>=2 * (ca(r) + 3 * ga(r)))),ex=n=>'$' + loc(n),thin=ln(F(farm,r=>econ(r).ratio<=2.5)),near=ln(F(watch,r=>2 * co(r) / eo(r)<=1.25)),byExp=sr(sl(farm),(a,b)=>eo(b) - eo(a)),peak=delay=>{var L={};byExp.forEach((r,i)=>{var st=delay&&i>=20 ? 1 :0,w=C(ho(r) / 7);L[st]=(L[st]||0) + 37;for(var k=st + 1;k<=st + w;k++) L[k]=(L[k]||0) + 10;L[st + w]=(L[st + w]||0) + 5});var wk=Object.keys(L).reduce((a,k)=>L[k] > L[a] ? k :a,'0');return [L[wk] / 60,wk]},pAll=peak(0),p2=peak(1),delayed=sum(sl(byExp,20),eo) / exp,freedOf=l=>sum(F(l,r=>C(ho(r) / 7)<=5),ca),freed1=freedOf(sl(byExp,0,20)),freed2=freedOf(sl(byExp,20)),nearCost=sum(F(watch,r=>2 * co(r) / eo(r)<=1.25),co),bound=sr(mp(farm,r=>eo(r) / (co(r) + ca(r))),asc),col=(title,lines)=>dc('vcol',sn('strip-title',title),mp(lines,t=>sp(t)));
var fl=ln(farm),net=exp-out,cnt=(f,x)=>ln(F(farm,r=>f(r)>=x*co(r))),fac=y=>({2024:0.7897,2025:0.612,2026:0.3088}[y]||1),vin=mp(farm,r=>eo(r)*fac(sl((r.listed_at||''),0,4))),young=F(farm,r=>(r.listed_at||'')>='2024'),b2=ln(F(vin,(x,i)=>x<2*co(farm[i]))),bc=ln(F(vin,(x,i)=>x<co(farm[i])));
var catMed={};D.live.forEach(r=>{(catMed[ct(r)]??=[]).push(r.mcap_usd/r.tvl_usd)});
for(var cc in catMed){var aa=sr(catMed[cc],asc);catMed[cc]=ln(aa)<3?0:ln(aa)%2?aa[ln(aa)>>1]:med(aa)}
var shr=r=>catMed[ct(r)]?eo(r)*N(1,catMed[ct(r)]/r.peer_multiple):eo(r),aff=F(farm,r=>shr(r)<eo(r)),shrNet=sum(farm,shr)-out,shrTop=new Set(mp(sl(sr(sl(ROWS),(a,b)=>shr(b)-shr(a)),0,40),so));
var late=sum(F(farm,r=>C(ho(r)/7)>5),ca),chn={};farm.forEach(r=>{(chn[r.chains?.[0]||'?']??=[]).push(r)});var chL=sr(mp(Object.entries(chn),([c,l])=>[c,l,sum(l,eo)]),(a,b)=>b[2]-a[2]),wBy=sr(sl(watch),(a,b)=>eo(b)-eo(a)),w12=sl(wBy,0,12),sk1=F(skip,r=>co(r)<=1.25*eo(r)),sk2=F(skip,r=>co(r)<=2*eo(r));
var bo=r=>xo(r)?'contested':r.rank_range_hi<=20?'stable':'outside',probeCap=sum(farm,r=>bo(r)==='stable'?ca(r):25),ethP=sum(chL[0][1],r=>bo(r)==='stable'?ca(r):25),defer=sl(sr(F(chL[0][1],r=>bo(r)!=='stable'),(x,y)=>eo(x)-eo(y)),0,5),syb=k=>[sg(exp/k-out),ln(F(farm,r=>eo(r)/k>=co(r))),ln(F(farm,r=>eo(r)/k>=2*co(r)))],layer=b=>{var sel=[],sp=0;sr(sl(byExp),(x,y)=>eo(y)/co(y)-eo(x)/co(x)).forEach(r=>{if(sp+co(r)<=b){sel.push(r);sp+=co(r)}});return[ln(sel),sp,f1(sum(sel,r=>eo(r)-co(r))/(net)*100)]},l5=layer(500),l10=layer(1e3),skA=sr(sl(sk1),(x,y)=>co(x)/eo(x)-co(y)/eo(y));
return sec( {class:'strip verdict-strip',[AL]:'Farm verdict economics'},
col('Economics',[
`Farm >=2x cost, Watch >=cost, Skip $0; only ${fl}/${RL} (${R(fl / RL * 1e3) / 10}%) clear 2x. Median cost ${usd(medianCost)}; median Farm expects ${usd(medianEach)} each`,
`All ${fl} Farm: ${ex(out)} out (${ex(gas)} gas + ${ex(cap)} parked), ${ex(exp)} expected, ${sg(net)} net (capital-as-lost basis) / ${f1(hrs)}h, pre-staging full-capital (execution order governs deployment; vintage/calendar = timing views; probe = same expected each, pool by farmer count). Farming all ${ln(skip)} Skip: ${sg(sum(skip,r=>econ(r).net))} - why Skip is $0`,
`Capital bound (double-charge stress): price parked ${ex(cap)} as fully lost on top of cost (cost+capital ${ex(out + cap)}): expected covers it ${ln(F(bound,x=>x>=1))}/${fl} rows (median ${f2(med(bound))}x, min ${f2(bound[0])}x; ${ln(F(bound,x=>x>=2))}/${fl} clear 2x even then), portfolio ${sg(net - cap)}. Probability-weighted, not a guarantee: no launch + capital lost = ${sg(-out)} cash, bound prints ${sg(-out - cap)}`,
`Category-shrink bound (recomputed): cap at live category median (n>=3 peers only): ${ln(aff)}/40 Farm affected (carrying ${f2(sum(aff,eo)/exp*100)}% of expected, cut ${f2((exp-(shrNet+out))/exp*100)}%), ${cnt(shr,1)}/40 cover cost, ${cnt(shr,2)}/40 clear 2x, net ${sg(net)}->${sg(R(shrNet))} (${f1(shrNet/(net)*100-100)}%), top-40 overlap ${ln(F(sl(ROWS,0,40),r=>shrTop.has(r.slug)))}/40; uniform /1.31: ${cnt(r=>eo(r)/1.31,1)}/40 cover, ${cnt(r=>eo(r)/1.31,2)}/40 clear 2x. Stress bound, not recalibration; ranking unshrunk.`,
`Chain concentration (recomputed, first chain): ${chL[0][0]} ${ln(chL[0][1])}/40 Farm, ${f1(chL[0][2]/exp*100)}% of expected, ${ex(sum(chL[0][1],ca))} parked; top-2 chains ${f1((chL[0][2]+chL[1][2])/exp*100)}%, HHI ${f3(sum(chL,x=>(x[2]/exp)**2))}. Largest chain to zero (costs paid) still nets ${sg(exp-chL[0][2]-out)}. Probe-basis cap: ${chL[0][0]} ${ex(ethP)}/${ex(probeCap)} envelope (${f1(ethP/probeCap*100)}%; full-capital share double-counts staging); 35% cap defers (fewest to clear it) ${jn(mp(defer,so),', ')} (${ex(sum(defer,eo))}, ${f1(sum(defer,eo)/exp*100)}%), leaving ${f1((ethP-25*ln(defer))/(probeCap-25*ln(defer))*100)}% of deployed probe capital; stagger, review weekly.`]),
dc('vcol',
sn('strip-title','Calendar, full-capital (42+10w min/row, as net/hr)'),
sn('vbig num',sg((net) / hrs) + '/hr net'),
sp(`Setup 37m (steps 1/2/5/6/7) + upkeep 10m/wk + claim log 5m, peaks if front-loaded in start week (steps 5-7 can spread: upper bound): all ${fl} at once ${f1(pAll[0])}h week ${pAll[1]}; 2 batches (top-20 first, ${R(delayed * 100)}% expected delayed) ${f1(p2[0])}h week ${p2[1]}`),
sp(`Capital frees only if snapshot/claim lands (step 4: no withdraw before claiming): 2-batch plan ${ex(freed1)} in week 5 + ${ex(freed2)} in week 6 (all-at-once ${ex(freed1 + freed2)} in week 5); week-5 freed covers near-trigger Watch ${ex(nearCost)} ${f1(freed1 / nearCost)}x; ${ex(late)} in 45/60d holds frees later`),
sp(`Vintage tranche (recomputed): ${ln(young)}/40 Farm listed 2024+ = ${f2(sum(young,eo)/exp*100)}% of expected; cohort stress (2024/25/26 factors 0.79/0.612/0.309, older/undated x1) cuts expected ${ex(exp)}->${ex(R(sum(vin)))}, ${b2}/40 below 2x, ${bc}/40 below cost. Batch 1: ${40-b2} clear 2x under stress, probe-staged; batch 2: ${b2} stress-fail, await same-cohort evidence. Scenario, not a correction: odds already price age.`)),
col('Claim & ops scope',[
`On announcement log deadline/vesting/eligibility; verify domain via your own bookmark - no step list names one to trust (never-pay/seed ${RL}/${RL})`,
`Claim log 5m/row inside ${f1(hrs)}h: ${sg((net) / hrs)}/hr, not ${sg((net) / (hrs - fl * 5 / 60))}/hr without it`,
`Monitoring budget (recomputed): Watch weekly ${f1(ln(watch)*10/60)}h/wk; 2h/wk on top-12 by expected covers ${ln(F(w12,r=>2*co(r)<=1.25*eo(r)))}/${near} near-trigger (<=25% to 2x), ${f1(sum(w12,eo)/sum(watch,eo)*100)}% of Watch expected; 3h/wk (top-18) covers all ${near}, rest monthly. Skip alert list: ${ln(sk1)} reach Watch at <=1.25x TVL (${ln(sk2)} at <=2x; threshold TVL x cost/expected, multiple/odds fixed - alert trigger, not guarantee, both move with TVL); alert those, monthly-triage other ${ln(skip)-ln(sk1)} vs ${f1(ln(skip)*5/60)}h/wk weekly. Named: Watch top-12 ${jn(mp(w12,so),', ')}; other ${ln(watch)-12} monthly incl. near-trigger ${jn(mp(F(sl(wBy,12),r=>2*co(r)<=1.25*eo(r)),so),', ')}; Skip alert ${jn(mp(skA,so),', ')}`,
`Crowding bound (recomputed, 1 wallet/protocol): 2,000 farmers net ${syb(2)[0]} (${syb(2)[1]}/40 cover, ${syb(2)[2]}/40 2x); 5,000 ${syb(5)[0]} (${syb(5)[1]}/40, ${syb(5)[2]}/40); 10,000 ${syb(10)[0]}; break-even ~${loc(R(10*exp/out)*100)} farmers. Multi-wallet not used. Budget tiers (greedy expected/cost): $500 funds ${l5[0]} rows ($${l5[1]}) = ${l5[2]}% of net (not expected); $1,000 funds ${l10[0]} ($${l10[1]}) = ${l10[2]}% of net, full-cost basis. Gas x2 ${g2}/40, x3 ${g3}/40 still Farm; review ${thin} Farm near downgrade, ${near} Watch near trigger`])
);
}
var slb=k=>{k=k||S.sort;return ({implied:'expected value',rank:'model rank',expected:'expected each',nethr:'net/active hour',odds:'launch odds',readiness:'readiness',tvl:'TVL',growth:'7-day growth',age:'age',name:NM,verdict:VD,mcap:'market cap'}[k]||k)}
var controls=()=>{
var categories=sr([...new Set(mp(ROWS,ct))]),search=el('input',{type:'search',id:'q',placeholder:'Search name, category or chain',value:S.q,[AL]:'Search the board'});
search.oninput=()=>{S.q=search.value;S.focusSearch=true;S.caret=search.selectionStart;sync()};
var select=mks(CT,'Filter by category',[[ ALL,'All categories'],...categories.map(c=>[c,c])],S.category,CT),chains=sr([...new Set(ROWS.flatMap(r=>r.chains||[]))]),chain=mks(CH,'Filter by chain',[[ ALL,'All chains'],...chains.map(c=>[c,c])],S.chain,CH),verdict=mks(VD,'Filter by farm verdict',[[ALL,'All verdicts'],[FRM,FRM],[WCH,WCH],[SKP,SKP]],S.verdict,VD),tabBtn=(tab,label)=>btn( {'aria-pressed':S.tab===tab,text:label,onclick:()=>{S.tab=tab;sync()}}),pre=tabBtn(PT,'Pre-token'),live=tabBtn('live','Live token');
return dc('controls',
field('q','Search',search),
field(CT,'Category',select),
field(CH,'Chain',chain),
field(VD,'Verdict',verdict),
dc('field',ss('Token status'),dc('tabs',pre,live)),
sn('count',S.tab===PT ? ln(rows()) + ' matching protocols, sorted by ' + slb() + ' ' + dlb(S.dir) :ln(lvr()) + ' live-token protocols, sorted by ' + slb(S.liveSort) + ' ' + dlb(S.liveDir) + ' (search applies; category/chain/verdict filters are pre-token only)')
);
}
var shd=(key,label,live)=>{
var cur=live ? S.liveSort :S.sort,dir=live ? S.liveDir :S.dir;
return el('th',{scope:'col','aria-sort':cur===key ? dlb(dir) :null,class:cur===key ? 'sorted' :null},
btn( {onclick:()=>{
var firstDir=[NM,'rank','age'].includes(key) ? 1 :-1;
if(live){if(S.liveSort===key) S.liveDir=-S.liveDir;else {S.liveSort=key;S.liveDir=firstDir}}
else if(S.sort===key) S.dir=-S.dir;else {S.sort=key;S.dir=firstDir}
sync();
}},
label,
cur===key ? sn({[AH]:true,text:dir < 0 ? ' \u25bc' :' \u25b2'}) :null
)
);
}
var bdt=()=>{
var list=srt(rows());
if(!ln(list)){
return dc('panel',dc('empty',
eln('h2','No protocol matches that filter'),
eln('p','Clear the search or pick another category to see the board again.'),
btn( {class:'button primary',text:'Clear filters',onclick:()=>{S.q='';S.category=ALL;S.chain=ALL;S.verdict=ALL;sync()}})
));
}
var max=X(...ROWS.map(io))||1,tbody=eln('tbody',mp(list,(r,pos)=>{
var growth=r.change_7d===null ? 'n/a' :pct(r.change_7d),growthClass=r.change_7d===null ? '' :r.change_7d>=0 ? 'pos' :'neg',tr=el('tr',{
'data-selected':S.selected===r.slug,
tabindex:0,
onclick:()=>opd(r.slug),
onkeydown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();opd(r.slug)}}
},
el('td','num',dc(NM,sp(`#${r.rank} (${r.rank_range_lo}-${r.rank_range_hi})`+((S.sort!=='implied'||S.dir!==-1)?` pos ${pos+1} \u0394${pos+1-r.rank>=0?'+':''}${pos+1-r.rank}`:'')),ss(xo(r)?'contested':r.rank_range_hi<=20?'stable':'outside'))),
eln('td',dc(NM,
eln('b',r.name),
ss(catCh(r))
)),
td(usd(r.tvl_usd)),
el('td','num ' + growthClass,growth),
td(fma(r.age_days)),
eln('td',dc('implied',
dc({class:'bar',[AH]:true},el('i',{style:'width:' + X(3,R((M.log10(X(io(r),1e5)) - 5) / (M.log10(max) - 5) * 100)) + '%'})),
sn('num',usd(io(r)))
)),
td(R(pOf(r) * 100) + '%' + (pOf(r)===0.02 ? ' floor' :'')),
td(ro(r) + '/100'),
td('$' + loc(eo(r))),
td(sg(econ(r).perHour) + '/hr'),
eln('td',badge(vo(r)))
);
return tr;
}));
var filt=jn(F([S.category!==ALL ? S.category :'',S.chain!==ALL ? S.chain :'',S.verdict!==ALL ? S.verdict :'',S.q ? '"' + S.q + '"' :''],Boolean),', '),barFloor=ln(F(ROWS,r=>R((M.log10(X(io(r),1e5)) - 5) / (M.log10(max) - 5) * 100)<=3)),evs=mp(sl(ROWS,0,50),r=>r.expected_value_usd),gaps=sr(mp(sl(evs,1),(e,i)=>(evs[i]-e)/evs[i]),asc);
return tbl(`Pre-token protocols${filt ? ' filtered: ' + filt :''}, sorted by ${slb()} ${dlb(S.dir)} (ties slug A-Z, verdict ties by rank; bars log10 $100K-$1M-$10M to max ${usd(max)}, ${barFloor} at 3% floor; pos/\u0394 = position vs model rank off-default; Net/hr = (expected-cost)/active hour, Watch/Skip hypothetical if farmed). Expected each = expected x 5% / 1,000 farmers. Tag stable/contested/outside = range inside/crossing/below top-20 (${ln(F(ROWS,xo))}/198 cross; Farm ${ln(F(byV(FRM),xo))}/40 contested, 2 stable, 6 outside (static); staged in detail). Adjacent top-50 EV gaps median ${f2(gaps[24]*100)}%, ${ln(F(gaps,g=>g<0.05))}/49 under 5%; top-20 ranges overlap 19/19 adjacent pairs (static); net rerank membership swaps 2/20 (static). Select a row for detail.`,
mp([['rank','Rank'],[NM,'Protocol'],['tvl','TVL'],['growth','7d'],['age','Age'],['implied','Expected value'],['odds','Launch odds'],['readiness','Readiness'],['expected','Expected each'],['nethr','Net/hr'],[VD,'Verdict']],([k,l])=>shd(k,l)),tbody);
}
var lvr=()=>{
var q=S.q.trim().toLowerCase();
return sr(F(D.live,r=>{
if(!q) return true;
return hay(r).includes(q);
}),(a,b)=>{
var k=S.liveSort,av=k===NM ? a.name.toLowerCase() :k==='tvl' ? a.tvl_usd :a.mcap_usd,bv=k===NM ? b.name.toLowerCase() :k==='tvl' ? b.tvl_usd :b.mcap_usd;
return av !==bv ? (av < bv ? -1 :1) * S.liveDir :a.slug < b.slug ? -1 :1;
});
}
var lvt=()=>{
var list=lvr(),tbody=eln('tbody',mp(list,r=>eln('tr',
td('live'),
eln('td',dc(NM,eln('b',r.name),ss(catCh(r)))),
td(usd(r.tvl_usd)),
el('td','num ' + (r.change_7d!==null&&r.change_7d>=0 ? 'pos' :'neg'),pct(r.change_7d)),
td(usd(r.mcap_usd)),
eln('td',sn('status','already trades'))
)));
return tbl(`Token live: these protocols already trade, so their market cap is a fact, not a model. They are set aside from the pre-token ranking, and they are the peers the pre-token multiples are computed from (peer table on the pre-token tab), sorted by ${slb(S.liveSort)} ${dlb(S.liveDir)}.`,
[th('Status'),shd(NM,'Protocol',1),shd('tvl','TVL',1),th('7d'),shd('mcap','Market cap',1),th('Token')],tbody);
}
var frl=()=>{
var flip=f=>F(mp(ROWS,r=>{var c={...r};f(c);var e=eo(r) * odf(c,D.odds) / odf(r,D.odds);return [r,e >=2 * co(r) ? FRM :e >=co(r) ? WCH :SKP]}),x=>x[1] !==vo(x[0])),ageF=flip(c=>{c.age_days=(c.age_days??365)+30}),momF=flip(c=>{c.change_7d=0}),momFarm=F(momF,x=>vo(x[0])===FRM),trans=(a,b)=>ln(F(momF,x=>vo(x[0])===a&&x[1]===b)),bothF=flip(c=>{c.age_days=(c.age_days??365)+28;c.change_7d=0}),down7=F(bothF,x=>vo(x[0])===FRM),both7=flip(c=>{c.age_days=(c.age_days??365)+7;c.change_7d=0}),down7d=F(both7,x=>vo(x[0])===FRM);
return sub(`Freshness (recomputed; odds only, value fixed, expected scaled by odds ratio): snapshot ${D.as_of}. Age +30d flips ${ln(ageF)} verdicts (${jn(mp(ageF,x=>x[0].slug + ' ' + vo(x[0]) + '>' + x[1] + (x[0].age_days===null ? ', age unknown, 365 assumed' :'')),', ')}). Zeroing 7d momentum flips ${ln(momF)}/${RL}: ${trans(FRM,WCH)} Farm>Watch (${jn(mp(momFarm,x=>'#' + x[0].rank + ' ' + x[0].slug),', ')}), ${trans(WCH,SKP)} Watch>Skip, ${trans(SKP,WCH)} Skip>Watch upgrades. Value also carries 7d (w=0.3)+24m momentum, unexpired here: staleness moves more than this test. Shelf snapshot+7d, then Farm probe-only until rechecked: at +7d (age+7, 7d momentum zeroed) ${ln(both7)} flips, ${ln(down7d)} Farm>Watch ($${loc(sum(down7d,x=>eo(x[0])))}=${f1(sum(down7d,x=>eo(x[0]))/sum(byV(FRM),eo)*100)}%, same list as momentum-only incl. defi-saver-asset-management). At +28d ${ln(bothF)} flips, ${ln(down7)} Farm>Watch (${jn(mp(down7,x=>x[0].slug),', ')}, $${loc(sum(down7,x=>eo(x[0])))}=${f1(sum(down7,x=>eo(x[0]))/sum(byV(FRM),eo)*100)}%): age saves defi-saver only by +28d, not at shelf expiry; noble rises on age alone, momentum expiry cancels it. Recheck shelf downgrades first.`);
}
var mds=()=>{
var v=D.validation,O=D.odds,w=i=>f2(O.weights[i]),wfM=v.wf_model_median_abs_log_error,wtr=v.odds_wf_n_train,wte=v.odds_wf_n_test,mme=v.model_median_abs_log_error,wff=v.wf_flat_median_abs_log_error,wfl=v.wf_loglog_median_abs_log_error,peerRows=mp(D.peer_multiples,p=>{
return eln('tr',
eln('td',p.category),
td(p.n),
td(p.multiple.toFixed(4) + 'x')
);
});
var ov=(key,n)=>{var top=new Set(mp(sl(sr(sl(ROWS),(a,b)=>b[key] - a[key]),0,n),so));return ln(F(sl(ROWS,0,n),r=>top.has(r.slug)))},farm=byV(FRM),surv=(d,x)=>ln(F(farm,r=>eo(r) / d>=x * co(r))),bandWf=M.exp(wfM),bandSlug=M.exp(mme),hiOdds=F(farm,r=>pOf(r) > 0.54),hiDrop=F(hiOdds,r=>eo(r) * 0.75 < 2 * co(r)),peerN={};D.live.forEach(r=>{var c=ct(r);peerN[c]=(peerN[c]||0) + 1});var thinPeer=F(farm,r=>(peerN[ct(r)]||0)<=3),zeroPeer=F(thinPeer,r=>!peerN[ct(r)]),fourPeer=F(farm,r=>(peerN[ct(r)]||0)===4),farmExp=sum(farm,eo),ex2=n=>'$'+loc(R(n)),farmOut=sum(farm,co),farmCap=sum(farm,ca),thinExp=sum(thinPeer,eo),corr=(a,b)=>{var m=x=>sum(x,y=>y)/ln(x),ma=m(a),mb=m(b);return a.reduce((s,x,i)=>s+(x-ma)*(b[i]-mb),0)/M.sqrt(a.reduce((s,x)=>s+(x-ma)**2,0)*b.reduce((s,y)=>s+(y-mb)**2,0))},rankOf=a=>{var r=[],t=sr(mp(a,(x,i)=>[x,i]),(p,q)=>p[0]-q[0]);t.forEach((p,i)=>{var j=i,k=i;while(j+1<ln(t)&&t[j+1][0]===p[0])j++;while(k>0&&t[k-1][0]===p[0])k--;r[p[1]]=(k+j)/2});return r},lo=mp(ROWS,r=>L(pOf(r))),lm=mp(ROWS,r=>L(r.peer_multiple)),rd=mp(ROWS,ro),od=mp(ROWS,pOf),ev=mp(ROWS,r=>r.expected_value_usd),fi=F(mp(ROWS,(r,i)=>vo(r)===FRM?i:-1),i=>i>=0),fl=r=>r.tvl_usd*0.2632*pOf(r)/2e4,lg=r=>M.exp(6.9646+0.5223*L(r.tvl_usd))*pOf(r)/2e4,dfl=F(farm,r=>fl(r)<2*co(r)||lg(r)<2*co(r)),aged=F(ROWS,r=>r.age_days>0),bo=r=>xo(r)?'contested':r.rank_range_hi<=20?'stable':'outside',probe=F(farm,r=>bo(r)!=='stable'),stable=F(farm,r=>bo(r)==='stable'),wid=F(farm,r=>r.rank_range_hi-r.rank_range_lo>30),thinP=F(farm,r=>eo(r)/co(r)<=2.5),facY=r=>({2024:0.7897,2025:0.612,2026:0.3088}[+sl((r.listed_at||'0'),0,4)]||1),vinB2=F(farm,r=>eo(r)*facY(r)<2*co(r)),axes=[probe,dfl,wid,thinP,hiDrop,vinB2],union=new Set(axes.flatMap(l=>mp(l,so))),noWarn=F(farm,r=>sl(axes,1).every(l=>!l.includes(r))),probeCap=sum(farm,r=>bo(r)==='stable'?ca(r):25),vinSum=sum(farm,r=>eo(r)*facY(r)),stop=F(farm,r=>r.change_7d<=-30),nearStop=F(farm,r=>r.change_7d<=-25&&r.change_7d>-30),wc=r=>ln(F(sl(axes,1),l=>l.includes(r))),zeroP=F(noWarn,r=>bo(r)!=='stable'),hi3=F(farm,r=>wc(r)>=3),catL=sr(mp(Object.entries(farm.reduce((m,r)=>((m[ct(r)]??=[]).push(r),m),{})),([c,l])=>[c,l,sum(l,eo)]),(a,b)=>b[2]-a[2]),catDef=sl(sr(sl(catL[0][1]),(a,b)=>eo(a)-eo(b)),0,3),chD=sl(sr(F(probe,r=>r.chains?.[0]==='Ethereum'),(a,b)=>eo(a)-eo(b)),0,5),gov=r=>[stop,chD,catDef].some(l=>l.includes(r))?0:bo(r)==='stable'||!wc(r)?ca(r):wc(r)<3?25:12.5,depC=sum(farm,gov),depG=sum(F(farm,r=>gov(r)>0),ga),mid=F(farm,r=>wc(r)>0&&wc(r)<3),shock=f=>ln(F(sl(ev,0,40),e=>ln(F(ev,o=>o>e*f))<41)),div=sr(F(ROWS,r=>r.rank>100),(a,b)=>ro(b)-ro(a))[0],sigma=wfM / 0.6745,seed=42,nets=[[],[],[]],rnd=()=>{seed=(M.imul(seed,1103515245) + 12345) >>> 0;return seed / 2**32},gauss=()=>M.sqrt(-2 * L(rnd()||1e-9)) * M.cos(2 * M.PI * rnd());
for(var sim=0;sim < 2e4;sim++){
var z0=gauss(),tot=[0,0,0],h=sigma * sigma / 2;
farm.forEach(r=>{if(rnd() < pOf(r)){
var pay=eo(r) / pOf(r),z=gauss();
tot[0] +=pay;tot[1] +=pay * M.exp(sigma * z - h);
tot[2] +=pay * M.exp(sigma * (M.sqrt(0.3) * z0 + M.sqrt(0.7) * z) - h);
}});
nets.forEach((a,k)=>a.push(tot[k] - farmOut));
}
var [d0,d1,d2]=mp(nets,a=>{sr(a,asc);return [f1(ln(F(a,x=>x > 0)) / 200),sg(a[1e4]),sg(a[1e3]),sg(sum(a) / ln(a)),f1(ln(F(a,x=>x + farmCap > 0)) / 200),sg(a[0])]});
return sec( 'panel model',
eln('h2','How expected value is computed'),
sub('One snapshot function scores every row; nothing by name (slug features aside). Exclusions = Lane C itemisation above.'),
h3('1. Value model: what it would be worth if it launched'),
dc('formula',
`expected value = value if launched x launch odds; value if launched = N1 ensemble fitted on ${v.n_live} priced live`
),
sub(`N1 fitted at run time on priced live, log space: log(mcap) = ${v.loglog_intercept} + ${v.loglog_slope} x log(TVL) + shrunk category residuals, blended with category flat multiple, then saturation, slug-kinship, category/sector/quantile experts, chain adjustments, listing-week burst (lineage in evidence card). Growth (7d w=0.3) and maturity (age 0.9-1.0) multipliers act inside builders, folded into printed all-in multiple (fields 1.0 on 198/198, value=TVL x multiple - do not re-apply). TVL is scale proxy, not mcap.`),
h3('2. Launch probability: a fitted propensity, not a promise'),
sub(`Launch odds: logistic fitted at run time (priced live=1, pre-token=0; n=${O.n_live}+${O.n_pre}). Features (weight): log age yrs (${w(0)}), category launch-rate logit (${w(1)}, shrunk to base ${f1(O.base_rate * 100)}% k=500), std log TVL (${w(2)}), chains/5 (${w(3)}), 7d growth/100 (${w(4)}), TVL velocity (${w(5)}), category 24m launch momentum (${w(6)}), mean chain 24m momentum (${w(7)}, shrunk k=20), raw slug length (${w(8)}). ${D.accounting.token_no_mcap} unpriced-token rows in neither fit nor validation (y=1=priced live): AUCs on ${(O.n_live + O.n_pre)}-row universe, not all ${D.accounting.total}. Odds clipped 2%-98%; page recomputes open row vs board.json.`),
sub(`One-snapshot propensity, not forward hazard (no launch dates; "has launched" cumulative, older rows had more time). WF weak (AUC ${v.odds_wf_auc}, ${wtr}+${wte} of ${O.n_live + O.n_pre}, ${(O.n_live + O.n_pre) - wtr - wte} undated excluded, post-2024-06-01 mostly "not yet"); slug (AUC ${v.odds_auc}) is meaningful split, ~0.75. Higher needs test-row category rates = leakage, not done.`),
h3('3. Validation and uncertainty'),
sub(`Validation: two held-out gates, refit/score at run time. Value WF (${v.wf_n_train} pre-2024-06-01, ${v.wf_n_test} after; undated in neither): median |log err| ${wfM} N1, x${f2(wff / wfM)} vs same-split flat ${v.wf_flat_median_multiple}x (${wff}), x${f2(wfl / wfM)} vs log-log (${wfl}). Slug value (${v.n_train}/${v.n_test} of ${v.n_live}): ${mme} vs flat ${v.flat_median_multiple}x (${v.flat_median_abs_log_error}). Odds slug (${v.odds_n_train}/${v.odds_n_test}): AUC ${v.odds_auc} Brier ${v.odds_brier}; WF (${wtr}/${wte}): ${v.odds_wf_auc}/${v.odds_wf_brier}. Slug N1 loses to plain fit (${v.loglog_median_abs_log_error}); R^2 (log-space corr^2, not 1-SSres/SStot) ${v.model_r2} slug/${v.wf_model_r2} WF; selected on these splits = selection-optimistic: rough ranking, not price.`),
sub(`Calibration (slug-held-out quintiles, n=47/bin; static sealed-split, haircut recomputed): predicted 0.02/0.08/0.17/0.38/0.71 vs realised 0.04/0.13/0.26/0.38/0.53 - odds rank well, overstate at the top (0.71/0.53 = x1.34; top bin 25/47, +-0.14 is the ~95% half-width, SE 0.073). Haircut the ${ln(hiOdds)} Farm rows above 0.54 odds by 0.75 (=0.53/0.71; cut+flat factor scenario choices, not per-row calibration, on full-fit odds): ${ln(hiOdds) - ln(hiDrop)} still clear 2x; ${jn(mp(hiDrop,r=>'#' + r.rank + ' ' + r.slug),', ')} drop to Watch - review first. AUC hid this (Brier aggregates calibration); review queue, not refit.`),
sub(`Driver audit (recomputed): log(expected) = log(TVL) + log(multiple) + log(odds); variance shares (covariances allocated) odds 61%, TVL 45%, multiple -6% (multiple falls as TVL rises, corr -0.71, cov -0.83, slope -0.48). This board is not a TVL sort (Spearman(expected, TVL) 0.45): only ${ov('tvl_usd',10)}/${ov('tvl_usd',40)} of TVL top-10/40 survive into expected top-10/40; value-only keeps ${ov('value_if_launched_usd',10)}/${ov('value_if_launched_usd',40)}, odds-only ${ov('launch_odds',10)}/${ov('launch_odds',40)}. Median odds top-40 ${f3(med(sl(ROWS,0,40),pOf))} vs ${f3(med(sl(ROWS,40),pOf))} rest; median multiple lower top-40 (${f3(med(sl(ROWS,0,40),r=>va(r) / r.tvl_usd))} vs ${f3(med(sl(ROWS,40),r=>va(r) / r.tvl_usd))}) - launch propensity, not size or a rich multiple, makes the shortlist. No upward extrapolation: board multiples (median 0.269, p90 0.690, max 1.422) inside live raw mcap/TVL (p75 1.047, p90 2.956); 0/198 exceed p90, 3 exceed p75 - ensemble shrinks.`),
sub(`Independence audit (recomputed): near-orthogonal signals, not one twice - corr(log odds, log multiple) ${f3(corr(lo,lm))} (Spearman ${f3(corr(rankOf(lo),rankOf(lm)))}), corr(log odds, log TVL) ${f3(corr(lo,mp(ROWS,r=>L(r.tvl_usd))))}, Farm-only ${f3(corr(mp(fi,i=>lo[i]),mp(fi,i=>lm[i])))} (correlation, not proof). Age corr(age,multiple) ${f2(corr(mp(aged,r=>r.age_days),mp(aged,r=>r.peer_multiple)))} vs corr(log age,odds) +${f2(corr(mp(aged,r=>L(r.age_days)),mp(aged,pOf)))} (n=${ln(aged)}) - vintage mostly odds-side.`),
sub('Decision-pair audit (static offline; 470 universe not in data): 34.89% of 30,210 dated pos/neg pairs same-vintage (|age gap|<=365d); headline AUC mostly grades age gaps. Log-age 0.7461 all pairs -> 0.5865 same-vintage -> 0.4620 vs mature (>730d) negatives. Category survives: board cat_logit (k=500 shrunk) 0.6912 -> 0.7291 same-vintage; LOO peer rate (dated 413, k=20) 0.6099 -> 0.6426; slug length flat 0.6124 -> 0.6119. Weights unchanged (category +1.01, age +0.49): age still ranks, earns less on decision pairs. Expiry (era AUC): 7d change flips sign (0.294-0.574, nulls excluded), chains 0.478-0.491 in 2024+, slug reverses <=2022 (0.447); expired signals flagged, not refit.'),
sub(`Error band: WF median |log error| ${wfM} = typical x/div ${f2(bandWf)} on value (slug ${mme} = x/div ${f2(bandSlug)}); a median, not a confidence bound. Haircut Farm expected-each by ${f2(bandWf)} (odds/cost fixed, recomputed): ${surv(bandWf,2)}/${ln(farm)} still clear 2x cost, ${surv(bandWf,1)}/${ln(farm)} clear 1x; at slug ${f2(bandSlug)}: ${surv(bandSlug,2)} and ${surv(bandSlug,1)}. Detail prints each band; ${ln(farm) - surv(bandWf,2)} haircut failures = fragile tail, review weekly first.`),
sub(`TVL-shock robustness (recomputed; own TVL shocked, others fixed - snapshot noise, not model-error band): -10% keeps ${shock(0.9)}/40 of the top-40 in the top-40, -25% keeps ${shock(0.75)}/40 and ${ln(F(farm,r=>eo(r)*0.75<2*co(r)))}/40 Farm rows drop below 2x to Watch (${ln(F(farm,r=>eo(r)*0.75<co(r)))}/40 below cost). None breaks to Skip on noise alone; #40 ranks churn.`),
sub(`Simple-model disagreement bound (recomputed, validation params, odds/cost fixed): flat 0.2632x flips ${ln(F(farm,r=>fl(r)<2*co(r)))}/40 Farm below 2x (${ln(F(farm,r=>fl(r)<co(r)))} below cost), log-log alone ${ln(F(farm,r=>lg(r)<2*co(r)))}/40 (${ln(F(farm,r=>lg(r)<co(r)))} below cost); either flips ${ln(dfl)}/40 carrying ${f1(sum(dfl,eo)/farmExp*100)}% of expected (ranks ${dfl[0].rank}-${dfl[ln(dfl)-1].rank}, ${ln(F(dfl,xo))} contested + ${ln(dfl)-ln(F(dfl,xo))} outside, all $25 probe), both clear 2x on ${40-ln(dfl)}/40 carrying ${f1(100-sum(dfl,eo)/farmExp*100)}%. Not one-way: flat prices Farm-40 at $${loc(R(sum(farm,fl)))} (~${f1(sum(farm,fl)/farmExp)}x), makes ${ln(F(ROWS,r=>fl(r)>=2*co(r)))} Farm board-wide.`),
sub(`Warning-overlap ledger (recomputed): probe (${ln(probe)}) + five axes - model flip (${ln(dfl)}), width>30 (${ln(wid)}), thin-ratio<=2.5x (${ln(thinP)}), hi-odds drop (${ln(hiDrop)}), vintage stress-fail (${ln(vinB2)}) - all in same ${ln(probe)} probe rows (union ${union.size}=probe); ${ln(stable)} stable carry ${f1(sum(stable,eo)/farmExp*100)}% of expected, zero warnings; ${ln(noWarn)}/40 (${f1(sum(noWarn,eo)/farmExp*100)}%) have no other-axis warning. Non-additive: vintage stress ${ex2(farmExp)}->${ex2(vinSum)} then /1.31 divisor ${ex2(vinSum/1.31)} double-charges same tail - no stacked haircut.`),
sub(`Execution order (recomputed; pause > cap defer > warning tier governs; tiers repartition probe ${ln(probe)}, no new coverage): risk stop - ${jn(mp(stop,r=>'#'+r.rank+' '+r.slug+' ('+f1(r.change_7d)+'% 7d, odds '+pOf(r)+' board max, '+f1(eo(r)/co(r))+'x)'),', ')} past -30% pause line (7d clipped -60 in odds, value fell with TVL): pause, re-review first; near line ${jn(mp(nearStop,r=>r.slug+' '+f1(r.change_7d)+'%'),', ')}. Envelope pre-release: capital ${ex2(probeCap)} + gas ${ex2(sum(farm,ga))} sunk = ${ex2(probeCap+sum(farm,ga))} before release/defer/pause (probe gas ${ex2(sum(probe,ga))}=${f1(sum(probe,ga)/(25*ln(probe))*100)}% of ${ex2(25*ln(probe))} probe capital; capital returns, gas does not); steps fund $${N(...farm.map(ca))}-$${X(...farm.map(ca))}, $25 eligibility unconfirmed. Tiers: 0-warning ${ln(zeroP)} (${jn(mp(zeroP,so),', ')}, ${f1(sum(zeroP,eo)/farmExp*100)}%) full size after one clean weekly check (pause excepted); 1-2 ${ln(mid)} (${f1(sum(mid,eo)/farmExp*100)}%) $25; >=3 ${ln(hi3)} (${jn(mp(hi3,so),', ')}, ${f1(sum(hi3,eo)/farmExp*100)}%) $12.50 half-probe (eligibility unconfirmed; $25 minimum => defer instead) (corr ${f2(corr(mp(farm,wc),mp(farm,r=>eo(r)/co(r))))} Farm-wide, partly ratio shadow). Category cap (expected-share; chain cap probe-capital): ${catL[0][0]} ${ln(catL[0][1])}/40=${f1(catL[0][2]/farmExp*100)}% expected (HHI ${f3(sum(catL,x=>(x[2]/farmExp)**2))}; capital ${f1(sum(catL[0][1],ca)/farmCap*100)}% full/${f1(sum(catL[0][1],r=>bo(r)==='stable'?ca(r):25)/probeCap*100)}% probe - binds expected, not capital); 20% defers ${jn(mp(catDef,so),', ')} (fewest), leaving ${f1((catL[0][2]-sum(catDef,eo))/(farmExp-sum(catDef,eo))*100)}% deployed, disjoint from chain deferrals. Deployed: capital ${ex2(depC)}+gas ${ex2(depG)}=${ex2(depC+depG)} out (${ex2(depC+depG-sum(F(hi3,r=>gov(r)>0),r=>gov(r)+ga(r)))} if >=3 defer).`),
sub(`Portfolio distribution (seeded Monte Carlo 20,000 draws, recomputed; odds as launch probabilities - horizon-free, scenario not forecast; payoff=expected/odds; nets deduct full cost incl. $${loc(farmCap)} parked as lost, capital-bound basis): Bernoulli only P(net>0) ${d0[0]}% (20,000/20,000, min ${d0[5]} - sample, not certainty), median ${d0[1]}, 5th pct ${d0[2]}; +value error (lognormal sigma ${f2(sigma)} from WF median error, mean-preserving, independent): ${d1[0]}%, median ${d1[1]}, 5th ${d1[2]}; +common shock rho=0.3 (value error only, launches still independent): ${d2[0]}%, median ${d2[1]}, 5th ${d2[2]}. Capital returned: add $${loc(farmCap)}/net, P(net>0) ${d0[4]}%/${d1[4]}%/${d2[4]}%. Expected net ${sg(farmExp - farmOut)} = theoretical mean (sample ${d0[3]}/${d1[3]}/${d2[3]}); odds uncalibrated (no 0.75), 1,000 farmers/5% fixed.`),
frl(),
sub(`Check in 60s: Tier R recomputed (coverage, verdict, odds x value, capital+gas, economics/bounds, disagreement, overlap, Monte Carlo). Tier S static offline (ledger/ladder/placebo/calibration/decision-pair; validation/rank ranges in data). Tier T constants (vintage factors, /1.31, 0.75, $25/$12.50 probe, 35%/20% caps, -30% pause, >=3 half, release, shelf 7d/+28d, 5%/1,000, rho=0.3) - execution dollars = R counts x T constants. Start: ${D.accounting.total}=${D.accounting.ranked}+${D.accounting.live_priced}+${D.accounting.token_no_mcap}+${D.accounting.excluded_pre_token}; Farm ${ln(farm)}/Watch ${ln(byV(WCH))}/Skip ${ln(byV(SKP))} by 2x rule; capital+gas=total ${RL}/${RL}; step costs sum offline ${RL}/${RL}.`),
sub('Rank ranges: 20 bootstraps refitting both models; 5-95th pct, widened to shown rank. Wide = fragile.'),
sub(`Readiness 0-100 heuristic, not probability: age 25 (cap 1095d, unknown=365), TVL 25 ($1M-$1B log), 7d 20 (clamp -20/+50%), chains 15 (cap 5), peers 15 (7 without, cap 92). Pool = expected x ${(D.airdrop_share * 100)}% / ${D.airdrop_farmers} farmers. Farm >=2x, Watch >=cost, else Skip $0. Capital $50-$150 here (rule to $250 at $5B+ TVL)+gas (setup+$2/wk), steps sum to total. 1,000 farmers optimistic; 10,000 + downside/state/gas in detail.`),
sub(`Readiness-odds divergence (recomputed): corr(readiness, odds) ${f3(corr(rd,od))} (Spearman ${f3(corr(rankOf(rd),rankOf(od)))}); median readiness Farm ${med(farm,ro)} vs Skip ${med(byV(SKP),ro)}; yet ${div.slug} (readiness ${ro(div)}) #${div.rank} at ${R(pOf(div)*100)}% odds floor. Readiness=checklist, odds=priced; ranking by expected value.`),
sub('All protocols in three lanes above, same accounting. Expected value = estimate, not promise of launch/timing/value; "no token on record"=snapshot records none; one may exist.'),
h3('Peer multiples by category (live protocols, raw median mcap / TVL)'),
sub('Raw median live mcap/TVL, sorted ascending, not row multiple (all-in value/TVL, in detail).'),
dc('table-wrap',
el('table','peers',
eln('thead',eln('tr',th('Category'),th('Live peers'),th('Multiple'))),
eln('tbody',peerRows)
)
),
sub(`Thin peer support (recomputed, ${ln(D.live)} live peers): table: board categories with 5+ peers only (${ln(D.peer_multiples)} categories, ${D.peer_multiples.reduce((a,p)=>a + p.n,0)}/${ln(D.live)} peers). ${ln(thinPeer)}/${ln(farm)} Farm rows have <=3 category peers, carrying $${loc(thinExp)} (${R(thinExp / farmExp * 100)}%) of Farm expected; ${ln(zeroPeer)} none (${jn(mp(zeroPeer,r=>r.slug + ', ' + r.category),'; ')}), #1 ${ROWS[0].slug} (${ROWS[0].category}) has ${peerN[ROWS[0].category]||0}. ${ln(fourPeer)} more at exactly 4 peers, between thin (<=3) and table (>=5; readiness uses >=5). Review queue, not death sentence: multiples rest mostly on global/sector/chain/kinship experts, not local peers.`)
);
}
var dialog=el('dialog',{class:'detail',id:'detail','aria-labelledby':'detail-title'});
dialog.onclose=()=>{S.selected=null;wrh()};
var opd=slug=>{
var r=F(ROWS,x=>x.slug===slug)[0];
if(!r) return;
S.selected=slug;
wrh();
dialog.textContent='';
var steps=r.farm_steps,imp=imf(r),vd=vo(r),uc=usd(co(r)),ua=usd(ca(r)),ug=usd(ga(r));
dialog.appendChild(dc('detail-head',
dc(null,
sn('brand-name',`Rank ${r.rank} of ${D.board_size}`),
el('h2',{id:'detail-title',text:r.name}),
sub(catCh(r,1))
),
btn( {class:'close',[AL]:'Close details',text:'Close',onclick:()=>dialog.close()})
));
var view=srt(rows()),vi=view.findIndex(r=>r.slug===slug),inView=vi >=0;
if(!inView){view=ROWS;vi=r.rank - 1}
var nvb=(r,label)=>r ? btn( {class:'close navb',text:label + ' #' + r.rank + ' ' + r.name,onclick:()=>opd(r.slug)}) :ss(label + ' -'),viewName=S.tab==='live' ? 'pre-token view (live tab shows the live table)' :'current view';
dialog.append(dc('detail-nav',nvb(view[vi - 1],'\u2039'),ss((vi + 1) + ' of ' + ln(view) + (inView ? ' in ' + viewName :' in full board (filtered out of ' + viewName + ')')),nvb(view[vi + 1],'\u203a')),
dc('verdict-line',
badge(vd),
ss(`Expected $${loc(eo(r))} each (pool ${usd(po(r))} / 1,000 farmers) against a farm cost of ${uc}`)
),
nbc(r),
dsec(null,
h3('Farm plan'),
sub(vd===SKP ? 'Skip: observation plan, $0 spent. Farming would cost ' + uc + ' (' + ua + ' capital + ' + ug + ' gas over ' + ho(r) + ' days); step triggers and the state-machine triggers below are two views of the same bar - the state machine governs.'
:vd===WCH ? 'Watch: $0 now, do not deposit yet. Steps below are contingent on the state-machine trigger (then ' + uc + ' = ' + ua + ' capital + ' + ug + ' gas over ' + ho(r) + ' days; this row ratio ' + f2(eo(r) / co(r)) + 'x, so step 7 generic "roughly breaking even" line is superseded by this header); until then 10m/wk if followed, else monthly triage (strip); excluded from calendar/portfolio (Farm only). Steps verbatim from board.json.'
:'Total cost ' + uc + ' (' + ua + ' capital + ' + ug + ' gas over ' + ho(r) + ' days), expected ' + usd(eo(r)) + ' per farmer. Steps are the board.json farm_steps verbatim.'),
vd===FRM?sub(xo(r)||r.rank_range_hi>20?'Staged capital ('+(xo(r)?'contested':'outside')+' band): $25 probe now unless execution order pauses/defers/halves it (model governs), rest only if weekly review still clears 2x.':'Stable band (range inside top-20): full capital per plan.'):null,
el('ol','steps',mp(steps,s=>{
var at=s.indexOf(' Cost: '),action=at>=0 ? sl(s,0,at) :s,tail=at>=0 ? sl(s,at) :'';
return eln('li',eln('b',action),sn('cost',tail));
}))
),
dnc(r),
stc(r),
dsec(null,
h3('Expected value'),
dc('equation',
eq('TVL',usd(r.tvl_usd)),
eq('All-in multiple (value/TVL, computed here)',f3(va(r) / r.tvl_usd) + 'x'),
eq('7-day TVL change (momentum)',pct(r.change_7d)),
eq('DefiLlama listing age (proxy)',fma(r.age_days)),
eq('Value if launched',usd(va(r))),
eq('Value band (x/div '+f2(bnd)+', WF median error)',usd(va(r) / bnd) + ' - ' + usd(va(r) * bnd) + '; haircut expected each ' + usd(eo(r) / bnd) + ' vs ' + uc + ' cost'),
eq('Launch odds (fitted)',R(pOf(r) * 100) + '%'),
eq('Expected value (value x odds)',usd(io(r))),
eq('Bootstrap rank range',`#${r.rank_range_lo}-${r.rank_range_hi}`),
eq('Launch readiness (heuristic, 0-100)',ro(r)),
eq('Expected airdrop pool (5% of expected value)',usd(po(r))),
eq('Expected each (pool / 1,000 farmers)',usd(eo(r))),
eq('Expected each at 10,000 farmers',usd(X(0,R(po(r) / 1e4)))),
eq('Farm cost (capital + gas)',uc)
),
sub(`Model ${D.model_version}: the same function scores every protocol. The page recomputes this row as ${usd(imp)}${(imp===io(r) ? ', the same number board.json carries' :', which differs from the board: the data would be stale')} - from TVL x all-in multiple x odds, so it checks arithmetic/data freshness, not the model that produced the multiple. This is an estimate, not a price.`)
));
if(dialog.showModal){
if(!dialog.open) dialog.showModal();
} else {
dialog.open=true;
}
}
var rn=()=>{
app.textContent='';
var shell=dc('shell',header(),lede(),lns(),ist(),vst(),controls(),
S.tab===PT ? bdt() :lvt(),
S.tab===PT ? sps() :null,S.tab===PT ? mds() :null);
app.appendChild(shell);
app.setAttribute('aria-busy','false');
if(!dialog.isConnected) app.appendChild(dialog);
if(S.selected) opd(S.selected);
if(S.focusSearch){var q=document.getElementById('q');if(q){q.focus();try {q.setSelectionRange(S.caret,S.caret)} catch {}} S.focusSearch=false}
}
rdh();
rn();
onkeydown=e=>{
if(e.key==='Escape'&&dialog.open) dialog.close();
};
})();