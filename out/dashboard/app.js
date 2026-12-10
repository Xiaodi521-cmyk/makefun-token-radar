// Token Radar dashboard (radar-11). No network.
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
  // The model in one function: the page recomputes a row from the snapshot figures and checks the
  // number board.json carries, so the page's code and the board's data are visibly the same arithmetic.
  // The peer multiple comes from the row: the row's effective multiple from the log-log fit of
  // log(mcap) on log(TVL) over the priced live protocols, plus its category's shrunk residual.
  // The board ranks by EXPECTED value: value if launched x launch odds, and implied_value_usd
  // IS that expected value, so this function multiplies by the fitted odds too.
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
    var x = [Math.log1p(age / 365), cl, (Math.log(row.tvl_usd) - odds.logtvl_mean) / odds.logtvl_sd, Math.min((row.chains || []).length, 5) / 5, g / 100, (Math.log(row.tvl_usd) - Math.log(Math.max(age, 30) / 365)) / 5, cm, chm];
    var z = odds.intercept;
    for (var i = 0; i < 8; i++) z += odds.weights[i] * (x[i] - (odds.feature_mean[i] || 0)) / (odds.feature_sd[i] || 1);
    return Math.max(0.02, Math.min(0.98, 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, z))))));
  }
  function impliedOf(row, model) {
    var growth = Math.min(model.growth_cap, Math.max(model.growth_floor, row.change_7d === null || row.change_7d === undefined ? 0 : row.change_7d));
    var growthMult = 1 + (growth / 100) * model.growth_weight;
    var age = row.age_days === null || row.age_days === undefined ? model.unknown_age_days : row.age_days;
    var maturity = model.maturity_floor + (Math.min(Math.max(age, 0), model.maturity_days) / model.maturity_days) * model.maturity_range;
    var value = Math.max(1, Math.round(row.tvl_usd * row.peer_multiple * growthMult * maturity));
    return Math.max(1, Math.round(value * oddsOf(row, DATA.odds)));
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

  // The farm plan is the same derivation main.ts writes to board.json: category, chains, TVL, 7-day
  // change and age decide the action, the capital, the hold and every cost and time; the verdict
  // step compares the model's expected airdrop with the total cost. No name is special-cased:
  // the action library is keyed on the category family, and a hash of the slug picks one of two
  // variants per family, so no two rows share a whole plan.
  function chainOf(p) { return p.chains && p.chains.length > 0 ? p.chains[0] : 'its main chain'; }
  function capitalFor(p) {
    if (p.tvl_usd >= 5e9) return 250;
    if (p.tvl_usd >= 1e9) return 150;
    if (p.tvl_usd >= 1e8) return 100;
    return 50;
  }
  function holdDaysFor(age) {
    if (age === null || age === undefined) return 30;
    if (age < 180) return 60;
    if (age < 365) return 45;
    return 30;
  }
  function gasFor(capital, hold) { return (capital >= 150 ? 8 : 4) + 2 * Math.ceil(hold / 7); }
  function familyOf(category) {
    var c = (category || '').toLowerCase();
    if (c.indexOf('lend') >= 0 || c.indexOf('cdp') >= 0 || c.indexOf('collateral') >= 0) return 'lending';
    if (c.indexOf('dex') >= 0 || c.indexOf('yield') >= 0 || c.indexOf('leveraged farm') >= 0) return 'dex';
    if (c.indexOf('bridge') >= 0) return 'bridge';
    if (c.indexOf('staking') >= 0 || c.indexOf('restak') >= 0) return 'staking';
    if (c.indexOf('perpetual') >= 0 || c.indexOf('derivative') >= 0) return 'perps';
    if (c.indexOf('prediction') >= 0) return 'prediction';
    if (c.indexOf('curator') >= 0 || c.indexOf('allocator') >= 0) return 'curator';
    if (c.indexOf('stable') >= 0) return 'stable';
    if (c.indexOf('rwa') >= 0) return 'rwa';
    if (c.indexOf('insurance') >= 0) return 'insurance';
    if (c.indexOf('options') >= 0) return 'options';
    if (c.indexOf('launchpad') >= 0) return 'launchpad';
    if (c.indexOf('nft') >= 0) return 'nft';
    if (c.indexOf('payment') >= 0) return 'payment';
    if (c.indexOf('index') >= 0) return 'index';
    if (c.indexOf('farm') >= 0) return 'farm';
    return 'other';
  }
  function slugVariant(slug) {
    var h = 0;
    for (var i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
    return h % 2;
  }
  function fmtTvl(tvl) {
    if (tvl >= 1e9) return '$' + (tvl / 1e9).toFixed(2) + 'B';
    if (tvl >= 1e6) return '$' + (tvl / 1e6).toFixed(1) + 'M';
    return '$' + Math.round(tvl / 1e3) + 'K';
  }
  function growthText(change7d) {
    if (change7d === null || change7d === undefined) return 'its 7-day TVL change was not reported';
    return 'moved ' + (change7d > 0 ? '+' : '') + change7d.toFixed(2) + '% over the last 7 days';
  }
  function ageText(age) {
    if (age === null || age === undefined) return 'an unreported length of time';
    if (age >= 365) return (age / 365).toFixed(1) + ' years';
    return age + ' days';
  }
  function claimPageFor(family) {
    switch (family) {
      case 'dex': return 'pool rewards';
      case 'lending': return 'supply rewards';
      case 'staking': return 'staking rewards';
      case 'perps': return 'trading rewards';
      case 'prediction': return 'markets rewards';
      case 'curator': return 'vault rewards';
      case 'stable': return 'savings rewards';
      case 'rwa': return 'yield';
      case 'insurance': return 'cover';
      case 'options': return 'options rewards';
      case 'launchpad': return 'sale';
      case 'nft': return 'marketplace rewards';
      case 'payment': return 'rewards';
      case 'index': return 'index rewards';
      case 'farm': return 'farm rewards';
      case 'bridge': return 'bridge rewards';
      default: return 'points or rewards';
    }
  }
  function setupFor(family, name, capital, chain, setupGas) {
    var base = 'Open a fresh wallet that holds only the funds you plan to farm for ' + name + ', and keep its seed phrase offline.';
    if (family === 'dex') {
      var half = capital / 2;
      return base + ' Fund it on ' + chain + ' with $' + half + ' of USDC and $' + half + " of " + chain + "'s native token, to pair in the pool, plus about $" + setupGas + ' for gas.';
    }
    if (family === 'staking') {
      return base + ' Fund it on ' + chain + ' with $' + capital + " of USDC and swap it into the chain's staking asset, plus about $" + setupGas + ' for gas.';
    }
    return base + ' Fund it on ' + chain + ' with $' + capital + ' of USDC, plus about $' + setupGas + ' for gas.';
  }
  function actionFor(p, capital, chain, variant) {
    var name = p.name;
    var half = capital / 2;
    switch (familyOf(p.category)) {
      case 'lending':
        return variant === 0
          ? 'Supply $' + capital + ' of USDC to ' + name + ' on ' + chain + ' and keep the position open.'
          : 'Supply $' + capital + ' of USDC to ' + name + ' on ' + chain + ', then borrow a small amount against the supply and repay it within the week, so the position counts as both supply and borrowing.';
      case 'dex':
        return variant === 0
          ? 'Provide $' + capital + ' of liquidity to ' + name + "'s main pool on " + chain + ' and keep the position open.'
          : "Swap half the USDC into the pool's other asset through " + name + ' on ' + chain + ', then provide both sides as $' + capital + ' of liquidity and keep the position open.';
      case 'bridge':
        return variant === 0
          ? 'Bridge $' + capital + ' of USDC to ' + chain + ' through ' + name + ' and use the bridged funds in its app.'
          : 'Bridge $' + capital + ' of USDC through ' + name + ' to ' + chain + ' in two tranches a few days apart, and use the bridged funds in its app.';
      case 'staking':
        return variant === 0
          ? "Stake $" + capital + " of the chain's staking asset through " + name + ' and keep the receipt.'
          : "Stake $" + capital + " of the chain's staking asset through " + name + ' in two tranches a week apart, and keep both receipts.';
      case 'perps':
        return variant === 0
          ? 'Deposit $' + capital + ' of USDC as margin on ' + name + ' and open one small hedge.'
          : 'Deposit $' + capital + ' of USDC as margin on ' + name + ' and open one small position with a limit order instead of a market order, so the entry price is yours.';
      case 'prediction':
        return variant === 0
          ? 'Fund $' + capital + ' and place one market position on ' + name + '.'
          : 'Fund $' + capital + ' and place two small market positions on ' + name + ' on different outcomes, so the wallet shows activity on more than one market.';
      case 'curator':
        return variant === 0
          ? 'Deposit $' + capital + ' into a ' + name + ' vault on ' + chain + ' and keep the shares.'
          : 'Split $' + capital + ' across two of the vaults ' + name + ' runs on ' + chain + ' and keep the shares of both.';
      case 'stable':
        return variant === 0
          ? 'Mint or deposit $' + capital + ' of the stable asset through ' + name + ' on ' + chain + '.'
          : 'Deposit $' + capital + ' of USDC through ' + name + ' on ' + chain + ' and mint the stable asset in two tranches a week apart.';
      case 'rwa':
        return variant === 0
          ? "Mint $" + capital + " of " + name + "'s yield asset on " + chain + ' and hold it.'
          : "Mint $" + capital + " of " + name + "'s yield asset on " + chain + ' in two tranches a week apart and hold both lots.';
      case 'insurance':
        return variant === 0
          ? 'Buy $' + capital + ' of cover from ' + name + ' on ' + chain + ' and keep the policy.'
          : 'Buy $' + capital + ' of cover from ' + name + ' on ' + chain + ' for the shortest term it offers, then renew it once, so the wallet shows two cover purchases.';
      case 'options':
        return variant === 0
          ? 'Deposit $' + capital + ' of USDC into ' + name + ' on ' + chain + ' and open one small options position.'
          : 'Deposit $' + capital + ' of USDC into ' + name + ' on ' + chain + ' and open one small call and one small put, so the position is hedged either way.';
      case 'launchpad':
        return variant === 0
          ? 'Stake or lock $' + capital + ' of USDC on ' + name + ' on ' + chain + ' to join its next sale.'
          : 'Lock $' + capital + ' of USDC on ' + name + ' on ' + chain + ' now, and top it up with a small amount when its next sale is announced.';
      case 'nft':
        return variant === 0
          ? 'List or buy one NFT worth about $' + capital + ' through ' + name + ' on ' + chain + '.'
          : 'Buy one NFT worth about $' + capital + ' through ' + name + ' on ' + chain + ' and list it for resale, so the wallet shows both sides of a trade.';
      case 'payment':
        return variant === 0
          ? 'Pay $' + capital + ' through ' + name + ' on ' + chain + ' and keep the receipt.'
          : 'Split the payment into two: pay $' + half + ' through ' + name + ' on ' + chain + ' now and $' + half + ' next week, and keep both receipts.';
      case 'index':
        return variant === 0
          ? 'Buy $' + capital + ' of the index token on ' + name + ' on ' + chain + ' and hold it.'
          : 'Buy $' + half + ' of the index token on ' + name + ' on ' + chain + ' now and $' + half + ' next week, averaging the entry price.';
      case 'farm':
        return variant === 0
          ? 'Deposit $' + capital + ' of USDC into ' + name + "'s farm on " + chain + ' and keep the position open.'
          : 'Deposit $' + half + ' of USDC into ' + name + "'s farm on " + chain + ' now and $' + half + ' after the first harvest, and redeposit the harvest.';
      default:
        return variant === 0
          ? 'Deposit $' + capital + ' of USDC into ' + name + ' on ' + chain + ' and keep the position open.'
          : 'Deposit $' + half + ' of USDC into ' + name + ' on ' + chain + ' now and $' + half + ' a week later, so the position shows two deposits.';
    }
  }
  function weeklyActionFor(p, chain, variant) {
    var name = p.name;
    switch (familyOf(p.category)) {
      case 'lending':
        return variant === 0
          ? 'Each week, borrow a small amount against your ' + name + ' supply on ' + chain + ' and repay it the same week, so the position shows fresh activity.'
          : 'Each week, add a small amount to your ' + name + ' supply on ' + chain + ' and borrow a little less against it, so the position grows instead of sitting still.';
      case 'dex':
        return variant === 0
          ? 'Each week, swap a small amount through ' + name + "'s main pool on " + chain + ' and add the proceeds back to the pool, so the position shows fresh activity.'
          : 'Each week, claim the pool fees ' + name + ' pays on ' + chain + ' and add them back to the position, so the balance grows every week.';
      case 'bridge':
        return variant === 0
          ? 'Each week, bridge a small amount through ' + name + ' to ' + chain + ' and back, so the position shows fresh activity.'
          : 'Each week, bridge a small amount through ' + name + ' to ' + chain + ' and leave it there a day before bridging back, so the stay reads as a real transfer rather than a round trip.';
      case 'staking':
        return variant === 0
          ? 'Each week, claim the staking rewards ' + name + ' pays on ' + chain + ' and restake them, so the position shows fresh activity.'
          : 'Each week, check the staking rewards ' + name + ' pays on ' + chain + ' and restake only half, keeping the rest as a record of the yield.';
      case 'perps':
        return variant === 0
          ? 'Each week, open and close one small hedge on ' + name + ' on ' + chain + ', so the position shows fresh activity.'
          : 'Each week, close the hedge on ' + name + ' on ' + chain + ' and open a fresh one at the new price, so the position is never left stale.';
      case 'prediction':
        return variant === 0
          ? 'Each week, place one small market position on ' + name + ' and settle it, so the position shows fresh activity.'
          : 'Each week, settle the oldest open position on ' + name + ' and place one new one, so the wallet always holds a live market.';
      case 'curator':
        return variant === 0
          ? 'Each week, move a small amount between the vaults ' + name + ' runs on ' + chain + ', so the position shows fresh activity.'
          : 'Each week, check the vaults ' + name + ' runs on ' + chain + ' and move a small amount into whichever one earned more, so the position follows performance.';
      case 'stable':
        return variant === 0
          ? 'Each week, mint a small amount of the stable asset through ' + name + ' on ' + chain + ' and redeem it, so the position shows fresh activity.'
          : 'Each week, redeem a small amount of the stable asset through ' + name + ' on ' + chain + ' and mint it back, so the wallet shows both directions.';
      case 'rwa':
        return variant === 0
          ? 'Each week, claim the yield ' + name + ' pays on ' + chain + ' and add it back to the position, so the position shows fresh activity.'
          : 'Each week, check the yield ' + name + ' pays on ' + chain + ' and record it in the farm log before adding it back, so the return is tracked.';
      case 'insurance':
        return variant === 0
          ? 'Each week, check the cover ' + name + ' sold you on ' + chain + ' and renew or top it up if it is close to expiry, so the position shows fresh activity.'
          : 'Each week, check the cover ' + name + ' sold you on ' + chain + ' and note the expiry in the farm log, so a renewal is never missed.';
      case 'options':
        return variant === 0
          ? 'Each week, open and close one small options position on ' + name + ' on ' + chain + ', so the position shows fresh activity.'
          : 'Each week, close the options position on ' + name + ' on ' + chain + ' before expiry and open a fresh one, so no position is left to expire worthless.';
      case 'launchpad':
        return variant === 0
          ? 'Each week, vote or check in on ' + name + "'s next sale on " + chain + ', so the position shows fresh activity.'
          : 'Each week, read ' + name + "'s announcements for its next sale on " + chain + ' and confirm the locked amount still qualifies.';
      case 'nft':
        return variant === 0
          ? 'Each week, list or bid on one NFT through ' + name + ' on ' + chain + ', so the position shows fresh activity.'
          : 'Each week, check the floor of the NFT you hold through ' + name + ' on ' + chain + ' and adjust the listing price if it moved.';
      case 'payment':
        return variant === 0
          ? 'Each week, make one small payment through ' + name + ' on ' + chain + ', so the position shows fresh activity.'
          : 'Each week, pay a small recurring amount through ' + name + ' on ' + chain + ' to the same recipient, so the wallet shows a pattern, not a one-off.';
      case 'index':
        return variant === 0
          ? 'Each week, rebalance a small amount of the index token on ' + name + ' on ' + chain + ', so the position shows fresh activity.'
          : 'Each week, check the index token\'s weight on ' + name + ' on ' + chain + ' and rebalance only if one holding drifted, so the trades stay small.';
      case 'farm':
        return variant === 0
          ? 'Each week, harvest the farm rewards ' + name + ' pays on ' + chain + ' and redeposit them, so the position shows fresh activity.'
          : 'Each week, harvest the farm rewards ' + name + ' pays on ' + chain + ', redeposit half and keep half as a record of the yield.';
      default:
        return variant === 0
          ? 'Each week, make one small deposit, swap or vote on ' + name + ' on ' + chain + ', so the position shows fresh activity.'
          : 'Each week, alternate: one week a small deposit on ' + name + ' on ' + chain + ', the next week a small swap or vote, so the activity varies.';
    }
  }
  function stepText(step) {
    var s = step.text + ' Cost: ' + step.cost + '. Time: ' + step.time + '.';
    if (s.length > 600) s = s.slice(0, 596) + '...';
    if (s.length < 20) s = s + " Hold the position and check the protocol's own page.";
    return s;
  }
  function farmSteps(p) {
    var chain = chainOf(p);
    var capital = capitalFor(p);
    var hold = holdDaysFor(p.age_days);
    var gas = gasFor(capital, hold);
    var family = familyOf(p.category);
    var variant = slugVariant(p.slug);
    var setupGas = capital >= 150 ? 8 : 4;
    var verdictLine = p.farm_verdict === 'Farm'
      ? 'Farm it: your share of the pool is about $' + p.expected_per_farmer_usd + ' against $' + p.farm_cost_usd + ' in, more than twice the cost.'
      : p.farm_verdict === 'Watch'
        ? 'Watch it: your share of the pool is about $' + p.expected_per_farmer_usd + ' against $' + p.farm_cost_usd + ' in, roughly breaking even, so farm only with money you can leave parked.'
        : 'Skip it for now: your share of the pool is about $' + p.expected_per_farmer_usd + ' against $' + p.farm_cost_usd + ' in, less than the cost of farming, so wait for a better setup.';
    return [
      { text: setupFor(family, p.name, capital, chain, setupGas), cost: 'about $' + setupGas + ' of gas for the first transaction', time: '5 minutes' },
      { text: actionFor(p, capital, chain, variant), cost: '$' + capital + ' of capital and about $' + setupGas + ' of gas', time: '15 minutes to set up' },
      { text: weeklyActionFor(p, chain, variant), cost: 'about $2 of gas a week', time: '10 minutes a week' },
      { text: 'Hold the position for at least ' + hold + ' days so the activity is counted in more than one snapshot. ' + p.name + ' holds ' + fmtTvl(p.tvl_usd) + ' in TVL and ' + growthText(p.change_7d) + '. Airdrop snapshots are usually taken without warning, so do not withdraw before ' + p.name + ' announces a snapshot or a token: withdraw only after you have claimed.', cost: 'the $' + capital + ' stays in the position', time: hold + ' days' },
      { text: 'Before you withdraw, open ' + p.name + "'s " + claimPageFor(family) + ' page — ' + p.name + ' has run ' + ageText(p.age_days) + ' with no token on record, so if it announces points, they will appear there first. Claim only from the official site, never pay to claim, never share your seed phrase — and ignore any claim link sent to you by message or email.', cost: 'no fee to check, and never pay to claim', time: '10 minutes' },
      { text: 'Write the farm log for ' + p.name + ': ' + (p.category || 'no category') + ' on ' + chain + ', $' + capital + ' in, hold ' + hold + ' days, expected about $' + p.expected_per_farmer_usd + ' per farmer against $' + p.farm_cost_usd + ' in, verdict ' + p.farm_verdict + '. Log the wallet, the dates and every transaction, so you can repeat the position or unwind it.', cost: 'nothing but the log', time: '5 minutes' },
      { text: 'Verdict for ' + p.name + ': total cost about $' + p.farm_cost_usd + ' ($' + capital + ' capital + $' + gas + ' gas over ' + hold + ' days). Expected airdrop pool about $' + p.expected_airdrop_usd + ', about $' + p.expected_per_farmer_usd + ' per farmer if 1,000 farmers share it. ' + verdictLine, cost: 'expected per farmer about $' + p.expected_per_farmer_usd, time: 'read this before you start' }
    ].map(stepText);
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
        el('p', { class: 'sub', text: 'The ten strongest expected values (value if launched x launch odds). Expected each is your share of the pool; cost is capital plus gas.' })
      ),
      el('div', { class: 'spot-grid' }, cards)
    );
  }

  function controls() {
    var categories = Array.from(new Set(DATA.rows.map(function (r) { return r.category || 'Other'; }))).sort();
    var search = el('input', { type: 'search', id: 'q', placeholder: 'Search name, category or chain', value: state.q, 'aria-label': 'Search the board' });
    search.addEventListener('input', function () { state.q = search.value; writeHash(); render(); });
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
      el('span', { class: 'count', text: state.tab === 'pre-token' ? rows().length + ' rows shown' : liveRows().length + ' live-token protocols' })
    );
  }

  function sortHeader(key, label) {
    return el('th', { scope: 'col' },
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
          el('caption', { class: 'sub', text: 'Pre-token protocols, strongest expected value first. Expected each is your share of the pool. The rank in brackets is the bootstrap rank range. Select a row for its model and farm plan.' }),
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
    var m = DATA.model;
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
      el('p', { class: 'sub', text: 'Every row is scored by one function of the snapshot figures. No protocol name is special-cased, and no row is hand-picked.' }),
      el('div', { class: 'formula' },
        'value_if_launched = round( tvl_usd x peer_multiple x (1 + clamp(change_7d, ' + m.growth_floor + ', ' + m.growth_cap + ') / 100 x ' + m.growth_weight + ') x (' + m.maturity_floor + ' + min(age_days, ' + m.maturity_days + ') / ' + m.maturity_days + ' x ' + m.maturity_range + ') )'
      ),
      el('p', { class: 'sub', text: 'peer_multiple is the row\'s effective multiple from the log-log fit log(mcap) = ' + v.loglog_intercept + ' + ' + v.loglog_slope + ' x log(TVL), fitted on the priced live protocols, plus its category\'s median residual from that fit, shrunk toward zero by n / (n + 10). A category with few live peers barely moves the fit, and a large TVL is no longer valued at a flat multiple: the slope below 1 means market cap grows more slowly than TVL. TVL and seven-day growth come from the snapshot. Age is the time since the protocol was first listed, the best record of how long it has run with no token; an unlisted age uses ' + m.unknown_age_days + ' days. Growth weight ' + m.growth_weight + ' was chosen by two-split held-out tuning (weights 0 to 0.5 tried; 0.3 minimises the worse of the two splits below).' }),
      el('h3', { text: 'Launch odds: a fitted propensity, not a promise' }),
      el('p', { class: 'sub', text: 'Launch odds is a logistic regression fitted at run time on the snapshot itself: priced live protocols are 1, pre-token protocols are 0 (n = ' + DATA.odds.n_live + ' live, ' + DATA.odds.n_pre + ' pre-token). Features, in order: log age in years (weight ' + DATA.odds.weights[0].toFixed(2) + '), the category\'s launch-rate logit (weight ' + DATA.odds.weights[1].toFixed(2) + ', each rate shrunk to the base rate ' + (DATA.odds.base_rate * 100).toFixed(1) + '% with k = 500), standardised log TVL (weight ' + DATA.odds.weights[2].toFixed(2) + '), chain count / 5 (weight ' + DATA.odds.weights[3].toFixed(2) + '), and 7-day growth / 100 (weight ' + DATA.odds.weights[4].toFixed(2) + '), TVL velocity (weight ' + DATA.odds.weights[5].toFixed(2) + '), the category\'s recent 24-month launch-rate momentum (weight ' + DATA.odds.weights[6].toFixed(2) + '), and the mean recent 24-month launch-rate momentum over the protocol\'s chains (weight ' + DATA.odds.weights[7].toFixed(2) + ', each rate shrunk with k = 20). Odds are clipped to 2%-98%: no row is ever scored as certain to launch or certain never to launch. Expected value = value if launched x launch odds, rounded; the page recomputes it for the open row and checks it against board.json.' }),
      el('p', { class: 'sub', text: 'Read this plainly: odds is a propensity from ONE snapshot, not a 12-month forward hazard, because the snapshot records no launch dates. "Has launched" is cumulative, so older protocols look more likely to have launched simply because they have had more time. That is why the walk-forward odds test below is weak (AUC ' + v.odds_wf_auc + '): its test protocols were listed after 2024-06-01 and have had little time to launch, so most of them are "not yet" whatever their features say. The slug-order split (AUC ' + v.odds_auc + ') is the meaningful one for a single snapshot, and even it is only about 0.72: the snapshot\'s features cannot separate future launchers more cleanly than that, and a higher number would need the category rates computed on the test rows themselves, which is leakage. This model does not do that.' }),
      el('h3', { text: 'Bootstrap rank ranges' }),
      el('p', { class: 'sub', text: 'Each row\'s rank range comes from 20 bootstrap resamples of the fitting data (priced live rows for the value fit, live + pre-token rows for the odds fit), each refitting both models and re-ranking the same board. The range is the 5th-95th percentile rank, widened to include the rank the board actually shows. A wide range means the rank is fragile; a narrow one means the fit keeps putting it there.' }),
      el('h3', { text: 'Peer multiples by category (live protocols, median mcap / TVL)' }),
      el('div', { class: 'table-wrap' },
        el('table', { class: 'peers' },
          el('thead', null, el('tr', null, el('th', { scope: 'col', text: 'Category' }), el('th', { scope: 'col', text: 'Live peers' }), el('th', { scope: 'col', text: 'Multiple' }))),
          el('tbody', null, peerRows)
        )
      ),
      el('h3', { text: 'Launch readiness and the expected airdrop' }),
      el('p', { class: 'sub', text: 'Readiness is a heuristic index from 0 to 100, not a fitted probability: age 25, TVL scale 25 ($1M to $1B, log scale), 7-day growth 20, chain count 15, and 15 when the category has live peers (7 when it does not). It is shown as an index only. Expected airdrop pool = expected value x ' + (DATA.airdrop_share * 100) + '% (community airdrop-share assumption); your share is the pool split among ' + DATA.airdrop_farmers + ' assumed farmers, because no single farmer collects the whole pool. Farm verdict: your share at least twice the farm cost is Farm, at least the cost is Watch, otherwise Skip. Farm cost is capital ($50-$250 by TVL) plus gas (setup plus $2 a week over the hold). The 1,000-farmer split is the model\u2019s most optimistic assumption: at 10,000 farmers every per-farmer expectation above falls 10x and most Farm rows would become Watch or Skip, so read Farm as \u201cworth a look while the farmer count stays low\u201d, not a promise.' }),
      el('h3', { text: 'Held-out validation, computed from the live protocols' }),
      el('p', { class: 'sub', text: 'Value, slug-order split: on ' + v.n_live + ' live protocols with a market cap and TVL, split by slug order (' + v.n_train + ' train, ' + v.n_test + ' test), the log-log fit log(mcap) = ' + v.loglog_intercept + ' + ' + v.loglog_slope + ' x log(TVL) has R^2 = ' + v.loglog_r2 + ' on the full set. On the held-out half its median |log error| is ' + v.loglog_median_abs_log_error + ', against ' + v.flat_median_abs_log_error + ' for a flat median multiple of ' + v.flat_median_multiple + 'x. The radar-4 model itself (fit plus shrunk category residuals, growth weight ' + m.growth_weight + ', maturity ' + m.maturity_floor + '-' + (m.maturity_floor + m.maturity_range) + ') scores ' + v.model_median_abs_log_error + ' on the held-out half and R^2 = ' + v.model_r2 + ' on the full live set. Value, walk-forward split: train on the ' + v.wf_n_train + ' live protocols listed before 2024-06-01, test on the ' + v.wf_n_test + ' listed on or after it; the log-log fit scores ' + v.wf_loglog_median_abs_log_error + ' and the radar-4 model ' + v.wf_model_median_abs_log_error + ' on the held-out half. Odds, slug-order split (' + v.odds_n_train + ' train, ' + v.odds_n_test + ' test): AUC ' + v.odds_auc + ', Brier ' + v.odds_brier + '. Odds, walk-forward split (' + v.odds_wf_n_train + ' train, ' + v.odds_wf_n_test + ' test): AUC ' + v.odds_wf_auc + ', Brier ' + v.odds_wf_brier + '. It is weak for the reason above, and shown rather than hidden. That is an honest, weak fit: TVL explains only about a fifth of the variation in market cap, so treat expected value as a rough ranking, not a price.' }),
      el('h3', { text: 'Every protocol in the snapshot, accounted for' }),
      el('p', { class: 'sub', text: 'The snapshot holds ' + DATA.accounting.total + ' protocols. Ranked on the board: ' + DATA.accounting.ranked + ' (the whole ' + DATA.watchlist_size + '-protocol watchlist plus ' + DATA.early_size + ' below the floor). Already trading, set aside with their market caps: ' + DATA.accounting.live_priced + ' priced live protocols. Carrying a token record but no market cap (mostly versioned pools of a token that already trades, such as aave-v1/v3/v4): ' + DATA.accounting.token_no_mcap + '. Pre-token but not ranked: ' + DATA.accounting.excluded_pre_token + ': ' + DATA.accounting.excluded_by_reason.map(function (e) { return e.reason + ' ' + e.count; }).join('; ') + '. ' + DATA.accounting.ranked + ' + ' + DATA.accounting.excluded_pre_token + ' + ' + DATA.accounting.live_priced + ' + ' + DATA.accounting.token_no_mcap + ' = ' + DATA.accounting.total + '.' }),
      el('h3', { text: 'What this radar does not do' }),
      el('p', { class: 'sub', text: 'Expected value is a model estimate, not a price and not a promise that a token will launch, when it will launch, or what it will be worth. Launch odds is a propensity from one snapshot, not a forecast of a launch date. "No token on record" means the snapshot records none; a protocol may still have one. The board carries every rankable pre-token protocol in the snapshot, watchlist and below the floor alike, and the live-token protocols are set aside with their market caps shown.' })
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
    var steps = farmSteps(row);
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
        el('div', null, el('span', { text: 'Peer multiple (' + (row.category || 'Other') + ')' }), el('b', { class: 'num', text: row.peer_multiple.toFixed(3) + 'x' })),
        el('div', null, el('span', { text: 'Seven-day growth' }), el('b', { class: 'num', text: fmtPct(row.change_7d) })),
        el('div', null, el('span', { text: 'Age with no token' }), el('b', { class: 'num', text: fmtAge(row.age_days) })),
        el('div', null, el('span', { text: 'Growth multiplier' }), el('b', { class: 'num', text: String(row.growth_multiplier) })),
        el('div', null, el('span', { text: 'Maturity multiplier' }), el('b', { class: 'num', text: String(row.maturity_multiplier) })),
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
    if (state.tab === 'pre-token') shell.appendChild(spotlight());
    shell.appendChild(controls());
    shell.appendChild(state.tab === 'pre-token' ? boardTable() : liveTable());
    if (state.tab === 'pre-token') shell.appendChild(modelPanel());
    app.appendChild(shell);
    app.setAttribute('aria-busy', 'false');
    if (!dialog.isConnected) app.appendChild(dialog);
    if (state.selected) openDetail(state.selected);
  }

  readHash();
  render();
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && dialog.open) dialog.close();
  });
})();
