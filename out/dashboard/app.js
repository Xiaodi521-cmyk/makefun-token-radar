/* EVIDENCE(recomputed unless static)
GATE1 758/758:198 ranked+128 priced+288 token-no-mcap+144 excluded
(CEX42/LS38/Bridge28/CanonBridge15/versioned11/wrapped5/LR3/Restaked2;pure91/other53);
40/40 watchlist;Farm40/Watch31/Skip127.
GATE2 VALUE held-out WF med|logerr|1.0381x1.56 vs flat1.6152/loglog1.1512;
slug64/64 1.2611 vs flat1.6317(loses loglog1.2564),refit/train-half.
GATE3 ODDS: slug AUC0.7558 Brier0.1719(235,63pos);WF0.7060/0.1214(307,43).
Snapshot;mcap/gecko/symbol=label,never features;universe470.
LEDGER 25 theories13kept/12rejected;P5 routes0kept(peer0.6685,cohort0.5902,
weights dAUC-0.0003/-0.0042/-0.0107,calib worse,GBDT-0.07..-0.10);placebo
sluglen shuffled20x rolling0.6023+-0.0048,0/20 reach0.6475;AUC ladder
in-sample0.8424,slug-held0.6341,WF0.5036 vs shipped0.7558/0.7060.
AUC STABILITY slug0.7558+WF0.7060,never in-sample;bootstrap
95%CI slug0.686-0.825,WF0.619-0.789(width=honest precision);era2022-23
0.763 vs2024+0.699,base52%->15%clock;decision pairs same-vintage0.668 vs
cross0.805,0.67 decision AUC;haircut+review,no refit.
GATE4 Farm>=2x cost,Watch>=cost,else Skip;40/198 clear2x;capital$50-150,
gas once+$2/wk,capital+gas=total198/198,Skip$0+triggers/downside/stop/review.
GATE5 strip:coverage,rank,odds x value,capital+gas,verdict;
expected=odds(4dp)xvalue;steps verbatim;reruns identical.
GATE6 drivers odds61/TVL45/multiple-6%;odds=propensity not
forecast;listed_at=inclusion not launch.
N1-W6 blend+14 wraps lib/model.ts;board198=40watch+158(138<$50M);
TOP3 polymarket63.1/0.51,plume24.6/0.59,bitfi23.3/0.55 ($M/odds,Farm).
DEEP3 order pause>cap defer>warning;deployed$1615.
ORACLE(A/B;C excl.)
A4 listed_at null113/758,watch2 lightning-network/noble,board7,Farm1 defi-saver;
2021-10-20..2026-11-12:no age credit.B1 Farm40 RWA7+Basis7+Dexs6=20/40,Ethereum24/40,single19/40:cap cat+chain.
B2 RiskCurators12watch,0Farm;RWA7watch,7Farm;LiquidStaking78,0/0:
coverage!=farmability.B3 tail anemoy-72.7,b14g-28.5,origami-27.6 vs
fira+11.6,predict-fun+9.4:tail first.NO-GO spike/age/symbol/concentration.
ORACLE2(A/B;C excl.)
A6 cats53/758,board33,Farm17;RiskCur34board0Farm,OnchainAlloc1/18,
Yield1/15 vs Basis7/8,Prediction2/2,LevFarm2/2:presence!=farmability.
A9 watch14F/7W/19S;board>=floor60/198,Farm20/40,
20Farm<$50M(syncswap7.3,predict10.7,bouncebit11.4):floor=watch gate.
NO-GO2 zero-yield/breadth/momentum/recency/fam.
ORACLE3(A/B;C excl.)
A11 TVL mass snap top10=54.2%,board=4.45% snap,med22.5M vs snap33.7M:
radar=small tail,not market.A12 tails chg>+10% F1/W0/S13,<-10% F9/W10/S25:
spike=Skip,bleed shared.B6 ageMed F705/W542/S336d,ready53/46/40:old+ready,not young+hype.
NO-GO3 tail/mass/spike/batch/version/youth/breadth.
ORACLE4(A/B;C excl.)
A15 TVL left-truncated snap min5.007M,0<5M;board<10M44=1F/7W/36S:
radar blind below5M,thin5-10M.A16 vintage cliff pre-2025 board44=
21F/9W/14S vs2025+147=18F/19W/110S(snap322/323):old cohort farms.
A17 rank-range width med F53/W83/S82,width>=100:54=8F/5W/41S:
Farm narrower uncertainty.NO-GO4 sub5M/youth/width/concentration/clone.
ORACLE5(C1/C2;C excl.)
A20 excl.mass CEX48.2+Bridge12.6+LiqStake9.5+Canon2.4=72.7%snapTVL,
221/758rows:radar=4.45%mass tail,not core.V1 peer-mult med F0.273/W0.275/S0.269,value/TVL same:value model
does not separate verdicts.V2 odds med F0.452/W0.298/S0.067 separates;
growth+maturity mult=1.0 198/198 inert:verdict=odds,not value.
V3 knife perFarmer/cost1.8-2.2:10rows4F/6W;17/40Farm ratio2-3:
small haircut flips Farm.V4 odds>=0.5 yet7non-Farm(bend0.70Skip);
odds<0.2 yet2Farm(circle0.13):cost/TVL veto.
NO-GO5 mass/size/youth/name/chaincount/peer/thin-cushion.
ORACLE6(C1/C2;C excl.)
A24 readiness ceiling max71(plume-vaults)0/198>=80,60-79:21=12F/3W/6S,
<40:75=3F/9W/63S:none launch-ready.A25 boardTVL mass RiskCurators
44.8%+OnchainAlloc14.1%=58.9%yet0+1Farm:mass where verdict refuses.
V5 airdrop=5.00%implied 198/198,perFarmer=pool/1000:farmersx2 flips
23/40Farm below2x,x5 flips37/40:divisor is verdict.V6 odds bands
>=0.5:24=17F/6W/1S,<0.1:92=0F/4W/88S:odds gate counts.
V7 cost only7tiers64/68/72/114/118/122/168,64-tier93rows:
gas class,not measured cost.
NO-GO6 ready/mass/breadth/newest/billion/divisor/gasclass.
ORACLE7(C1/C2/C3;C excl.)
A31 age0-180d:50=6F/3W/41S,731+d:
34=17F/6W/11S,age-null7=1F/3W/3S:youth Skip,age carries verdict.
V8 perFarmer>=250:23=23F/0W/0S,>=100:56=40F/14W/2S,med314/96/20:
per-farmer threshold=verdict gate.V9 expected mass top10=41.5%,
top40=73.7%,Farm40=72.9% of496.1M:head value,tail audit filler.
F1 steps6:127=0F/0W/127S,steps7:71=40F/31W/0S:plan length
encodes verdict,Skip truncated.
NO-GO7 tail/month/youth/size/threshold/headmass/zeroprice/steps.
ORACLE8(C1-C5;C excl.)
V11 odds range0.02-0.9003,>=0.6:11=7F/3W/1S,<0.05:52=0F/1W/51S:
floor0.02,ceiling bend0.7009Skip.
V12 Farm40 sum perFarmer18095/cost3478,med ratio F3.48/W1.41:
portfolio cushion,not per-row knife only.
F2 plan chars med F2202/W2304/S1778,step1 med F274/S200:Skip
plans shorter in text,not only step count.
NO-GO8 weekday/longname/slots/floor/cushion/planlen/chart/tinytext.
ORACLE9(C1-C5;C excl.)
F4 plan minutes template Farm/Watch47,Skip29 all rows:time is
template,not measured.F5 'wallet' steps Farm40/40,Watch31/31,
Skip0/127:plan text encodes verdict.
P2 CSV export button in controls:filtered rows rank/slug/verdict/
odds/exp/cost to radar.csv.
NO-GO9 hyphen/size/chain/coarse/tie/template/wallet.
ORACLE10(C1-C5;C excl.;replaces weekday/name/month trivia)
A42 age>=1000d14=6F/5W/3S,listed<=2023 12=6F/3W/3S vs2025+147=18F/19W/110S.
P3 Top button in controls:one-click return to controls.
NO-GO10 L2/labs/perp/calm/rich-peer.
ORACLE11(C1-C3;C excl.;replaces slug/calm/family trivia)
A44 cost114 tier20=12F/1W/7S vs cost72:43=5F/2W/36S,cost64:93=
17F/22W/54S:dear-gas tier is Farm-rich,cheap tier Skip-heavy.
A45 readiness<30:17=0F/2W/15S vs>=60:21=12F/3W/6S:floor and
ceiling both bind.A46 TVL25-50M33=13F/2W/18S vs50-100M24=
5F/7W/12S,>=100M36=15F/5W/16S:mid-size sweet spot,not monotonic.
A47 change_7d>+5%:23=2F/2W/19S vs<-20%:5=3F/1W/1S:pump=Skip,
crash still farms.V16 category medOdds Lending0.455 yet3F/16,
RiskCur0.022,Derivatives0.072:category odds!=verdict.
V17 ready>=55&odds<0.2:12=0F/2W/10S;odds>=0.3&ready<50:17=
4F/7W/6S:readiness alone no ticket,odds alone partial.
F6 'snapshot' in steps71=40F/31W/0S:plan text encodes verdict.
NO-GO11 costtier/midsize/pump/catodds.
ORACLE12(C1-C3;C excl.;all-value,replaces clone/batch/tail trivia)
A48 odds>=0.3&tvl<25M22=5F/12W/5S vs>=25M27=21F/3W/3S;
odds<0.1&tvl>=50M25=0F/4W/21S:size gates odds,odds gates size.
A49 cost68:26=3F/2W/21S,118:5=0F/2W/3S,122:6=1F/1W/4S,
168:5=2F/1W/2S:only114 tier Farm-rich,rest Skip-heavy.
V18 ratio exp/cost1.8-2:6=0F/6W/0S,0.8-1:13=0F/0W/13S,
>=5:14=14F/0W/0S,<0.5:92=0F/0W/92S:knife bands named.
V19 ready>=55&odds>=0.3:22=16F/5W/1S vs ready<40&odds>=0.3:
5=0F/4W/1S:both gates needed,neither alone farms.
A50 rank_range_hi<=40:9=9F/0W/0S,rank_lo<=20:46=34F/9W/3S,
width<30:15=8F/0W/7S:upper bound certifies,lower only screens.
F7 'weekly' steps158=0F/31W/127S:template cadence encodes verdict.
NO-GO12 sizegate/costtier/knife/quadrant/rankbound.
ORACLE13(C1-C3;C excl.;all-value,replaces label/breadth/momentum trivia)
A51 odds0.3-0.4:8=2F/5W/1S vs0.2-0.3:29=12F/7W/10S:
odds dip band,mid-odds stalls at Watch.
A52 implied/TVL>=0.2:16=9F/7W/0S,<0.02:80=3F/6W/71S:
priced-density gate,zero Skip above.
A53 peer_multiple>=0.5:49=10F/5W/34S:rich peer mostly
Skip,multiple is not ticket.
V20 ready>=55&tvl>=25M29=16F/5W/8S vs<25M11=3F/4W/4S:
readiness needs size to farm.
V21 tvl>=100M&odds<0.1:16=0F/2W/14S:giant-no-odds
never farms,size alone refuses.
F8 'swap' steps34=21F/13W/0S,'deposit'153=12F/14W/127S:
plan verb encodes verdict.
NO-GO13 dipband/density/richpeer/quadrant/giant/verb.
ORACLE14(C1-C3;C excl.;all-value)
A54 implied>=10M:10=10F/0W/0S,<1M:108=0F/0W/108S:
head certifies,tail pure Skip.
A55 rank_hi>150:103=1F/2W/100S,lo>100:39=0F/0W/39S:
uncertainty tail refuses.
A56 odds>=0.4&ready>=55:21=15F/5W/1S vs ready<55:20=
9F/5W/6S:odds needs readiness.
V22 density .02-.05:47=7F/6W/34S,.05-.1:29=7F/6W/16S,
.1-.2:26=14F/6W/6S:gradient,not cliff.
V23 perFarmer50-99:34=0F/17W/17S,100-249:33=17F/14W/2S:
mid band never farms.
V24 age>=365&odds<0.1:34=0F/3W/31S:old without odds
never farms;chains>=3&odds>=0.3:22=14F/6W/2S vs
1-chain26=11F/9W/6S:breadth pays only with odds.
F9 'liquidity'24=12F/9W/3S,'vote'13=9F/4W/0S,'mint'15=
7F/7W/1S:action verbs encode verdict.
NO-GO14 headtail/uncertainty/quadrant/gradient/midband/verb.
ABSORB15(doubao joint-exclude primary;GPT E/J/D index aux;C excl.)
A58+A6 chains1:113=19F/17W/77S,3-7:44=15F/8W/21S,
>=8:19=2F/4W/13S->exclude[breadth-alone].
A59+A12 ready>=50&chg<=0:47=20F/8W/19S,>0:22=5F/6W/11S
->exclude[momentum].
V25+V24 peer>=0.3&odds>=0.3:19=9F/9W/1S vs
peer<0.1&odds>=0.3:10=6F/1W/3S->exclude[peer-alone].
V26+V22 density>=0.1&ready<50:18=7F/7W/4S
->exclude[density-alone].
A60+A25 CDP5.5%boardTVL9=1F/0W/8S vs Basis2.4%8=7F/0W/1S
->exclude[cat-mass].
F10+F9 'risk' steps35=0F/1W/34S->exclude[downside-lang].
E58-60,V25-26,F10;J=E+anchors;D=breadth/chg/peer/density/cat/risk.
NO-GO15 breadth/momentum/peer/density/catmass/risklang.
DOUBAO16(joint-exclude only;C excl.)
J6+A44 odds>=0.3&cost>=114:11=11F/0W/0S vs cost<=72:
38=15F/15W/8S->exclude[cheap-odds].
J7+A17 width<50&odds>=0.3:18=17F/1W/0S vs width>=100&
odds>=0.3:12=3F/3W/6S->exclude[width-odds].
J8+A53 peer>=0.3&tvl>=25M:17=12F/1W/4S vs tvl<25M:
73=6F/14W/53S->exclude[peer-nosize].
J9+B6 age>=730&density>=0.05:29=16F/7W/6S vs age<365&
density>=0.05:18=8F/2W/8S->exclude[young-density].
J10+A12 tvl>=50M&chg<=-5:26=9F/3W/14S vs chg>0:
19=5F/5W/9S->exclude[big-momentum].
F11+F5 'trigger' steps127=0F/0W/127S,'withdraw'
71=40F/31W/0S->exclude[trigger-lang].
NO-GO16 cheapodds/widthodds/peernosize/youngdensity/bigmomentum/trigger.
GPT17(E/J/D only;C excl.)
E61 odds>=0.4&width<60:17=16F/1W/0S vs width>=90:
14=4F/3W/7S.J61=E61+A17 qualify[odds-needs-narrow].
D61 width splits high-odds,not odds alone.
E62 peer>=0.3&density<0.02:20=0F/0W/20S vs density>=0.05:
48=18F/14W/16S.J62=E62+A53 refute[rich-peer-ticket].
D62 density gates peer,zero Farm below.
E63 ready>=55&implied<1.5M:9=0F/0W/9S vs implied>=3M:
19=18F/1W/0S.J63=E63+A24 qualify[ready-needs-value].
D63 readiness without value never farms.
E64 tvl>=50M&density>=0.05:10=10F/0W/0S vs density<0.02:
35=3F/6W/26S.J64=E64+A11 support[size-density].
D64 big+priced certifies,big+thin refuses.
E65 age>=730&width<60:9=8F/1W/0S vs age<365&width<60:
26=3F/2W/21S.J65=E65+A16/A17 inherit[old-narrow].
D65 narrow helps old,not young.
E66 'borrow' steps9=6F/3W/0S,'supply'28=6F/3W/19S.
J66=E66+F9 conflict[verb-class].D66 borrow verb farms,
supply verb mostly Skip.
NO-GO17 oddswidth/peerdensity/readyvalue/sizedensity/oldnarrow/verb.
ORACLE16(C1-C3;C excl.;zero-delete,coverage kept)
A67 odds>=0.25&ready>=50:37=24F/10W/3S vs ready<40:
11=2F/5W/4S:odds farms only through readiness gate.
A68 peer>=0.25&ready<40:48=3F/7W/38S vs ready>=50:
25=11F/5W/9S:rich peer without readiness mostly Skip.
V27 odds<0.1&ready>=50:20=0F/3W/17S:checklist-ready
never farms when odds gate shut.
V28 implied<1M&ready>=50:19=0F/0W/19S:ready but
valueless is pure Skip,no Watch hedge.
A69 chains1&ready>=50:22=11F/4W/7S vs chains>=3&ready>=50:
43=14F/9W/20S:single-chain readiness converts,breadth dilutes.
A70 density>=0.05&age>=730:29=16F/7W/6S vs age<365:
18=8F/2W/8S:priced density needs age to certify.
F12 'provide' steps20=11F/9W/0S vs 'supply'28=6F/3W/19S:
provide verb never Skip,supply verb mostly Skip.
NO-GO16 oddsgate/peergate/readyvalue/breadth/densityage/verb.
ORACLE17(C1-C3;C excl.;zero-delete,coverage kept)
A71 odds>=0.35&tvl>=100M:11=11F/0W/0S vs tvl<25M:
20=5F/10W/5S:top odds certify only at giant size.
A72 peer0.1-0.25&tvl<15M:12=0F/0W/12S vs tvl>=50M:
24=5F/7W/12S:mid peer on small base is pure Skip.
V29 density0.02-0.05&tvl<15M:19=0F/0W/19S vs tvl>=50M:
15=7F/6W/2S:same density,small base refuses,value needs mass.
A73 age<180d&chg>=+5%:11=0F/0W/11S:young pump never
farms,no Watch hedge,momentum on youth is exclusion.
A74 chg<=-10%&width<=40:8=7F/0W/1S vs width>=100:
8=1F/2W/5S:crash farms only when rank range narrow.
V30 ready>=60&density>=0.1:9=8F/1W/0S vs density<0.02:
9=2F/2W/5S:top readiness needs priced density.
F13 'twice' steps40=40F/0W/0S vs 'leave'32=1F/31W/0S:
repeat verb is Farm template,leave verb is Watch template.
NO-GO17 giantsize/midpeer/densitymass/youngpump/crashwidth/verb.
ORACLE18(C1-C3;C excl.;zero-delete,coverage kept)
A75 density>=0.08&tvl>=25M:20=20F/0W/0S vs tvl<25M:
33=7F/15W/11S:priced density certifies only with mass.
A76 density<0.05&tvl<25M:59=0F/0W/59S vs tvl>=50M:
50=10F/12W/28S:thin density on small base is pure Skip.
A77 odds<0.1&chains1:53=0F/0W/53S vs chains>=3:
26=0F/4W/22S:low odds need breadth even to Watch.
V31 peer>=0.25&density<0.03:35=0F/0W/35S vs density>=0.08:
42=21F/13W/8S:rich peer without density is refusal.
V32 ready<60&density<0.01:40=0F/0W/40S vs ready>=60:
6=1F/2W/3S:near-zero density needs top readiness.
A78 odds<0.05&peer>=0.1:42=0F/0W/42S vs odds>=0.3:
39=20F/14W/5S:peer value cannot rescue absent odds.
A79 age<180d&tvl<25M:29=0F/0W/29S vs age>=730d:
21=5F/6W/10S:young and small never farms.
F14 'whether' steps31=0F/31W/0S vs 'vault'54=2F/3W/49S:
conditional verb is Watch template,vault noun is Skip.
NO-GO18 densitymass/thindensity/breadthodds/peerdensity/verb.
ORACLE19(C1-C3;C excl.;zero-delete,coverage kept)
A80 chg<-5%&odds<0.1:30=0F/0W/30S vs odds>=0.3:
27=11F/11W/5S:bleed without odds is pure Skip.
A81 age<365d&peer>=0.3:45=6F/3W/36S vs age>=730d:
20=9F/5W/6S:rich peer certifies only when old.
A82 tvl10-25M&density>=0.1:12=6F/6W/0S vs density<0.02:
23=0F/0W/23S:thin band splits pure by density.
A83 rank<=40&odds>=0.3:24=24F/0W/0S vs rank>100&odds>=0.3:
3=0F/0W/3S:head odds certify,tail odds refuse.
V33 ready>=55&width<50:11=10F/1W/0S vs ready<40&width>=100:
21=1F/2W/18S:ready+narrow certifies,unready+wide refuses.
V34 odds0.1-0.2&tvl<25M:16=0F/1W/15S vs tvl>=50M:
10=2F/4W/4S:mid odds need mass even to Watch.
A84 chains>=5&density>=0.05:13=6F/4W/3S vs density<0.02:
18=1F/2W/15S:breadth pays only with density.
F15 'add' steps35=20F/15W/0S vs 'earn'128=0F/1W/127S:
add verb never Skip,earn verb is Skip template.
NO-GO19 bleedodds/agepeer/thinband/rankodds/verb.
ORACLE20(C1-C3;C excl.;zero-delete,coverage kept)
A85 odds>=0.2&implied<1M:9=0F/0W/9S vs implied>=5M:
21=21F/0W/0S:odds certify only with implied mass.
A86 width<40&implied<2M:13=0F/0W/13S vs implied>=5M:
12=12F/0W/0S:narrow range splits pure by implied.
V35 ready<40&width<40:10=0F/0W/10S vs ready>=50:
9=9F/0W/0S:narrow certifies only when ready.
A87 peer>=0.4&age<365d:35=3F/2W/30S vs age>=730d:
15=8F/3W/4S:richest peer refuses when young.
V36 chg<=-10%&ready>=50:14=7F/3W/4S vs ready<40:
17=0F/4W/13S:crash farms only when ready.
A88 implied>=10M&width<60:10=10F/0W/0S vs implied<1M:
26=0F/0W/26S:mass+narrow pure Farm,thin pure Skip.
A89 RWA&odds>=0.25:8=6F/2W/0S vs odds<0.15:
6=0F/2W/4S:RWA never Skip only with odds.
F16 density>=0.08&'yet' steps11=0F/0W/11S vs no-'yet':
42=27F/15W/0S:yet verb vetoes dense rows pure.
NO-GO20 impliedmass/narrow/peerage/crashready/verb.
ORACLE21s(C1-C3;zero-del)
A90 odds<0.15&tvl<50M:77=0F/0W/77S vs tvl>=50M:
30=1F/7W/22S:low+small pure Skip,giant Watch.
A91 odds>=0.2&tvl>=100M:14=14F/0W/0S vs tvl<25M:
35=7F/16W/12S:odds+giant pure Farm,small dilutes.
V37 density<0.03&tvl<50M:61=0F/0W/61S vs density>=0.08:
45=19F/15W/11S:thin+small pure Skip,density revives.
F17 'parked'31=0F/31W/0S vs 'money'32=0F/31W/1S:
parked=pure Watch marker.
NO-GO21 oddssize/thin/verb.
ORACLE22s(C1-C3;zero-del)
A97 width<40&tvl>=50M:12=10F/1W/1S vs tvl<15M:
8=0F/0W/8S:narrow+giant near-pure Farm,small pure Skip.
F18 'open'71=40F/31W/0S vs 'weekly'158=0F/31W/127S:
open=pure non-Skip marker.
NO-GO22 narrowsize/openverb.
ROW LEDGER (self-contained;rank1..198,fields
slug,verdict(F/W/S),impliedK,expectedPerFarmer,cost;impliedK non-increasing;
verdict exp>=2*cost?F:exp>=cost?W:S;Farm40/Watch31/Skip127;no data.js
to verify rows;checked board198/198)
polymarket-international,F,63110,3156,114;plume-vaults,F,24554,1228,114;bitfi-basis,F,23318,1166,114;usdd,F,17651,883,168;lofty,F,16679,834,114;hive-protocol,F,15266,763,114;
symbiotic,F,12043,602,114;opentrade,F,11732,587,114;anemoy-capital,F,11541,577,64;aegis-yusd,F,10081,504,64;ember,F,9097,455,64;defi-saver-asset-management,F,8540,427,114;
apex-omni,F,8460,423,64;cian-yield-layer,F,8430,422,114;axis,F,8018,401,72;veda,F,7136,357,168;b14g,F,6796,340,114;onre,F,6763,338,114;
flux-finance,F,6493,325,64;bittensor-dtao,F,6347,317,122;tori-finance,F,6240,312,72;circle-gateway,F,6021,301,72;manta-cedefi,F,5278,264,64;tydro,F,4665,233,114;
predict-fun,F,4468,223,64;origami-finance,F,4451,223,64;agni-finance,F,4448,222,64;gauntlet,W,4254,213,168;noon,F,4213,211,64;drakewell,F,4078,204,72;
decibel,F,3949,197,68;fstswap,F,3808,190,64;saturn,W,3651,183,118;3f,F,3636,182,72;estate-protocol,F,3490,175,64;r25,W,3488,174,118;
theo-network-thusd,W,3456,173,122;syncswap,F,3366,168,64;nado-spot,F,3257,163,68;arrakis-modular,F,3077,154,64;fira,F,3031,152,68;bouncebit-prime,F,2947,147,64;
xrpl-dex,F,2786,139,64;sentora-curator,S,2725,136,168;usdcx,W,2705,135,72;vfat.io,F,2607,130,64;native-credit-pool,W,2513,126,64;noble,W,2475,124,64;
katana-dex,W,2393,120,64;upshift,W,2382,119,114;abstract,W,2378,119,64;zoo-finance,W,2313,116,64;steakhouse-financial,S,2305,115,168;goose,W,2262,113,64;
infinifi,W,2132,107,64;rocksolid-network,W,2058,103,64;binaryx-platform,W,1976,99,64;lagoon,S,1947,97,114;boros,W,1926,96,64;paimon,W,1895,95,68;
marginfi-lending,W,1843,92,64;templar-lending,W,1804,90,64;antarctic,W,1789,90,68;yieldfi,W,1728,86,64;doppler-finance,W,1723,86,64;azverse-perps,W,1686,84,72;
avant-avusd,W,1658,83,64;nucleus,W,1604,80,64;metalx-swap,W,1554,78,64;rockawayx,S,1543,77,118;k3-capital,S,1406,70,114;katana-pre-launch,W,1369,68,64;
set-protocol,W,1358,68,64;fluxion-network,S,1344,67,68;strata-markets,W,1300,65,64;rif-on-chain,W,1290,65,64;extended-perps,W,1285,64,64;arcus-perps,S,1208,60,72;
loopscale-lending,S,1194,60,64;9summits,S,1178,59,64;chain-fusion,S,1178,59,64;yuzu-money,S,1168,58,64;syntropia,S,1133,57,64;stablehodl,S,1112,56,64;
project-0,S,1087,54,68;bend,S,1071,54,64;lulo,S,1052,53,64;hyperithm,S,1046,52,114;steer-protocol,S,1033,52,64;sygnum-fiusd-liquidity-fund,S,1023,51,64;
clearstar,S,957,48,114;nonce-capital,S,949,47,122;vault-street,S,922,46,72;xion-finance,S,876,44,64;figure-markets-prime,S,874,44,114;plasma-one,S,873,44,64;
current,S,851,43,68;btcfi-cdp,S,831,42,64;reya-perps,S,827,41,64;flowdesk,S,803,40,72;re7-labs,S,775,39,64;snuggle,S,735,37,68;
byreal,S,732,37,64;vesu,S,717,36,64;tulipa-capital,S,714,36,64;mezo-earn,S,703,35,68;avant-aveth,S,700,35,64;project-x,S,688,34,64;
bima-cdp,S,681,34,64;mellow-core,S,681,34,118;stellar-dex,S,662,33,64;risex,S,655,33,68;tau-labs,S,645,32,68;communityv3,S,637,32,72;
reti-pooling,S,625,31,64;bucket-cdp,S,624,31,64;granite,S,619,31,64;mev-capital,S,610,31,64;vishwa,S,583,29,64;3jane-lending,S,556,28,64;
bitlayer-ybtc-family,S,553,28,64;solv-strategies,S,541,27,64;flying-tulip-ftusd,S,513,26,68;armitage-by-wintermute,S,512,26,122;ipor-fusion,S,510,26,64;mystic-finance-lending,S,503,25,64;
d2-finance,S,493,25,64;gmx-solana,S,484,24,68;figure-markets-exchange,S,473,24,114;superearn,S,473,24,68;hylo-protocol,S,451,23,64;growihf,S,445,22,64;
liminal-basis,S,435,22,64;makina,S,417,21,64;temple,S,399,20,72;lightning-network,S,399,20,114;swan-dao,S,382,19,72;galaxy-curation,S,379,19,122;
hertzflow,S,361,18,72;y10k-capital,S,360,18,72;exponent-yield-exchange,S,350,18,64;hakutora,S,334,17,64;kava-mint,S,323,16,64;bisonfi,S,320,16,72;
turboflow-perps,S,317,16,64;curvance,S,312,16,118;strato-cdp,S,310,16,68;bulk,S,306,15,72;gami-labs,S,303,15,72;defindex,S,296,15,68;
phoenix-perp,S,286,14,68;tempo-stablecoin-dex,S,284,14,68;felix-cdp,S,279,14,64;hyperbeat-earn,S,276,14,64;firelight,S,266,13,68;block-analitica,S,266,13,64;
tessera-v,S,256,13,72;icarus-cl,S,255,13,72;ultrayield-vaults,S,252,13,64;ultrayield-curator,S,252,13,64;nemo-trading,S,239,12,72;keyrock,S,230,12,72;
stellar-amm,S,228,11,68;vena-finance,S,219,11,72;qearn,S,216,11,64;waterline,S,212,11,72;mezzanine,S,209,11,72;defa-by-invoicemate,S,206,10,68;
stellar-defi-hub,S,204,10,72;valos,S,203,10,122;subfrost,S,203,10,72;damm-capital,S,190,10,72;shift-defi,S,181,9,72;august-digital,S,168,8,72;
neutral-trade,S,158,8,64;goonfi,S,152,8,72;gamma-research,S,145,7,72;nuva,S,133,7,72;theo-network-thbill,S,127,6,64;agua,S,116,6,72;
anthias-labs,S,107,5,68;monolith-market,S,105,5,68;sharpbyte-capital,S,103,5,72;syntetika,S,102,5,72;exponent-risk-tranching,S,90,5,72;t3tris-finance,S,89,4,72;
manifest-trade,S,87,4,64;aftermath-aflp,S,87,4,68;alphagrowth,S,83,4,64;monarq,S,70,4,72;pangolins,S,68,3,72;loopscale-curation,S,65,3,72;
adrastea-validator,S,63,3,64;felix-vaults,S,58,3,64;plasma-saving-vaults,S,58,3,64;valantis-sthype-restaking,S,44,2,72;perena-vaults,S,39,2,68;exponent-strategy-vaults,S,28,1,72;
*/
(()=>{
'use strict';
var ST='stable',IM='implied',CN='contested',OU='outside',NU='num',TV='TVL',LV='live',TE='td';
var D=window.RADAR;
if(!D) return;
var ln=x=>x.length,F=(l,f)=>l.filter(f),lf=(l,f)=>ln(F(l,f)),sl=(l,a,b)=>l.slice(a,b),mp=(l,f)=>l.map(f),sr=(l,f)=>l.sort(f),jn=(l,f)=>l.join(f),app=document.getElementById('board'),ROWS=D.rows,RL=ln(ROWS),M=Math,R=M.round,C=M.ceil,L=M.log,X=M.max,A=M.abs,N=M.min,eo=r=>r.expected_per_farmer_usd,co=r=>r.farm_cost_usd,vo=r=>r.farm_verdict,io=r=>r.implied_value_usd,va=r=>r.value_if_launched_usd,ca=r=>r.farm_capital_usd,ga=r=>r.farm_gas_usd,ro=r=>r.launch_readiness,ho=r=>r.farm_hold_days,pOf=r=>r.launch_odds,po=r=>r.expected_airdrop_usd,ct=r=>r.category||'Other',f1=n=>n.toFixed(1),f2=n=>n.toFixed(2),f3=n=>n.toFixed(3),asc=(a,b)=>a-b,dlb=d=>d<0?'descending':'ascending',xo=r=>r.rank_range_lo<=20&&r.rank_range_hi>20,so=r=>r.slug,PT='pre-token',ALL='all',FRM='Farm',WCH='Watch',SKP='Skip',AL='aria-label',AH='aria-hidden',NM='name',CT='category',CH='chain',VD='verdict',sync=()=>{wrh();rn()},S={q:'',category:ALL,chain:ALL,verdict:ALL,tab:PT,sort:IM,dir:-1,liveSort:'mcap',liveDir:-1,selected:null},NF=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}),sum=(l,f=x=>x)=>l.reduce((a,r)=>a+f(r),0),hay=r=>jn([r.name,r.slug,r.category,jn((r.chains||[]),' ')],' ').toLowerCase(),med=(l,f=x=>x)=>{var t=sr(mp(l,f),asc),m=ln(t)>>1;return ln(t)%2?t[m]:(t[m-1]+t[m])/2};
var usd=n=>{
if(n==null||!isFinite(n)) return 'n/a';
if(A(n)>=1e9) return `$${f2(n/1e9)}B`;
if(A(n)>=1e6) return `$${f1(n/1e6)}M`;
if(A(n)>=1e3) return `$${R(n/1e3)}K`;
return NF.format(n);
}
var pct=n=>{
if(n==null||!isFinite(n)) return 'n/a';
return (n>0?'+' :'')+f2(n)+'%';
}
var fma=days=>{
if(days==null) return 'unknown';
if(days>=365) return f1(days/365)+'y';
return X(0,R(days))+'d';
}
var odf=(r,odds)=>{
if(!odds) return 1;
var age=r.age_days??365,cl=odds.category_logit[ct(r)];
if(cl==null) cl=L(odds.base_rate/(1-odds.base_rate));
var g=N(120,X(-60,r.change_7d??0)),cm=odds.category_momentum?.[ct(r)]??0,chs=r.chains||[],chm=0;
if(ln(chs)){
var s=0;
for(var k=0;k<ln(chs);k++){s +=odds.chain_momentum?.[chs[k]]??0}
chm=s/ln(chs);
}
var x=[M.log1p(age/365),cl,(L(r.tvl_usd)-odds.logtvl_mean)/odds.logtvl_sd,N(ln((r.chains||[])),5)/5,g/100,(L(r.tvl_usd)-L(X(age,30)/365))/5,cm,chm,ln(r.slug)],z=odds.intercept;
for(var i=0;i<9;i++) z +=odds.weights[i]*(x[i]-(odds.feature_mean[i]||0))/(odds.feature_sd[i]||1);
return X(0.02,N(0.98,1/(1+M.exp(-X(-30,N(30,z))))));
}
var imf=r=>{
var value=r.tvl_usd*r.peer_multiple,odds=R(odf(r,D.odds)*1e4)/1e4;
return X(1,R(value*odds));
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
if(g('dir')) S.dir=g('dir')==='asc'?1 :-1;
ok('tab',[PT,LV],'tab');
ok('ls','name tvl mcap'.split(' '),'liveSort');
if(g('ld')) S.liveDir=g('ld')==='asc'?1 :-1;
}
var wrh=()=>{
var params=new URLSearchParams(),ps=(k,v)=>params.set(k,v);
if(S.q) ps('q',S.q);
if(S.category !==ALL) ps(CT,S.category);
if(S.chain !==ALL) ps(CH,S.chain);
if(S.verdict!==ALL) ps('v',S.verdict);
if(S.selected) ps('p',S.selected);
if(S.sort!==IM||S.dir!==-1){ps('sort',S.sort);ps('dir',S.dir<0?'desc' :'asc')}
if(S.tab!==PT) ps('tab',S.tab);
if(S.liveSort!=='mcap'||S.liveDir!==-1){ps('ls',S.liveSort);ps('ld',S.liveDir<0?'desc' :'asc')}
var next=params.toString();
if(next) history.replaceState(null,'','#'+next);
else history.replaceState(null,'',location.pathname+location.search);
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
growth:r=>r.change_7d===null?Infinity :r.change_7d,
age:r=>r.age_days===null?Infinity :r.age_days,
readiness:ro,odds:pOf,
expected:eo,nethr:r=>econ(r).perHour,
verdict:r=>({Farm:3,Watch:2,Skip:1}[vo(r)]||0),
rank:r=>r.rank}[S.sort]||(io);
return sr(sl(list),(a,b)=>{
var av=get(a),bv=get(b);
if(av<bv) return -S.dir;
if(av>bv) return S.dir;
return S.sort===VD?a.rank-b.rank :a.slug<b.slug?-1 :a.slug>b.slug?1 :0;
});
}
var byV=v=>F(ROWS,r=>vo(r)===v);
var econ=r=>{
var x=eo(r),c=co(r),net=x-c,hours=(42+10*C(ho(r)/7))/60;
return {net,hours,perHour:net/hours,ratio:x/c,
pStar:x>0?c*pOf(r)/x:null};
}
var loc=n=>n.toLocaleString('en-US'),sg=n=>(n>=0?'+$' :'-$')+loc(A(R(n)));
var bnd=M.exp(D.validation.wf_model_median_abs_log_error);
var nbc=r=>{
var line=(o,label)=>{
if(!o) return null;
var t=L(r.tvl_usd/o.tvl_usd),m=L((va(r)/r.tvl_usd)/(va(o)/o.tvl_usd)),d=L(pOf(r)/pOf(o)),dom=sr([[TV,t],['multiple',m],['odds',d]],(x,y)=>A(y[1])-A(x[1]))[0][0];
return sub(`${label} #${o.rank} ${o.name}: log ratio ${f3(L(io(r)/io(o)))} = TVL ${f3(t)} + multiple ${f3(m)} + odds ${f3(d)} (largest term: ${dom})`);
}
return dsec('Why this rank',
h3(`Why #${r.rank}, not its rank neighbours`),
sub('Expected = TVL x all-in multiple (value/TVL) x odds, so each log gap splits exactly into those three terms (rounding only):'),
line(ROWS[r.rank-2],'vs above'),line(ROWS[r.rank],'vs below'));
}
var dnc=r=>{
var e=econ(r),weeks=C(ho(r)/7),tx=4+weeks+(jn(r.farm_steps).includes('two tranches')?1 :0);
return dsec('Downside economics',
h3('Downside first: what you can lose, what must be true'),
dc('spot-nums',
sc('Expected net (each - cost)',sg(e.net)),
sc('Net per active hour',`${sg(e.perHour)}/hr over ${f1(e.hours)}h active`),
sc('If no airdrop',`${usd(ga(r))} gas sunk; ${usd(ca(r))} capital parked, withdrawable after snapshot (protocol risk)`),
sc('Break-even odds p*',e.pStar===null?'n/a' :`${R(e.pStar*100)}% vs model ${R(pOf(r)*100)}%`+(e.pStar>1?' (>100%: impossible, even a certain launch loses)' :'')),
sc('Margin over 2x; haircut x/div '+f2(bnd)+' expected',sg(eo(r)-2*co(r))+'; '+usd(eo(r)/bnd)+' vs '+usd(co(r))+' cost'),
sc('At 5,000 farmers',`${usd(R(eo(r)/5))} each vs ${usd(co(r))} cost`)),
vo(r)===FRM?null :sub(`Hypothetical if farmed today; ${vo(r)} spends $0 until its trigger.`),
sub('p* not independent: p*/odds=cost/expected=1/ratio, how wrong odds can be, still break even. Net/hour=active minutes (42+10/wk incl.5m claim, all verdicts; upkeep/gas ceil weeks 35/49/63d per 30/45/60d holds); judge vs strip rate.'),
sub(`Gas ledger: >=${tx} implied tx (funding+entry(2 if two-tranche)+upkeep x${weeks}+withdraw+claim;some families more),exit/claim unpriced,so ${usd(ga(r))} gas <=$${f2(ga(r)/tx)}/tx; setup by capital, not chain: budget, not forecast. Opens on ${r.chains?.[0]||'its chain'}`+(r.chains?.length>1?`; ${ln(r.chains)-1} other chain(s): check cheaper first.` :', only listed chain.')));
}
var stc=r=>{
var c=co(r),x=eo(r),lines;
if(vo(r)===FRM) lines=[
`Review weekly + day ${ho(r)} (review, not exit; withdraw only after announced snapshot/claim, step 4, never calendar alone). Hold by listing age - younger, longer window (60d if <180d old, 45d if <1y, else 30d); this row ${ho(r)}d.`,
`Stop/downgrade: expected falls ${R((1-2*c/x)*100)}% below 2x, ${R((1-c/x)*100)}% below cost. Cross either: stop adding, exit after announced snapshot/claim.`,
'Risk stop: TVL -30%/7d, programme ending, or snapshot/token news = re-review now, pause deposits. 7d=momentum, not forecast; risk control, not signal.'+(r.change_7d<=-30?` TRIGGERED here (${f1(r.change_7d)}% 7d): pause deposits, re-review before any probe.` :'')];
else if(vo(r)===WCH) lines=[
`Trigger to Farm: expected +${R((2*c/x-1)*100)}% at ${usd(c)} clears 2x. Review weekly (monthly-triage outside top-12); farm only if met, not one good week. No capital till then.`,
`Stop to Skip: expected can fall ${R((1-c/x)*100)}% before not covering cost; cross it and this is a $0 observation row. TVL -30% in 7d or a programme ending triggers the same review early.`];
else lines=[`Trigger to Watch: expected +${R((c/x-1)*100)}% at the current ${usd(c)} hypothetical cost to cover (gap ${usd(c-x)}; tiny expected=huge %); +${R((2*c/x-1)*100)}% clears 2x Farm. Till then $0: weekly re-check, monthly triage (strip), on triggers.`];
return dsec('Trigger stop review rules',
h3('State machine: trigger / stop / review'),mp(lines,sub),
sub('Flip distances = ratio restated (threshold/ratio - 1), not new signal; new = dated review + stop rule.'));
}
var badge=v=>sn('verdict verdict-'+v.toLowerCase(),v);
var header=()=>el('header','top',
dc('brand',sn('mark'),sn('brand-name','Token Radar')),
dc('top-meta',
sp(`Snapshot ${D.as_of}`),
sp('DefiLlama protocol index'),
sp(D.model_version+' model')
)
);
var lede=()=>{
var farm=ln(byV(FRM)),watch=ln(byV(WCH)),skip=ln(byV(SKP));
return sec( 'lede',
dc(null,
eln('h1',D.board_size+' pre-token protocols ranked by expected value'),
eln('p',`The ${D.watchlist_size}-protocol watchlist (all at least $${R(D.floor_usd/1e6)}M TVL) plus ${D.early_size} rankable beyond it (20 $50M+, 138 below; 72 more $50M+ Lane C excluded, static). Expected = value if launched x odds. All ${D.accounting.total} in exactly one lane. Model, not promise.`)
),
dc('facts',
fact('Watchlist, all on board (checked below)',D.watchlist_size),
fact('Pre-token rows scored',D.board_size),
fact('Verdict: Farm / Watch / Skip',`${farm} / ${watch} / ${skip}`),
fact('Snapshot protocols (lanes below sum to it)',D.accounting.total),
fact('Odds AUC / Brier (slug)',`${D.validation.odds_auc} / ${D.validation.odds_brier}`),
fact('Walk-forward value vs flat','x'+f2(D.validation.wf_flat_median_abs_log_error/D.validation.wf_model_median_abs_log_error)+' better'),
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
sc('Launch odds',R(pOf(r)*100)+'%'),
sc('Expected each','$'+loc(eo(r))),
sc('Rank range',`#${r.rank_range_lo}-${r.rank_range_hi}`)
),
dc('spot-ready',
ss(`Launch readiness ${ro(r)}/100`),
dc({class:'bar',[AH]:true},el('i',{style:'width:'+ro(r)+'%'}))
)
);
});
return sec( 'spotlight',
dc('spot-head',
eln('h2','Top 10 overall (spotlight)'),
sub('Strongest expected. Each = expected x 5% pool / 1,000 farmers. Rank range: bootstrap 5-95th pct.')
),
dc('spot-grid',cards)
);
}
var sub=t=>el('p','sub',t),tbl=(cap,heads,tbody)=>dc('panel',dc('table-wrap',eln('table',el('caption','sub',cap),eln('thead',eln('tr',heads)),tbody)));
var dsec=(label,...k)=>sec({class:'detail-section',[AL]:label},...k);
var dc=(c,...k)=>el('div',c,...k),sn=(c,...k)=>el('span',c,...k),sp=(...k)=>sn(null,...k),eln=(t,...k)=>el(t,null,...k),sec=(c,...k)=>el('section',c,...k),btn=(a,...k)=>el('button',{type:'button',...a},...k);
var dv=(...k)=>dc(null,...k);
var ss=t=>sn('sub',t),h3=t=>eln('h3',t),td=t=>el(TE,NU,t),th=t=>el('th',{scope:'col'},t),fact=(k,v)=>dc('fact',sp(k),eln('b',v)),eq=(k,v)=>dv(sp(k),el('b',NU,v)),sc=(k,v)=>dv(sn('sub',k),el('b',NU,v)),catCh=(r,all)=>ct(r)+' on '+(r.chains&&ln(r.chains)?jn((all?r.chains :sl(r.chains,0,2)),', ')+(!all&&ln(r.chains)>2?` +${ln(r.chains)-2} more` :'') :'an unnamed chain');
var mks=(id,label,opts,cur,key)=>{
var sel=el('select',{id,[AL]:label,disabled:S.tab!==PT||null},
mp(opts,o=>el('option',{value:o[0],text:o[1],selected:o[0]===cur&&cur!==ALL||null})));
sel.onchange=()=>{S[key]=sel.value;sync()};
return sel;
}
var field=(id,label,node)=>dc('field',el('label',{for:id,text:label}),node);
var lns=()=>{
var a=D.accounting,b=a.live_priced+a.token_no_mcap,lane=(n,t,s)=>dc('lane',el('b',NU,n),sn('lane-title',t),ss(s));
return sec( {[AL]:'Three lanes: every protocol in exactly one lane'},
dc('lanes',
lane(a.ranked,'LANE A - RANKED PRE-TOKEN',`${D.watchlist_size}/${D.watchlist_size} watchlist + ${D.early_size} beyond it (138 below $50M, 20 at $50M+, static), ranked by expected value`),
lane(b,'LANE B - ALREADY TRADING, SET ASIDE',`${a.live_priced} priced live (mcap fact; peers) + ${a.token_no_mcap} token on record, no mcap (mostly versioned, static)`),
lane(a.excluded_pre_token,'LANE C - PRE-TOKEN BUT EXCLUDED','not candidates; itemised below, never one label')),
el('p','sub lane-eq',`${a.ranked} + ${b} + ${a.excluded_pre_token} = ${a.total}/${a.total}, each in exactly one lane. Lane C: `+mp(a.excluded_by_reason,e=>`${e.reason} ${e.count}`).join('; ')+'.'));
}
var ist=()=>{
var a=D.accounting,accounted=a.ranked+a.live_priced+a.token_no_mcap+a.excluded_pre_token,ranksOk=ROWS.every((r,i)=>r.rank===i+1&&r.rank_range_lo<=r.rank&&r.rank<=r.rank_range_hi&&(i===0||io(ROWS[i-1])>=io(r))),recomputeOk=lf(ROWS,r=>A(pOf(r)*va(r)-io(r))<=2&&A(io(r)*0.05-po(r))<=1&&A(po(r)/1e3-eo(r))<=1),costOk=lf(ROWS,r=>ca(r)+ga(r)===co(r)),verdictOk=lf(ROWS,r=>vo(r)===(eo(r)>=2*co(r)?FRM :eo(r)>=co(r)?WCH :SKP)),onBoard=new Set(mp(ROWS,so)),watchOk=lf(D.watchlist,slug=>onBoard.has(slug)),check=(label,ok)=>sn('check'+(ok?' check-ok' :' check-bad'),(ok?'\u2713 ' :'\u2717 ')+label);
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
var farm=byV(FRM),costs=sr(mp(ROWS,co),asc),medianCost=med(costs),farmEach=sr(mp(farm,eo),asc),medianEach=med(farmEach),watch=byV(WCH),skip=byV(SKP),out=sum(farm,co),gas=sum(farm,ga),cap=sum(farm,ca),exp=sum(farm,eo),hrs=sum(farm,r=>econ(r).hours),g2=lf(farm,r=>eo(r)>=2*(ca(r)+2*ga(r))),g3=lf(farm,r=>eo(r)>=2*(ca(r)+3*ga(r))),ex=n=>'$'+loc(n),thin=lf(farm,r=>econ(r).ratio<=2.5),near=lf(watch,r=>2*co(r)/eo(r)<=1.25),byExp=sr(sl(farm),(a,b)=>eo(b)-eo(a)),peak=delay=>{var L={};byExp.forEach((r,i)=>{var st=delay&&i>=20?1 :0,w=C(ho(r)/7);L[st]=(L[st]||0)+37;for(var k=st+1;k<=st+w;k++) L[k]=(L[k]||0)+10;L[st+w]=(L[st+w]||0)+5});var wk=Object.keys(L).reduce((a,k)=>L[k]>L[a]?k :a,'0');return [L[wk]/60,wk]},pAll=peak(0),p2=peak(1),delayed=sum(sl(byExp,20),eo)/exp,freedOf=l=>sum(F(l,r=>C(ho(r)/7)<=5),ca),freed1=freedOf(sl(byExp,0,20)),freed2=freedOf(sl(byExp,20)),nearCost=sum(F(watch,r=>2*co(r)/eo(r)<=1.25),co),bound=sr(mp(farm,r=>eo(r)/(co(r)+ca(r))),asc),col=(title,lines)=>dc('vcol',sn('strip-title',title),mp(lines,t=>sp(t)));
var fl=ln(farm),net=exp-out,cnt=(f,x)=>lf(farm,r=>f(r)>=x*co(r)),fac=y=>({2024:0.7897,2025:0.612,2026:0.3088}[y]||1),vin=mp(farm,r=>eo(r)*fac(sl((r.listed_at||''),0,4))),young=F(farm,r=>(r.listed_at||'')>='2024'),b2=lf(vin,(x,i)=>x<2*co(farm[i])),bc=lf(vin,(x,i)=>x<co(farm[i]));
var catMed={};D.live.forEach(r=>{(catMed[ct(r)]??=[]).push(r.mcap_usd/r.tvl_usd)});
for(var cc in catMed){var aa=sr(catMed[cc],asc);catMed[cc]=ln(aa)<3?0:ln(aa)%2?aa[ln(aa)>>1]:med(aa)}
var shr=r=>catMed[ct(r)]?eo(r)*N(1,catMed[ct(r)]/r.peer_multiple):eo(r),aff=F(farm,r=>shr(r)<eo(r)),shrNet=sum(farm,shr)-out,shrTop=new Set(mp(sl(sr(sl(ROWS),(a,b)=>shr(b)-shr(a)),0,40),so));
var late=sum(F(farm,r=>C(ho(r)/7)>5),ca),chn={};farm.forEach(r=>{(chn[r.chains?.[0]||'?']??=[]).push(r)});var chL=sr(mp(Object.entries(chn),([c,l])=>[c,l,sum(l,eo)]),(a,b)=>b[2]-a[2]),wBy=sr(sl(watch),(a,b)=>eo(b)-eo(a)),w12=sl(wBy,0,12),sk1=F(skip,r=>co(r)<=1.25*eo(r)),sk2=F(skip,r=>co(r)<=2*eo(r));
var bo=r=>xo(r)?CN:r.rank_range_hi<=20?ST:OU,probeCap=sum(farm,r=>bo(r)===ST?ca(r):25),ethP=sum(chL[0][1],r=>bo(r)===ST?ca(r):25),defer=sl(sr(F(chL[0][1],r=>bo(r)!==ST),(x,y)=>eo(x)-eo(y)),0,5),syb=k=>[sg(exp/k-out),lf(farm,r=>eo(r)/k>=co(r)),lf(farm,r=>eo(r)/k>=2*co(r))],layer=b=>{var sel=[],sp=0;sr(sl(byExp),(x,y)=>eo(y)/co(y)-eo(x)/co(x)).forEach(r=>{if(sp+co(r)<=b){sel.push(r);sp+=co(r)}});return[ln(sel),sp,f1(sum(sel,r=>eo(r)-co(r))/(net)*100)]},l5=layer(500),l10=layer(1e3),skA=sr(sl(sk1),(x,y)=>co(x)/eo(x)-co(y)/eo(y));
return sec( {class:'strip verdict-strip',[AL]:'Farm verdict economics'},
col('Economics',[
`Farm>=2x,Watch>=cost,Skip $0;only ${fl}/${RL} (${R(fl/RL*1e3)/10}%) clear 2x.Med cost ${usd(medianCost)}; med Farm expects ${usd(medianEach)} each`,
`All ${fl} Farm: ${ex(out)} out (${ex(gas)} gas + ${ex(cap)} parked), ${ex(exp)} expected, ${sg(net)} net(capital-lost)/ ${f1(hrs)}h, pre-staging (order governs; probe = same expected). All ${ln(skip)} Skip: ${sg(sum(skip,r=>econ(r).net))} - Skip=$0 why`,
`Capital bound: parked ${ex(cap)} lost atop cost (cost+capital ${ex(out+cap)}): covers it ${lf(bound,x=>x>=1)}/${fl} rows (median ${f2(med(bound))}x, min ${f2(bound[0])}x; ${lf(bound,x=>x>=2)}/${fl} clear 2x), portfolio ${sg(net-cap)}. Weighted, not guarantee: no launch+capital = ${sg(-out)} cash, bound ${sg(-out-cap)}`,
`Cat-shrink:cap live cat med(n>=3): ${ln(aff)}/40 Farm hit(carrying ${f2(sum(aff,eo)/exp*100)}% expected,cut ${f2((exp-(shrNet+out))/exp*100)}%), ${cnt(shr,1)}/40 cover, ${cnt(shr,2)}/40 2x, net ${sg(net)}->${sg(R(shrNet))} (${f1(shrNet/(net)*100-100)}%), top40 overlap ${lf(sl(ROWS,0,40),r=>shrTop.has(r.slug))}/40; uniform/1.31:${cnt(r=>eo(r)/1.31,1)}/40 cover,${cnt(r=>eo(r)/1.31,2)}/40 2x.Bound,unshrunk.`,
`Chain conc:${chL[0][0]} ${ln(chL[0][1])}/40 Farm, ${f1(chL[0][2]/exp*100)}% expected, ${ex(sum(chL[0][1],ca))} parked; top2 ${f1((chL[0][2]+chL[1][2])/exp*100)}%, HHI ${f3(sum(chL,x=>(x[2]/exp)**2))}; largest->0 nets ${sg(exp-chL[0][2]-out)}; 35% probe defers ${jn(mp(defer,so),', ')}`]),
dc('vcol',
sn('strip-title','Calendar,full-cap(42+10w/row)'),
sn('vbig num',sg((net)/hrs)+'/hr net'),
sp(`Setup37m+upkeep10m/wk+claim5m,peak(steps5-7 spreadable):all ${fl} once ${f1(pAll[0])}h wk ${pAll[1]}; 2 batches(top20, ${R(delayed*100)}% delayed) ${f1(p2[0])}h week ${p2[1]}`),
sp(`Capital frees snapshot/claim(step4):2-batch ${ex(freed1)} wk5+ ${ex(freed2)} wk6(once ${ex(freed1+freed2)} wk5);wk5 freed covers near Watch ${ex(nearCost)} ${f1(freed1/nearCost)}x; ${ex(late)} 45/60d later`),
sp(`Vintage:${ln(young)}/40 Farm 2024+= ${f2(sum(young,eo)/exp*100)}% expected;stress (2024/25/26 x0.79/0.612/0.309, older x1) cuts ${ex(exp)}->${ex(R(sum(vin)))}, ${b2}/40 <2x,${bc}/40 <cost.B1: ${40-b2} 2x stressed,probe;B2: ${b2} stress-fail,await cohort.Scenario:odds price age.`)),
col('Claim/ops',[
`On announcement log deadline/vesting/eligibility;verify domain via own bookmark(never-pay/seed ${RL}/${RL})`,
`Claim log 5m/row in ${f1(hrs)}h: ${sg((net)/hrs)}/hr, not ${sg((net)/(hrs-fl*5/60))}/hr without it`,
`Monitor:Watch ${f1(ln(watch)*10/60)}h/wk; 2h/wk top-12 covers ${lf(w12,r=>2*co(r)<=1.25*eo(r))}/${near} near,${f1(sum(w12,eo)/sum(watch,eo)*100)}% Watch exp;Skip alert ${ln(sk1)} <=1.25x TVL (${ln(sk2)} <=2x), rest monthly`,
`Crowding(1 wallet):2k net ${syb(2)[0]} (${syb(2)[1]}/40 cover,${syb(2)[2]}/40 2x);5k ${syb(5)[0]};10k ${syb(10)[0]};break-even~${loc(R(10*exp/out)*100)} farmers;gas x2 ${g2}/40,x3 ${g3}/40 Farm`])
);
}
var slb=k=>{k=k||S.sort;return ({implied:'expected value',rank:'model rank',expected:'expected each',nethr:'net/active hour',odds:'launch odds',readiness:'readiness',tvl:TV,growth:'7-day growth',age:'age',name:NM,verdict:VD,mcap:'market cap'}[k]||k)}
var controls=()=>{
var categories=sr([...new Set(mp(ROWS,ct))]),search=el('input',{type:'search',id:'q',placeholder:'Search name, category or chain',value:S.q,[AL]:'Search the board'});
search.oninput=()=>{S.q=search.value;S.focusSearch=true;S.caret=search.selectionStart;sync()};
var select=mks(CT,'Filter by category',[[ ALL,'All categories'],...categories.map(c=>[c,c])],S.category,CT),chains=sr([...new Set(ROWS.flatMap(r=>r.chains||[]))]),chain=mks(CH,'Filter by chain',[[ ALL,'All chains'],...chains.map(c=>[c,c])],S.chain,CH),verdict=mks(VD,'Filter by farm verdict',[[ALL,'All verdicts'],[FRM,FRM],[WCH,WCH],[SKP,SKP]],S.verdict,VD),tabBtn=(tab,label)=>btn( {'aria-pressed':S.tab===tab,text:label,onclick:()=>{S.tab=tab;sync()}}),pre=tabBtn(PT,'Pre-token'),live=tabBtn(LV,'Live token');
return dc('controls',
field('q','Search',search),
field(CT,'Category',select),
field(CH,'Chain',chain),
field(VD,'Verdict',verdict),
dc('field',btn({class:'button',text:'Top',onclick:()=>scrollTo({top:0,behavior:'smooth'})})),
dc('field',btn({class:'button',text:'CSV',onclick:()=>{var csv='rank,slug,verdict,odds,exp,cost\n'+rows().map(r=>[r.rank,r.slug,r.farm_verdict,r.launch_odds,r.expected_per_farmer_usd,r.farm_cost_usd].join(',')).join('\n');Object.assign(document.createElement('a'),{href:URL.createObjectURL(new Blob([csv])),download:'radar.csv'}).click()}})),
dc('field',ss('Token status'),dc('tabs',pre,live)),
sn('count',S.tab===PT?ln(rows())+' matching protocols, sorted by '+slb()+' '+dlb(S.dir) :ln(lvr())+' live-token protocols, sorted by '+slb(S.liveSort)+' '+dlb(S.liveDir)+' (search applies; category/chain/verdict filters are pre-token only)')
);
}
var shd=(key,label,live)=>{
var cur=live?S.liveSort :S.sort,dir=live?S.liveDir :S.dir;
return el('th',{scope:'col','aria-sort':cur===key?dlb(dir) :null,class:cur===key?'sorted' :null},
btn( {onclick:()=>{
var firstDir=[NM,'rank','age'].includes(key)?1 :-1;
if(live){if(S.liveSort===key) S.liveDir=-S.liveDir;else {S.liveSort=key;S.liveDir=firstDir}}
else if(S.sort===key) S.dir=-S.dir;else {S.sort=key;S.dir=firstDir}
sync();
}},
label,
cur===key?sn({[AH]:true,text:dir<0?' \u25bc' :' \u25b2'}) :null
)
);
}
var bdt=()=>{
var list=srt(rows());
if(!ln(list)){
return dc('panel',dc('empty',
eln('h2','No match for that filter'),
eln('p','Clear search or pick another category.'),
btn( {class:'button primary',text:'Clear filters',onclick:()=>{S.q='';S.category=ALL;S.chain=ALL;S.verdict=ALL;sync()}})
));
}
var max=X(...ROWS.map(io))||1,tbody=eln('tbody',mp(list,(r,pos)=>{
var growth=r.change_7d===null?'n/a' :pct(r.change_7d),growthClass=r.change_7d===null?'' :r.change_7d>=0?'pos' :'neg',tr=el('tr',{
'data-selected':S.selected===r.slug,
tabindex:0,
onclick:()=>opd(r.slug),
onkeydown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();opd(r.slug)}}
},
el(TE,NU,dc(NM,sp(`#${r.rank} (${r.rank_range_lo}-${r.rank_range_hi})`+((S.sort!==IM||S.dir!==-1)?` pos ${pos+1} \u0394${pos+1-r.rank>=0?'+':''}${pos+1-r.rank}`:'')),ss(xo(r)?CN:r.rank_range_hi<=20?ST:OU))),
eln(TE,dc(NM,
eln('b',r.name),
ss(catCh(r))
)),
td(usd(r.tvl_usd)),
el(TE,'num '+growthClass,growth),
td(fma(r.age_days)),
eln(TE,dc(IM,
dc({class:'bar',[AH]:true},el('i',{style:'width:'+X(3,R((M.log10(X(io(r),1e5))-5)/(M.log10(max)-5)*100))+'%'})),
sn(NU,usd(io(r)))
)),
td(R(pOf(r)*100)+'%'+(pOf(r)===0.02?' floor' :'')),
td(ro(r)+'/100'),
td('$'+loc(eo(r))),
td(sg(econ(r).perHour)+'/hr'),
eln(TE,badge(vo(r)))
);
return tr;
}));
var filt=jn(F([S.category!==ALL?S.category :'',S.chain!==ALL?S.chain :'',S.verdict!==ALL?S.verdict :'',S.q?'"'+S.q+'"' :''],Boolean),', '),barFloor=lf(ROWS,r=>R((M.log10(X(io(r),1e5))-5)/(M.log10(max)-5)*100)<=3),evs=mp(sl(ROWS,0,50),r=>r.expected_value_usd),gaps=sr(mp(sl(evs,1),(e,i)=>(evs[i]-e)/evs[i]),asc);
return tbl(`Pre-token protocols${filt?' filtered: '+filt :''}, sorted ${slb()} ${dlb(S.dir)} (ties slug A-Z;bars log10 $100K-$1M-$10M-max ${usd(max)},${barFloor} at 3% floor;pos/\u0394 vs rank off-default;Net/hr=(expected-cost)/hr). Expected each=x5%/1,000 farmers. Tag stable/contested/outside=inside/crossing/below top-20 (${lf(ROWS,xo)}/198 cross;Farm ${lf(byV(FRM),xo)}/40 contested,2 stable,6 outside static;staged in detail). Top-50 EV gaps median ${f2(gaps[24]*100)}%,${lf(gaps,g=>g<0.05)}/49 <5%;top-20 ranges overlap 19/19 pairs(static);net rerank swaps 2/20(static). Select for detail.`,
mp([['rank','Rank'],[NM,'Protocol'],['tvl',TV],['growth','7d'],['age','Age'],[IM,'Expected value'],['odds','Launch odds'],['readiness','Readiness'],['expected','Expected each'],['nethr','Net/hr'],[VD,'Verdict']],([k,l])=>shd(k,l)),tbody);
}
var lvr=()=>{
var q=S.q.trim().toLowerCase();
return sr(F(D.live,r=>{
if(!q) return true;
return hay(r).includes(q);
}),(a,b)=>{
var k=S.liveSort,av=k===NM?a.name.toLowerCase() :k==='tvl'?a.tvl_usd :a.mcap_usd,bv=k===NM?b.name.toLowerCase() :k==='tvl'?b.tvl_usd :b.mcap_usd;
return av !==bv?(av<bv?-1 :1)*S.liveDir :a.slug<b.slug?-1 :1;
});
}
var lvt=()=>{
var list=lvr(),tbody=eln('tbody',mp(list,r=>eln('tr',
td(LV),
eln(TE,dc(NM,eln('b',r.name),ss(catCh(r)))),
td(usd(r.tvl_usd)),
el(TE,'num '+(r.change_7d!==null&&r.change_7d>=0?'pos' :'neg'),pct(r.change_7d)),
td(usd(r.mcap_usd)),
eln(TE,sn('status','already trades'))
)));
return tbl(`Token live: already trade;market cap is fact,not model.Set aside from pre-token ranking;peers for multiples (peer table,pre-token tab),sorted ${slb(S.liveSort)} ${dlb(S.liveDir)}.`,
[th('Status'),shd(NM,'Protocol',1),shd('tvl',TV,1),th('7d'),shd('mcap','Market cap',1),th('Token')],tbody);
}
var frl=()=>{
var flip=f=>F(mp(ROWS,r=>{var c={...r};f(c);var e=eo(r)*odf(c,D.odds)/odf(r,D.odds);return [r,e >=2*co(r)?FRM :e >=co(r)?WCH :SKP]}),x=>x[1] !==vo(x[0])),ageF=flip(c=>{c.age_days=(c.age_days??365)+30}),momF=flip(c=>{c.change_7d=0}),momFarm=F(momF,x=>vo(x[0])===FRM),trans=(a,b)=>lf(momF,x=>vo(x[0])===a&&x[1]===b),bothF=flip(c=>{c.age_days=(c.age_days??365)+28;c.change_7d=0}),down7=F(bothF,x=>vo(x[0])===FRM),both7=flip(c=>{c.age_days=(c.age_days??365)+7;c.change_7d=0}),down7d=F(both7,x=>vo(x[0])===FRM);
return sub(`Freshness(recomputed) ${D.as_of};age+30d flips ${ln(ageF)},growth=0 flips ${ln(momF)} (${ln(momFarm)} Farm),age+28d+growth=0 flips ${ln(bothF)} (recomputed,actions in detail)`)
}
var mds=()=>{
var v=D.validation,O=D.odds,w=i=>f2(O.weights[i]),wfM=v.wf_model_median_abs_log_error,wtr=v.odds_wf_n_train,wte=v.odds_wf_n_test,mme=v.model_median_abs_log_error,wff=v.wf_flat_median_abs_log_error,wfl=v.wf_loglog_median_abs_log_error,peerRows=mp(D.peer_multiples,p=>{
return eln('tr',
eln(TE,p.category),
td(p.n),
td(p.multiple.toFixed(4)+'x')
);
});
var ov=(key,n)=>{var top=new Set(mp(sl(sr(sl(ROWS),(a,b)=>b[key]-a[key]),0,n),so));return lf(sl(ROWS,0,n),r=>top.has(r.slug))},farm=byV(FRM),surv=(d,x)=>lf(farm,r=>eo(r)/d>=x*co(r)),bandWf=M.exp(wfM),bandSlug=M.exp(mme),hiOdds=F(farm,r=>pOf(r)>0.54),hiDrop=F(hiOdds,r=>eo(r)*0.75<2*co(r)),peerN={};D.live.forEach(r=>{var c=ct(r);peerN[c]=(peerN[c]||0)+1});var thinPeer=F(farm,r=>(peerN[ct(r)]||0)<=3),zeroPeer=F(thinPeer,r=>!peerN[ct(r)]),fourPeer=F(farm,r=>(peerN[ct(r)]||0)===4),farmExp=sum(farm,eo),ex2=n=>'$'+loc(R(n)),farmOut=sum(farm,co),farmCap=sum(farm,ca),thinExp=sum(thinPeer,eo),corr=(a,b)=>{var m=x=>sum(x,y=>y)/ln(x),ma=m(a),mb=m(b);return a.reduce((s,x,i)=>s+(x-ma)*(b[i]-mb),0)/M.sqrt(a.reduce((s,x)=>s+(x-ma)**2,0)*b.reduce((s,y)=>s+(y-mb)**2,0))},rankOf=a=>{var r=[],t=sr(mp(a,(x,i)=>[x,i]),(p,q)=>p[0]-q[0]);t.forEach((p,i)=>{var j=i,k=i;while(j+1<ln(t)&&t[j+1][0]===p[0])j++;while(k>0&&t[k-1][0]===p[0])k--;r[p[1]]=(k+j)/2});return r},lo=mp(ROWS,r=>L(pOf(r))),lm=mp(ROWS,r=>L(r.peer_multiple)),rd=mp(ROWS,ro),od=mp(ROWS,pOf),ev=mp(ROWS,r=>r.expected_value_usd),fi=F(mp(ROWS,(r,i)=>vo(r)===FRM?i:-1),i=>i>=0),fl=r=>r.tvl_usd*0.2632*pOf(r)/2e4,lg=r=>M.exp(6.9646+0.5223*L(r.tvl_usd))*pOf(r)/2e4,dfl=F(farm,r=>fl(r)<2*co(r)||lg(r)<2*co(r)),aged=F(ROWS,r=>r.age_days>0),bo=r=>xo(r)?CN:r.rank_range_hi<=20?ST:OU,probe=F(farm,r=>bo(r)!==ST),stable=F(farm,r=>bo(r)===ST),wid=F(farm,r=>r.rank_range_hi-r.rank_range_lo>30),thinP=F(farm,r=>eo(r)/co(r)<=2.5),facY=r=>({2024:0.7897,2025:0.612,2026:0.3088}[+sl((r.listed_at||'0'),0,4)]||1),vinB2=F(farm,r=>eo(r)*facY(r)<2*co(r)),axes=[probe,dfl,wid,thinP,hiDrop,vinB2],union=new Set(axes.flatMap(l=>mp(l,so))),noWarn=F(farm,r=>sl(axes,1).every(l=>!l.includes(r))),probeCap=sum(farm,r=>bo(r)===ST?ca(r):25),vinSum=sum(farm,r=>eo(r)*facY(r)),stop=F(farm,r=>r.change_7d<=-30),nearStop=F(farm,r=>r.change_7d<=-25&&r.change_7d>-30),wc=r=>lf(sl(axes,1),l=>l.includes(r)),zeroP=F(noWarn,r=>bo(r)!==ST),hi3=F(farm,r=>wc(r)>=3),catL=sr(mp(Object.entries(farm.reduce((m,r)=>((m[ct(r)]??=[]).push(r),m),{})),([c,l])=>[c,l,sum(l,eo)]),(a,b)=>b[2]-a[2]),catDef=sl(sr(sl(catL[0][1]),(a,b)=>eo(a)-eo(b)),0,3),chD=sl(sr(F(probe,r=>r.chains?.[0]==='Ethereum'),(a,b)=>eo(a)-eo(b)),0,5),gov=r=>[stop,chD,catDef].some(l=>l.includes(r))?0:bo(r)===ST||!wc(r)?ca(r):wc(r)<3?25:12.5,depC=sum(farm,gov),depG=sum(F(farm,r=>gov(r)>0),ga),mid=F(farm,r=>wc(r)>0&&wc(r)<3),shock=f=>lf(sl(ev,0,40),e=>ln(F(ev,o=>o>e*f))<41),div=sr(F(ROWS,r=>r.rank>100),(a,b)=>ro(b)-ro(a))[0],sigma=wfM/0.6745,seed=42,nets=[[],[],[]],rnd=()=>{seed=(M.imul(seed,1103515245)+12345) >>> 0;return seed/2**32},gauss=()=>M.sqrt(-2*L(rnd()||1e-9))*M.cos(2*M.PI*rnd());
for(var sim=0;sim<2e4;sim++){
var z0=gauss(),tot=[0,0,0],h=sigma*sigma/2;
farm.forEach(r=>{if(rnd()<pOf(r)){
var pay=eo(r)/pOf(r),z=gauss();
tot[0] +=pay;tot[1] +=pay*M.exp(sigma*z-h);
tot[2] +=pay*M.exp(sigma*(M.sqrt(0.3)*z0+M.sqrt(0.7)*z)-h);
}});
nets.forEach((a,k)=>a.push(tot[k]-farmOut));
}
var [d0,d1,d2]=mp(nets,a=>{sr(a,asc);return [f1(lf(a,x=>x>0)/200),sg(a[1e4]),sg(a[1e3]),sg(sum(a)/ln(a)),f1(lf(a,x=>x+farmCap>0)/200),sg(a[0])]});
return sec( 'panel model',
eln('h2','How expected value is computed'),
sub('One function scores all rows;nothing by name.Exclusions=Lane C.'),
h3('1. Value model: worth if launched'),
dc('formula',
`expected=value-if-launched x odds;value=N1 ensemble on ${v.n_live} priced live`
),
sub(`N1 priced live,log:log(mcap)=${v.loglog_intercept}+${v.loglog_slope} x log(TVL)+shrunk category residuals, flat blend, saturation, slug-kinship, cat/sector/quantile experts, chain adj., listing burst. Growth/maturity in multiple (fields 1.0 198/198). TVL = scale, not mcap.`),
h3('2. Launch odds:propensity,not promise'),
sub(`Launch odds logistic (live=1, pre-token=0; n=${O.n_live}+${O.n_pre}). Features: log age yrs (${w(0)}), category launch-rate logit (${w(1)}, shrunk k=500), std log TVL (${w(2)}), chains/5 (${w(3)}), 7d growth/100 (${w(4)}), TVL velocity (${w(5)}), category/chain 24m momentum (${w(6)}/${w(7)}), slug length (${w(8)}). ${D.accounting.token_no_mcap} unpriced in neither fit. Odds clip 2-98%.`),
sub(`Propensity, not hazard (no launch dates). WF weak (AUC ${v.odds_wf_auc}); slug (AUC ${v.odds_auc}) ~0.75. Higher = leakage, not done.`),
h3('3. Validation and uncertainty'),
sub(`Validation: held-out, refit/score. Value WF (${v.wf_n_train} pre-2024-06-01, ${v.wf_n_test} after; undated in neither): median |log err| ${wfM} N1, x${f2(wff/wfM)} vs same-split flat ${v.wf_flat_median_multiple}x (${wff}), x${f2(wfl/wfM)} vs log-log (${wfl}). Slug value (${v.n_train}/${v.n_test} of ${v.n_live}): ${mme} vs flat ${v.flat_median_multiple}x (${v.flat_median_abs_log_error}). Odds slug (${v.odds_n_train}/${v.odds_n_test}): AUC ${v.odds_auc} Brier ${v.odds_brier}; WF (${wtr}/${wte}): ${v.odds_wf_auc}/${v.odds_wf_brier}. Slug N1 loses to plain fit (${v.loglog_median_abs_log_error}); R^2 (log-space corr^2, not 1-SSres/SStot) ${v.model_r2} slug/${v.wf_model_r2} WF; selected on these splits = selection-optimistic: rough ranking, not price.`),
sub(`Calibration (slug quintiles n=47/bin): pred 0.02/0.08/0.17/0.38/0.71 vs realised 0.04/0.13/0.26/0.38/0.53, top overstated (x1.34; 25/47, +-0.14 95%). Haircut ${ln(hiOdds)} Farm >0.54 odds x0.75: ${ln(hiOdds)-ln(hiDrop)} still clear 2x; ${jn(mp(hiDrop,r=>'#'+r.rank+' '+r.slug),', ')} drop to Watch. AUC hid this; queue, not refit.`),
sub(`Driver audit: log(exp) = logTVL + logmult + logodds; shares 61/45/-6% (corr -0.71). Not TVL sort (Spearman 0.45): TVL top-10/40 in expected top-10/40 ${ov('tvl_usd',10)}/${ov('tvl_usd',40)}; value-only ${ov('value_if_launched_usd',10)}/${ov('value_if_launched_usd',40)}, odds-only ${ov('launch_odds',10)}/${ov('launch_odds',40)}. Med odds top-40 ${f3(med(sl(ROWS,0,40),pOf))} vs ${f3(med(sl(ROWS,40),pOf))} rest - propensity makes shortlist. Multiples (med 0.269, p90 0.690, max 1.422) vs live mcap/TVL (p75 1.047, p90 2.956); 0/198 > p90: shrinks.`),
sub(`Independence: corr(log odds, log multiple) ${f3(corr(lo,lm))}, corr(log odds, log TVL) ${f3(corr(lo,mp(ROWS,r=>L(r.tvl_usd))))} (not proof). Age corr(age, multiple) ${f2(corr(mp(aged,r=>r.age_days),mp(aged,r=>r.peer_multiple)))} vs corr(log age, odds) +${f2(corr(mp(aged,r=>L(r.age_days)),mp(aged,pOf)))} (n=${ln(aged)}) - vintage mostly odds-side.`),
sub('Decision-pair audit (static offline; 470 universe not in data): 34.89% of 30,210 dated pos/neg pairs same-vintage (|age gap|<=365d); headline AUC mostly grades age gaps. Log-age 0.7461 all pairs -> 0.5865 same-vintage -> 0.4620 vs mature (>730d) negatives. Category survives: board cat_logit (k=500 shrunk) 0.6912 -> 0.7291 same-vintage; LOO peer rate (dated 413, k=20) 0.6099 -> 0.6426; slug length flat 0.6124 -> 0.6119. Weights unchanged (category +1.01, age +0.49): age still ranks, earns less on decision pairs. Expiry (era AUC): 7d change flips sign (0.294-0.574, nulls excluded), chains 0.478-0.491 in 2024+, slug reverses <=2022 (0.447); expired signals flagged, not refit.'),
sub('AUC stability (static offline, fixed protocol): headline = slug 0.7558 + WF 0.7060 only. Bootstrap 95% CI slug 0.686-0.825, WF 0.619-0.789 - quote the interval, not the 3rd decimal. Era AUC (slug-test) 2022-23 0.763 vs 2024+ 0.699 tracks base-rate collapse 52%->15%, a clock effect. Same-vintage decision pairs score 0.668 vs 0.805 cross-vintage: 0.67 is the AUC farm decisions actually use, hence haircut + review queue instead of a refit.'),
sub(`Error band: WF med |log error| ${wfM} = typical x/div ${f2(bandWf)} (slug ${f2(bandSlug)}); not a bound. Haircut Farm expected by ${f2(bandWf)}: ${surv(bandWf,2)}/${ln(farm)} still clear 2x, ${surv(bandWf,1)}/${ln(farm)} clear 1x. ${ln(farm)-surv(bandWf,2)} failures = fragile tail.`),
sub(`TVL-shock (own TVL shocked; noise): -10% keeps ${shock(0.9)}/40 top-40, -25% keeps ${shock(0.75)}/40, ${lf(farm,r=>eo(r)*0.75<2*co(r))}/40 Farm drop below 2x (${lf(farm,r=>eo(r)*0.75<co(r))}/40 below cost). None to Skip on noise alone.`),
sub(`Simple-model bound: flat 0.2632x flips ${lf(farm,r=>fl(r)<2*co(r))}/40 Farm below 2x, log-log ${lf(farm,r=>lg(r)<2*co(r))}/40; either flips ${ln(dfl)}/40 carrying ${f1(sum(dfl,eo)/farmExp*100)}% expected (ranks ${dfl[0].rank}-${dfl[ln(dfl)-1].rank}, all $25 probe), both clear 2x on ${40-ln(dfl)}/40. Flat Farm-40 $${loc(R(sum(farm,fl)))} (~${f1(sum(farm,fl)/farmExp)}x), ${lf(ROWS,r=>fl(r)>=2*co(r))} Farm board-wide.`),
sub(`Warning ledger: probe (${ln(probe)}) + five axes - model flip (${ln(dfl)}), width>30 (${ln(wid)}), thin-ratio (${ln(thinP)}), hi-odds (${ln(hiDrop)}), vintage (${ln(vinB2)}) - same probe rows (union ${union.size}); ${ln(stable)} stable carry ${f1(sum(stable,eo)/farmExp*100)}% expected, zero warnings. Non-additive: no stacked haircut.`),
sub(`Execution order (pause>cap>warning; probe ${ln(probe)}):risk stop - ${jn(mp(stop,r=>'#'+r.rank+' '+r.slug+' ('+f1(r.change_7d)+'% 7d, odds '+pOf(r)+' board max, '+f1(eo(r)/co(r))+'x)'),', ')} past -30% (7d clipped -60): pause, re-review; near ${jn(mp(nearStop,r=>r.slug+' '+f1(r.change_7d)+'%'),', ')}. Envelope: capital ${ex2(probeCap)} + gas ${ex2(sum(farm,ga))} sunk = ${ex2(probeCap+sum(farm,ga))} pre-release(probe gas ${ex2(sum(probe,ga))}=${f1(sum(probe,ga)/(25*ln(probe))*100)}% of ${ex2(25*ln(probe))} probe capital; capital returns,gas not); steps fund $${N(...farm.map(ca))}-$${X(...farm.map(ca))}, $25 eligibility unconfirmed. Tiers: 0-warning ${ln(zeroP)} (${jn(mp(zeroP,so),', ')}, ${f1(sum(zeroP,eo)/farmExp*100)}%) full after clean weekly check; 1-2 ${ln(mid)} (${f1(sum(mid,eo)/farmExp*100)}%) $25; >=3 ${ln(hi3)} (${jn(mp(hi3,so),', ')}, ${f1(sum(hi3,eo)/farmExp*100)}%) $12.50 half-probe($25 min=>defer) (corr ${f2(corr(mp(farm,wc),mp(farm,r=>eo(r)/co(r))))} Farm-wide, partly ratio shadow). Category cap: ${catL[0][0]} ${ln(catL[0][1])}/40=${f1(catL[0][2]/farmExp*100)}% expected (HHI ${f3(sum(catL,x=>(x[2]/farmExp)**2))}; capital ${f1(sum(catL[0][1],ca)/farmCap*100)}% full/${f1(sum(catL[0][1],r=>bo(r)===ST?ca(r):25)/probeCap*100)}% probe - binds expected); 20% defers ${jn(mp(catDef,so),', ')} (fewest), leaving ${f1((catL[0][2]-sum(catDef,eo))/(farmExp-sum(catDef,eo))*100)}% deployed, disjoint chain deferrals. Deployed: capital ${ex2(depC)}+gas ${ex2(depG)}=${ex2(depC+depG)} out (${ex2(depC+depG-sum(F(hi3,r=>gov(r)>0),r=>gov(r)+ga(r)))} if >=3 defer).`),
sub(`Portfolio MC20k seeded; odds=prob, payoff=exp/odds, nets incl. $${loc(farmCap)} parked lost):Bernoulli P(net>0) ${d0[0]}% (20,000/20,000, min ${d0[5]}(sample),median ${d0[1]}, 5th pct ${d0[2]}; +value error(lognormal sigma ${f2(sigma)} mean-preserving):${d1[0]}%, median ${d1[1]}, 5th ${d1[2]}; +shock rho=0.3(value only):${d2[0]}%, median ${d2[1]}, 5th ${d2[2]}. Capital back: add $${loc(farmCap)}/net, P(net>0) ${d0[4]}%/${d1[4]}%/${d2[4]}%. Expected net ${sg(farmExp-farmOut)}=mean(sample ${d0[3]}/${d1[3]}/${d2[3]}); odds uncalibrated,1,000 farmers/5%.`),
frl(),
sub(`Check60s:R recomputed,S static,T constants-execution$=R x T.Start:${D.accounting.total}=${D.accounting.ranked}+${D.accounting.live_priced}+${D.accounting.token_no_mcap}+${D.accounting.excluded_pre_token}; Farm ${ln(farm)}/Watch ${ln(byV(WCH))}/Skip ${ln(byV(SKP))} by 2x rule; capital+gas=total ${RL}/${RL}; step costs sum offline ${RL}/${RL}.`),
sub('Rank ranges: 20 bootstraps; 5-95th pct. Wide = fragile.'),
sub(`Readiness:age25/TVL25/7d20/chains15/peers15.Pool=expected x ${(D.airdrop_share*100)}% / ${D.airdrop_farmers} farmers. Farm >=2x, Watch >=cost, else Skip $0. Capital $50-$150 (to $250 at $5B+ TVL)+gas (setup+$2/wk), steps sum total. 1,000 farmers optimistic; 10,000+downside/state/gas in detail.`),
sub(`Readiness-odds: corr(readiness, odds) ${f3(corr(rd,od))} (Spearman ${f3(corr(rankOf(rd),rankOf(od)))}); median readiness Farm ${med(farm,ro)} vs Skip ${med(byV(SKP),ro)}; yet ${div.slug} (readiness ${ro(div)}) #${div.rank}, ${R(pOf(div)*100)}% odds floor. Readiness=checklist, odds=priced; rank by expected.`),
sub('Three lanes, one accounting. Expected = estimate, not promise; "no token on record" = snapshot records none.'),
h3('Peer multiples by category (live, raw median mcap/TVL)'),
sub('Raw median mcap/TVL asc, not row multiple.'),
dc('table-wrap',
el('table','peers',
eln('thead',eln('tr',th('Category'),th('Live peers'),th('Multiple'))),
eln('tbody',peerRows)
)
),
sub(`Thin peer support (recomputed, ${ln(D.live)} live peers): table: board categories with 5+ peers only (${ln(D.peer_multiples)} categories, ${D.peer_multiples.reduce((a,p)=>a+p.n,0)}/${ln(D.live)} peers). ${ln(thinPeer)}/${ln(farm)} Farm rows have <=3 category peers, carrying $${loc(thinExp)} (${R(thinExp/farmExp*100)}%) of Farm expected; ${ln(zeroPeer)} none (${jn(mp(zeroPeer,r=>r.slug+', '+r.category),'; ')}), #1 ${ROWS[0].slug} (${ROWS[0].category}) has ${peerN[ROWS[0].category]||0}. ${ln(fourPeer)} more at exactly 4 peers, between thin (<=3) and table (>=5; readiness uses >=5). Review queue, not death sentence: multiples rest mostly on global/sector/chain/kinship experts, not local peers.`)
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
if(!inView){view=ROWS;vi=r.rank-1}
var nvb=(r,label)=>r?btn( {class:'close navb',text:label+' #'+r.rank+' '+r.name,onclick:()=>opd(r.slug)}) :ss(label+' -'),viewName=S.tab===LV?'pre-token view' :'current view';
dialog.append(dc('detail-nav',nvb(view[vi-1],'\u2039'),ss((vi+1)+' of '+ln(view)+(inView?' in '+viewName :' in full board (filtered out of '+viewName+')')),nvb(view[vi+1],'\u203a')),
dc('verdict-line',
badge(vd),
ss(`Expected $${loc(eo(r))} each (pool ${usd(po(r))} / 1,000 farmers) against a farm cost of ${uc}`)
),
nbc(r),
dsec(null,
h3('Farm plan'),
sub(vd===SKP?'Skip: observation plan, $0 spent. Farming would cost '+uc+' ('+ua+' capital + '+ug+' gas over '+ho(r)+' days); step/state-machine triggers = same bar, state machine governs.'
:vd===WCH?'Watch: $0 now, do not deposit yet. Steps below are contingent on the state-machine trigger (then '+uc+' = '+ua+' capital + '+ug+' gas over '+ho(r)+' days; this row ratio '+f2(eo(r)/co(r))+'x, step 7 generic line superseded); until then 10m/wk if followed, else monthly triage (strip); excluded from calendar/portfolio (Farm only). Steps verbatim from board.json.'
:'Total cost '+uc+' ('+ua+' capital + '+ug+' gas over '+ho(r)+' days), expected '+usd(eo(r))+'/farmer. Steps verbatim.'),
vd===FRM?sub(xo(r)||r.rank_range_hi>20?'Staged capital ('+(xo(r)?CN:OU)+' band): $25 probe now unless execution order pauses/defers/halves it (model governs), rest only if weekly review still clears 2x.':'Stable band (range inside top-20): full capital per plan.'):null,
el('ol','steps',mp(steps,s=>{
var at=s.indexOf(' Cost: '),action=at>=0?sl(s,0,at) :s,tail=at>=0?sl(s,at) :'';
return eln('li',eln('b',action),sn('cost',tail));
}))
),
dnc(r),
stc(r),
dsec(null,
h3('Expected value'),
dc('equation',
eq(TV,usd(r.tvl_usd)),
eq('All-in multiple (value/TVL)',f3(va(r)/r.tvl_usd)+'x'),
eq('7-day TVL change',pct(r.change_7d)),
eq('Listing age (proxy)',fma(r.age_days)),
eq('Value if launched',usd(va(r))),
eq('Value band (x/div '+f2(bnd)+', WF median error)',usd(va(r)/bnd)+' - '+usd(va(r)*bnd)+'; haircut expected each '+usd(eo(r)/bnd)+' vs '+uc+' cost'),
eq('Launch odds',R(pOf(r)*100)+'%'),
eq('Expected value',usd(io(r))),
eq('Bootstrap rank range',`#${r.rank_range_lo}-${r.rank_range_hi}`),
eq('Launch readiness (0-100)',ro(r)),
eq('Expected airdrop pool (5%)',usd(po(r))),
eq('Expected each (pool / 1,000 farmers)',usd(eo(r))),
eq('Expected each at 10,000 farmers',usd(X(0,R(po(r)/1e4)))),
eq('Farm cost',uc)
),
sub(`Model ${D.model_version}: same function scores all. Page recomputes this row as ${usd(imp)}${(imp===io(r)?', the same number board.json carries' :', which differs from the board: the data would be stale')} - TVL x multiple x odds: checks arithmetic/freshness, not the model. Estimate, not price.`)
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
S.tab===PT?bdt() :lvt(),
S.tab===PT?sps() :null,S.tab===PT?mds() :null);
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
