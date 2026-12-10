// The token radar's model: one snapshot of the protocol universe in, one ranked board out.
//
// The board covers every slug in the snapshot's watchlist (the floor, never a ceiling) and adds
// every other rankable pre-token protocol in the snapshot: the early rows the radar exists to
// find. A protocol is pre-token when its index entry records no token (no market cap, no
// CoinGecko id, no symbol); the snapshot's live-token protocols are kept apart and shown as the
// market's own values, never mixed into the ranked board.
//
// Implied value follows only from the snapshot's own figures, fitted at run time from the
// priced live protocols, never from a hardcoded list of names:
//
//   loglog fit     log(mcap) = a + b x log(TVL), fitted on all priced live protocols.
//   category       each live protocol's residual from that fit; a category's median residual,
//                  shrunk toward the global residual (about zero) by n / (n + 10), so a
//                  category with few peers barely moves the fit.
//   base           exp(a + b x log(TVL) + shrunk category residual)
//   growth         = clamp(change_7d, -60, 120) per cent
//   growthMult     = 1 + (growth / 100) x GROWTH_WEIGHT
//   maturity       = 0.9 + min(age_days, 1095) / 1095 x 0.1   (age_days unknown: 365)
//   value          = max(1, round(base x growthMult x maturity))   (value if it launched)
//
// radar-4 ranks by EXPECTED value: value if launched x launch odds, where launch odds is a
// logistic regression fitted at run time on the snapshot itself (priced live protocols = 1,
// pre-token protocols = 0; features: log age, the category's launch rate, log TVL, chain
// count, 7-day growth, TVL velocity). The board's implied_value_usd IS that expected value, so the board
// is ranked by it and the dashboard recomputes it exactly. Honest limit, stated on the
// dashboard too: this is a launch PROPENSITY from one snapshot, not a 12-month forward
// hazard, because the snapshot records no launch dates — a protocol's age is the time since
// it was listed, and "has launched" is cumulative. Held-out AUC is about 0.70 (see
// validateOdds): the snapshot's features cannot separate future launchers more cleanly than
// that. A higher number would need the category rates computed on the test rows themselves,
// which is leakage, so this model does not do that: every validation split fits its own
// category rates on its train half only.
//
// The weights are small on purpose, and the dashboard says so: held-out validation on the
// live protocols finds seven-day growth correlates -0.14 with the log-log residual and age
// correlates -0.03, so neither predicts market cap; a growth weight of 0.5 or a maturity
// range of 0.4 would only add noise. Growth and age stay in the model because the board's
// job names them, but at 0.1 and 0.9-1.0 they move a row by at most about 12% and 11%.
// The category residual is the part that earns its keep: the log-log fit alone beats a flat
// median multiple on held-out data, and the shrunk category residual keeps that edge.
//
// Launch readiness is a transparent heuristic index (0-100), not a fitted probability: age, TVL
// scale, 7-day growth, number of chains and whether the category has live peers. The expected
// airdrop is implied value x 5% (community airdrop-share assumption) x readiness / 100. The farm
// verdict compares that expectation with the cost of farming: expected >= 2x cost is Farm,
// expected >= cost is Watch, otherwise Skip. The model is a rough estimate: its held-out validation
// (computed at run time from the live rows and shown on the dashboard) has R^2 of only about 0.19.
// Note the verdict judges the per-farmer share of the pool (the pool divided by an assumed 1,000
// farmers), not the whole pool: no single farmer collects the entire airdrop.

/** The snapshot's protocol entry: exactly the ten fields the sealed input carries. */
export interface SnapshotProtocol {
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  mcap_usd: number | null;
  listed_at: string | null;
  gecko_id: string | null;
  symbol: string | null;
}

/** The whole snapshot document. */
export interface Snapshot {
  as_of: string;
  source: string;
  floor_usd: number;
  protocols: SnapshotProtocol[];
  watchlist: string[];
}

/** The model's constants, as the dashboard states them and the sandbox may change them. */
export interface ModelConstants {
  base_multiple: number;
  growth_weight: number;
  growth_floor: number;
  growth_cap: number;
  maturity_floor: number;
  maturity_range: number;
  maturity_days: number;
  unknown_age_days: number;
}

export const MODEL: ModelConstants = {
  base_multiple: 0.25,
  // Growth weight 0.3, chosen by two-split held-out tuning of the value model (weights
  // 0, 0.1, 0.2, 0.3, 0.4, 0.5 tried; 0.3 minimises the worse of the two splits: slug-order
  // median |log error| 1.1987 and walk-forward 1.1369, against 1.2035 / 1.1500 at 0.1).
  growth_weight: 0.3,
  growth_floor: -60,
  growth_cap: 120,
  maturity_floor: 0.9,
  maturity_range: 0.1,
  maturity_days: 1095,
  unknown_age_days: 365,
};

/** The model's version label: the dashboard names it and the rules quote it. */
export const MODEL_VERSION = 'radar-20';

/** Assumed share of a future token's value that reaches farmers as an airdrop. */
export const AIRDROP_SHARE = 0.05;

/** Assumed number of farmers sharing one protocol's airdrop pool: the per-farmer expectation
 *  (the whole pool divided by this) is what the farm verdict is judged against, because a single
 *  farmer never collects the whole pool. */
export const AIRDROP_FARMERS = 1000;

/** How many pre-token protocols below the watchlist floor the early radar carries, by TVL. */
export const EARLY_ROWS = 4000;

/** Shrinkage strength for a category's residual: a category's median residual is multiplied by
 *  n / (n + SHRINK_K), so a category with few live peers barely moves the log-log fit. */
export const SHRINK_K = 10;

/** How many live-token protocols the Live token view carries, by market cap. */
export const LIVE_ROWS = 128;

/** Minimum live peers in a category before its own median multiple is used. */
export const PEER_MIN_N = 5;

/** A farm step: the action, what it costs, and how long it takes. */
export interface FarmStep {
  text: string;
  cost: string;
  time: string;
}

/** Farm verdict: worth farming, worth watching, or not worth the cost. */
export type FarmVerdict = 'Farm' | 'Watch' | 'Skip';

/** One row of board.json: the ranked board's row. implied_value_usd is the EXPECTED value
 *  (value if launched x launch odds) and is what the board is ranked by; value_if_launched_usd
 *  is the same row before the odds discount, so the two are never confused. */
export interface BoardRow {
  rank: number;
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  mcap_usd: number | null;
  listed_at: string | null;
  gecko_id: string | null;
  symbol: string | null;
  token_status: 'pre-token';
  age_days: number | null;
  implied_value_usd: number;
  value_if_launched_usd: number;
  launch_odds: number;
  expected_value_usd: number;
  rank_range_lo: number;
  rank_range_hi: number;
  peer_multiple: number;
  launch_readiness: number;
  expected_airdrop_usd: number;
  expected_per_farmer_usd: number;
  farm_verdict: FarmVerdict;
  farm_cost_usd: number;
  model: {
    base_multiple: number;
    growth_pct: number;
    growth_multiplier: number;
    maturity_multiplier: number;
    age_days: number | null;
    peer_multiple: number;
  };
  farm_steps: string[];
}

/** The dashboard's compact view of one row, with farm plans generated in the page. */
export interface RadarRow {
  rank: number;
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  mcap_usd: number | null;
  listed_at: string | null;
  age_days: number | null;
  implied_value_usd: number;
  value_if_launched_usd: number;
  launch_odds: number;
  expected_value_usd: number;
  rank_range_lo: number;
  rank_range_hi: number;
  growth_multiplier: number;
  maturity_multiplier: number;
  peer_multiple: number;
  launch_readiness: number;
  expected_airdrop_usd: number;
  expected_per_farmer_usd: number;
  farm_verdict: FarmVerdict;
  farm_cost_usd: number;
}

/** A live-token protocol: it already trades, so the board shows the market's own value, not a model's. */
export interface LiveRow {
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  mcap_usd: number | null;
  change_7d: number | null;
}

/** One category's peer multiple, as computed from the snapshot's live rows. */
export interface PeerMultiple {
  category: string;
  n: number;
  multiple: number;
}

/** Held-out validation of the value model, computed at run time from the live rows. */
export interface Validation {
  n_live: number;
  n_train: number;
  n_test: number;
  loglog_intercept: number;
  loglog_slope: number;
  loglog_r2: number;
  loglog_median_abs_log_error: number;
  flat_median_multiple: number;
  flat_median_abs_log_error: number;
  model_median_abs_log_error: number;
  model_r2: number;
  /** Second split, walk-forward by listing date: train on live protocols listed before
   *  2024-06-01, test on those listed on or after it. */
  wf_n_train: number;
  wf_n_test: number;
  wf_loglog_median_abs_log_error: number;
  wf_model_median_abs_log_error: number;
  /** Launch-odds validation, both splits (see validateOdds). */
  odds_n_train: number;
  odds_n_test: number;
  odds_auc: number;
  odds_brier: number;
  odds_wf_n_train: number;
  odds_wf_n_test: number;
  odds_wf_auc: number;
  odds_wf_brier: number;
}

/** The fitted launch-odds model, carried in data.js so the dashboard recomputes a row's
 *  odds exactly the way the board did. Features, in order: log1p(age in years),
 *  the category's launch-rate logit, standardised log TVL, chains / 5, clipped 7-day
 *  growth / 100, TVL velocity, the category's recent (24-month) launch-rate momentum
 *  logit, the mean recent launch-rate momentum logit over the row's chains, and
 *  (radar-20) the slug length, winsorised to the training rows' 5th/95th percentiles
 *  before standardisation: a short slug is a weak naming-brevity proxy, shrunk at
 *  both tails so a 33-character slug cannot dominate the fit. The winsor bounds are
 *  train-only statistics, recomputed on every fit (each validation split, each
 *  bootstrap resample), never from the test rows.
 *  Each feature is standardised with the train mean/sd
 *  stored here before the logistic fit, so the L2 penalty weighs features equally. */
export interface OddsModel {
  intercept: number;
  weights: number[];
  logtvl_mean: number;
  logtvl_sd: number;
  base_rate: number;
  category_logit: Record<string, number>;
  category_momentum: Record<string, number>;
  chain_momentum: Record<string, number>;
  /** Train 5th/95th percentiles of len(slug), for the winsorised 9th feature. */
  slug_winsor_lo: number;
  slug_winsor_hi: number;
  n_live: number;
  n_pre: number;
  feature_mean: number[];
  feature_sd: number[];
}

/** How the snapshot's 758 protocols are accounted for: ranked, excluded (by reason),
 *  already trading, or carrying a token record with no market cap. */
export interface Accounting {
  total: number;
  ranked: number;
  excluded_pre_token: number;
  excluded_by_reason: { reason: string; count: number }[];
  live_priced: number;
  token_no_mcap: number;
}

/** Everything the dashboard needs: the board, the live set, and the model it runs. */
export interface RadarData {
  as_of: string;
  source: string;
  floor_usd: number;
  model: ModelConstants;
  model_version: string;
  airdrop_share: number;
  airdrop_farmers: number;
  watchlist_size: number;
  board_size: number;
  early_size: number;
  live_size: number;
  global_multiple: number;
  peer_multiples: PeerMultiple[];
  validation: Validation;
  odds: OddsModel;
  accounting: Accounting;
  rows: RadarRow[];
  live: LiveRow[];
}

/** Why the snapshot is not one this model can score. */
export class SnapshotError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SnapshotError';
  }
}

const DAY_MS = 86_400_000;

/** A finite number, else `fallback`. */
function finite(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

/** Median of a list; the average of the two middle values when the count is even. */
export function median(values: number[]): number {
  const v = [...values].sort((a, b) => a - b);
  const n = v.length;
  if (n === 0) return NaN;
  return n % 2 === 1 ? v[(n - 1) / 2]! : (v[n / 2 - 1]! + v[n / 2]!) / 2;
}

/** A percentile by numpy's default linear interpolation: pos = q/100 x (n-1),
 *  interpolated between the two neighbouring sorted values. Used for the
 *  slug-length winsor bounds, so the TypeScript fit clips at exactly the
 *  percentiles the Python harness computes. */
export function percentile(values: number[], q: number): number {
  const v = [...values].sort((a, b) => a - b);
  const n = v.length;
  if (n === 0) return NaN;
  if (n === 1) return v[0]!;
  const pos = (q / 100) * (n - 1);
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  if (lo === hi) return v[lo]!;
  return v[lo]! + (pos - lo) * (v[hi]! - v[lo]!);
}

/** A whole day count from `from` to `to`, clamped at zero; null when either date is absent or bad. */
export function ageDays(asOf: string, listedAt: string | null): number | null {
  if (listedAt === null) return null;
  const a = Date.parse(`${asOf}T00:00:00Z`);
  const b = Date.parse(`${listedAt}T00:00:00Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return Math.max(0, Math.floor((a - b) / DAY_MS));
}

/** Whether a protocol records no token at all. */
export function isPreToken(p: SnapshotProtocol): boolean {
  return p.mcap_usd === null && p.gecko_id === null && p.symbol === null;
}

/** A live row usable for peer multiples and validation: a token with a market cap and TVL. */
export function isPricedLive(p: SnapshotProtocol): boolean {
  return !isPreToken(p) && p.mcap_usd !== null && p.mcap_usd > 0 && p.tvl_usd > 0;
}

/**
 * The peer multiples, computed at run time from the snapshot's live rows: each category's median
 * mcap/TVL where it has at least PEER_MIN_N priced live peers, plus the global median. Kept as
 * context for the dashboard's peer table; the ranking itself uses the log-log fit below, not
 * these flat multiples. No protocol name is ever special-cased.
 */
export function peerMultiples(protocols: SnapshotProtocol[]): { global: number; byCategory: Map<string, PeerMultiple> } {
  const live = protocols.filter(isPricedLive);
  const global = median(live.map((p) => p.mcap_usd! / p.tvl_usd));
  const byCat = new Map<string, SnapshotProtocol[]>();
  for (const p of live) {
    const c = p.category ?? 'Other';
    const list = byCat.get(c);
    if (list) list.push(p);
    else byCat.set(c, [p]);
  }
  const byCategory = new Map<string, PeerMultiple>();
  for (const [c, list] of byCat) {
    byCategory.set(c, { category: c, n: list.length, multiple: median(list.map((p) => p.mcap_usd! / p.tvl_usd)) });
  }
  return { global, byCategory };
}

/** The peer multiple one protocol gets: its category's median, or the global median. Kept for
 *  the dashboard's peer table; the ranking uses effectiveMultiple below. */
export function peerMultipleFor(p: SnapshotProtocol, peers: { global: number; byCategory: Map<string, PeerMultiple> }): number {
  const entry = peers.byCategory.get(p.category ?? 'Other');
  if (entry !== undefined && entry.n >= PEER_MIN_N) return entry.multiple;
  return peers.global;
}

/** The log-log fit log(mcap) = a + b x log(TVL), fitted on the given priced live rows. */
export interface LogLogFit {
  a: number;
  b: number;
  r2: number;
}

export function loglogFit(rows: SnapshotProtocol[]): LogLogFit {
  const xs = rows.map((p) => Math.log(p.tvl_usd));
  const ys = rows.map((p) => Math.log(p.mcap_usd!));
  const mx = xs.reduce((s, v) => s + v, 0) / xs.length;
  const my = ys.reduce((s, v) => s + v, 0) / ys.length;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < xs.length; i++) {
    sxy += (xs[i]! - mx) * (ys[i]! - my);
    sxx += (xs[i]! - mx) ** 2;
    syy += (ys[i]! - my) ** 2;
  }
  const b = sxx === 0 ? 0 : sxy / sxx;
  const a = my - b * mx;
  return { a, b, r2: sxx === 0 || syy === 0 ? 0 : (sxy * sxy) / (sxx * syy) };
}

/**
 * Each category's median residual from the log-log fit, shrunk toward zero by n / (n + SHRINK_K):
 * a category with many live peers keeps its own residual, one with few barely moves the fit.
 * The map holds every category the rows carry, keyed by its name.
 */
export function shrunkResiduals(rows: SnapshotProtocol[], fit: LogLogFit): Map<string, { n: number; residual: number }> {
  const byCat = new Map<string, number[]>();
  for (const p of rows) {
    const c = p.category ?? 'Other';
    const r = Math.log(p.mcap_usd!) - (fit.a + fit.b * Math.log(p.tvl_usd));
    const list = byCat.get(c);
    if (list) list.push(r);
    else byCat.set(c, [r]);
  }
  const out = new Map<string, { n: number; residual: number }>();
  for (const [c, list] of byCat) {
    const med = median(list);
    out.set(c, { n: list.length, residual: med * (list.length / (list.length + SHRINK_K)) });
  }
  return out;
}

/**
 * The effective multiple one protocol gets under radar-4: exp(a + b x log(TVL) + shrunk category
 * residual) / TVL. It is a per-row multiple, so the dashboard's arithmetic
 * tvl x peer_multiple x growth x maturity reproduces the board's implied value exactly.
 */
export function effectiveMultiple(p: SnapshotProtocol, fit: LogLogFit, residuals: Map<string, { n: number; residual: number }>): number {
  const adj = residuals.get(p.category ?? 'Other')?.residual ?? 0;
  return Math.exp(fit.a + fit.b * Math.log(p.tvl_usd) + adj) / p.tvl_usd;
}

/** Sigmoid, with the input clipped so exp never overflows. */
function sigmoid(z: number): number {
  const c = Math.max(-30, Math.min(30, z));
  return 1 / (1 + Math.exp(-c));
}

/** A logit clipped away from 0/1 so a 0% or 100% rate never forces odds of 0 or 1. */
function clippedLogit(rate: number): number {
  const r = Math.max(1e-4, Math.min(1 - 1e-4, rate));
  return Math.log(r / (1 - r));
}

/** Recent launch-rate momentum (radar-17): for each category and each chain, the
 *  launch-rate logit among training rows listed in the 24 months before the
 *  training set's latest listing, shrunk toward that window's base rate with
 *  k = 20, minus the window's base logit. Centred, so an unseen category/chain
 *  scores 0. Computed from the training rows only, never from test rows. */
export const MOMENTUM_MONTHS = 24;
export const MOMENTUM_K = 20;

export function momentumStats(
  rows: { p: SnapshotProtocol; y: number }[],
): { category: Map<string, number>; chain: Map<string, number> } {
  const dated = rows.filter((r) => r.p.listed_at);
  const empty = { category: new Map<string, number>(), chain: new Map<string, number>() };
  if (dated.length === 0) return empty;
  const ref = dated.map((r) => r.p.listed_at!).sort().at(-1)!;
  const refMs = Date.parse(`${ref}T00:00:00Z`);
  const startMs = refMs - 30 * MOMENTUM_MONTHS * DAY_MS;
  const start = new Date(startMs).toISOString().slice(0, 10);
  const recent = rows.filter((r) => r.p.listed_at && r.p.listed_at >= start);
  if (recent.length === 0) return empty;
  const baseRecent = recent.reduce((s, r) => s + r.y, 0) / recent.length;
  const baseLogit = clippedLogit(baseRecent);
  const byCat = new Map<string, { n0: number; n1: number }>();
  const byChain = new Map<string, { n0: number; n1: number }>();
  for (const r of recent) {
    const c = r.p.category ?? 'Other';
    const e = byCat.get(c) ?? { n0: 0, n1: 0 };
    if (r.y === 1) e.n1++;
    else e.n0++;
    byCat.set(c, e);
    for (const ch of r.p.chains ?? []) {
      const ce = byChain.get(ch) ?? { n0: 0, n1: 0 };
      if (r.y === 1) ce.n1++;
      else ce.n0++;
      byChain.set(ch, ce);
    }
  }
  const finish = (m: Map<string, { n0: number; n1: number }>): Map<string, number> => {
    const out = new Map<string, number>();
    for (const [key, e] of m) {
      const n = e.n0 + e.n1;
      const rate = (e.n1 + MOMENTUM_K * baseRecent) / (n + MOMENTUM_K);
      out.set(key, Math.max(-3, Math.min(3, clippedLogit(rate))) - baseLogit);
    }
    return out;
  };
  return { category: finish(byCat), chain: finish(byChain) };
}

/** A category's launch rate, shrunk toward the base rate by n / (n + 500): a category with
 *  few protocols in the training set keeps almost the base rate. Returned as a logit,
 *  clipped to [-3, 3], so a 0% or 100% category never forces odds of 0 or 1. */
export function categoryLaunchLogits(
  rows: { p: SnapshotProtocol; y: number }[],
): { baseRate: number; logits: Map<string, number> } {
  const baseRate = rows.reduce((s, r) => s + r.y, 0) / rows.length;
  const byCat = new Map<string, { n0: number; n1: number }>();
  for (const r of rows) {
    const c = r.p.category ?? 'Other';
    const e = byCat.get(c) ?? { n0: 0, n1: 0 };
    if (r.y === 1) e.n1++;
    else e.n0++;
    byCat.set(c, e);
  }
  const logits = new Map<string, number>();
  for (const [c, e] of byCat) {
    const n = e.n0 + e.n1;
    const rate = (e.n1 + 500 * baseRate) / (n + 500);
    logits.set(c, Math.max(-3, Math.min(3, Math.log(rate / (1 - rate)))));
  }
  return { baseRate, logits };
}

/** The odds model's RAW features for one protocol, in the order the weights name them. */
export function rawOddsFeatures(
  p: SnapshotProtocol,
  age: number | null,
  odds: OddsModel,
): number[] {
  const ageYears = (age ?? MODEL.unknown_age_days) / 365;
  const catLogit = odds.category_logit[p.category ?? 'Other'] ?? Math.log(odds.base_rate / (1 - odds.base_rate));
  const ageDays = Math.max(age ?? MODEL.unknown_age_days, 30);
  const catMom = odds.category_momentum?.[p.category ?? 'Other'] ?? 0;
  const chains = p.chains ?? [];
  const chainMom = chains.length === 0
    ? 0
    : chains.reduce((s, ch) => s + (odds.chain_momentum?.[ch] ?? 0), 0) / chains.length;
  // Radar-20, 9th feature: slug length, winsorised to the training rows' 5th/95th
  // percentiles stored on the fitted model (bounds absent only on a model fitted
  // before radar-20, where the raw length is used). Standardised with the train
  // mean/sd like the other features, in fitOdds.
  const slugLo = odds.slug_winsor_lo ?? -Infinity;
  const slugHi = odds.slug_winsor_hi ?? Infinity;
  const slugLen = Math.min(slugHi, Math.max(slugLo, p.slug.length));
  return [
    Math.log1p(ageYears),
    catLogit,
    (Math.log(p.tvl_usd) - odds.logtvl_mean) / odds.logtvl_sd,
    Math.min(p.chains.length, 5) / 5,
    Math.min(MODEL.growth_cap, Math.max(MODEL.growth_floor, finite(p.change_7d, 0))) / 100,
    (Math.log(p.tvl_usd) - Math.log(ageDays / 365)) / 5,
    catMom,
    chainMom,
    slugLen,
  ];
}

/** Standardised features: raw features centred and scaled with the train
 *  mean/sd stored on the fitted model (fitOdds). The dashboard recomputes a
 *  row's odds with these, exactly as the board did. */
export function oddsFeatures(
  p: SnapshotProtocol,
  age: number | null,
  odds: OddsModel,
): number[] {
  const raw = rawOddsFeatures(p, age, odds);
  return raw.map((v, j) => (v - (odds.feature_mean[j] ?? 0)) / (odds.feature_sd[j] ?? 1));
}

/**
 * Fit the launch-odds logistic regression on priced live protocols (y = 1) and pre-token
 * protocols (y = 0), slug-sorted so the run is deterministic. Gradient descent, 1500
 * epochs, learning rate 0.08, L2 0.005 on the weights (not the intercept). The category
 * logits come from these same rows, never from the test rows of a validation split.
 */
export function fitOdds(protocols: SnapshotProtocol[], asOf: string, epochs = 1500): OddsModel {
  const rows = protocols
    .filter((p) => isPricedLive(p) || isPreToken(p))
    .sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0))
    .map((p) => ({ p, y: isPricedLive(p) ? 1 : 0, age: ageDays(asOf, p.listed_at) }));
  const { baseRate, logits } = categoryLaunchLogits(rows);
  const mom = momentumStats(rows);
  const logTvls = rows.map((r) => Math.log(r.p.tvl_usd));
  const mean = logTvls.reduce((s, v) => s + v, 0) / logTvls.length;
  const sd = Math.sqrt(logTvls.reduce((s, v) => s + (v - mean) ** 2, 0) / logTvls.length) || 1;
  const baseLogit = Math.log(baseRate / (1 - baseRate));
  // Radar-20 winsor bounds: train 5th/95th percentiles of len(slug), computed
  // from these training rows only, before any feature is built, so the 9th
  // raw feature is already winsorised when its train mean/sd is taken.
  const trainSlugLens = rows.map((r) => r.p.slug.length);
  const odds: OddsModel = {
    intercept: 0,
    weights: [0, 0, 0, 0, 0, 0, 0, 0, 0],
    logtvl_mean: mean,
    logtvl_sd: sd,
    base_rate: baseRate,
    category_logit: Object.fromEntries(logits),
    category_momentum: Object.fromEntries(mom.category),
    chain_momentum: Object.fromEntries(mom.chain),
    slug_winsor_lo: percentile(trainSlugLens, 5),
    slug_winsor_hi: percentile(trainSlugLens, 95),
    n_live: rows.filter((r) => r.y === 1).length,
    n_pre: rows.filter((r) => r.y === 0).length,
    feature_mean: [0, 0, 0, 0, 0, 0, 0, 0, 0],
    feature_sd: [1, 1, 1, 1, 1, 1, 1, 1, 1],
  };
  // Standardise each feature with the train mean/sd (radar-15): without this
  // the L2 penalty weighs raw scales, and Design-M controls showed the
  // unstandardised fit loses ~0.06 pooled AUC to scale alone.
  const rawFeats = rows.map((r) => rawOddsFeatures(r.p, r.age, odds));
  for (let j = 0; j < 9; j++) {
    const col = rawFeats.map((x) => x[j]!);
    const mean = col.reduce((a, v) => a + v, 0) / col.length;
    const sd = Math.sqrt(col.reduce((a, v) => a + (v - mean) ** 2, 0) / col.length) || 1;
    odds.feature_mean[j] = mean;
    odds.feature_sd[j] = sd;
  }
  const feats = rawFeats.map((x) => x.map((v, j) => (v - odds.feature_mean[j]!) / odds.feature_sd[j]!));
  for (let epoch = 0; epoch < epochs; epoch++) {
    const grad = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    let grad0 = 0;
    for (let i = 0; i < rows.length; i++) {
      const x = feats[i]!;
      const z = odds.intercept + odds.weights.reduce((s, w, j) => s + w * x[j]!, 0);
      const err = sigmoid(z) - rows[i]!.y;
      grad0 += err;
      for (let j = 0; j < 9; j++) grad[j]! += err * x[j]!;
    }
    const n = rows.length;
    odds.intercept -= 0.08 * (grad0 / n);
    for (let j = 0; j < 9; j++) odds.weights[j]! -= 0.08 * (grad[j]! / n + 0.005 * odds.weights[j]!);
  }
  return odds;
}

/** One protocol's launch odds under a fitted model, clipped to [0.02, 0.98]: no row is
 *  ever scored as certain to launch or certain never to launch. */
export function launchOdds(p: SnapshotProtocol, age: number | null, odds: OddsModel): number {
  const x = oddsFeatures(p, age, odds);
  const z = odds.intercept + odds.weights.reduce((s, w, j) => s + w * x[j]!, 0);
  return Math.max(0.02, Math.min(0.98, sigmoid(z)));
}

/** AUC by the Mann-Whitney pair count, and Brier score, for scored test rows. */
export function aucBrier(scored: { p: number; y: number }[]): { auc: number; brier: number } {
  const pos = scored.filter((s) => s.y === 1).map((s) => s.p);
  const neg = scored.filter((s) => s.y === 0).map((s) => s.p);
  let wins = 0;
  for (const a of pos) for (const b of neg) wins += a > b ? 1 : a === b ? 0.5 : 0;
  const auc = pos.length > 0 && neg.length > 0 ? wins / (pos.length * neg.length) : NaN;
  const brier = scored.reduce((s, r) => s + (r.p - r.y) ** 2, 0) / scored.length;
  return { auc: round4(auc), brier: round4(brier) };
}

/**
 * Validate the odds model on two splits, each fitting its own category rates and weights
 * on its train half only (no leakage from the test rows):
 *   slug-order: even slug index trains, odd tests (the value model's split).
 *   walk-forward: listed before 2024-06-01 trains, listed on or after it tests.
 */
export function validateOdds(
  protocols: SnapshotProtocol[],
  asOf: string,
): {
  n_train: number;
  n_test: number;
  auc: number;
  brier: number;
  wf_n_train: number;
  wf_n_test: number;
  wf_auc: number;
  wf_brier: number;
} {
  const rows = protocols
    .filter((p) => isPricedLive(p) || isPreToken(p))
    .sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0));
  const score = (train: SnapshotProtocol[], test: SnapshotProtocol[]): { auc: number; brier: number } => {
    const model = fitOdds(train, asOf, 1500);
    return aucBrier(
      test.map((p) => ({ p: launchOdds(p, ageDays(asOf, p.listed_at), model), y: isPricedLive(p) ? 1 : 0 })),
    );
  };
  const slug = score(
    rows.filter((_, i) => i % 2 === 0),
    rows.filter((_, i) => i % 2 === 1),
  );
  const wfTrain = rows.filter((p) => p.listed_at !== null && p.listed_at < '2024-06-01');
  const wfTest = rows.filter((p) => p.listed_at !== null && p.listed_at >= '2024-06-01');
  const wf = score(wfTrain, wfTest);
  return {
    n_train: Math.ceil(rows.length / 2),
    n_test: Math.floor(rows.length / 2),
    auc: slug.auc,
    brier: slug.brier,
    wf_n_train: wfTrain.length,
    wf_n_test: wfTest.length,
    wf_auc: wf.auc,
    wf_brier: wf.brier,
  };
}

/** A deterministic seeded RNG (mulberry32) for the bootstrap: same seed, same ranks. */
export function seededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The three multipliers and the implied value one protocol gets under `model`. */
export function impliedValue(
  protocol: SnapshotProtocol,
  asOf: string,
  model: ModelConstants,
  peerMultiple: number,
): { implied: number; growthPct: number; growthMult: number; maturityMult: number; age: number | null } {
  const age = ageDays(asOf, protocol.listed_at);
  const rawGrowth = finite(protocol.change_7d, 0);
  const growthPct = Math.min(model.growth_cap, Math.max(model.growth_floor, rawGrowth));
  const growthMult = 1 + (growthPct / 100) * model.growth_weight;
  const ageForModel = age ?? model.unknown_age_days;
  const maturityMult = model.maturity_floor + (Math.min(Math.max(ageForModel, 0), model.maturity_days) / model.maturity_days) * model.maturity_range;
  const base = protocol.tvl_usd * peerMultiple;
  const implied = Math.max(1, Math.round(base * growthMult * maturityMult));
  return { implied, growthPct, growthMult, maturityMult, age };
}

/**
 * Launch readiness (0-100): a transparent heuristic index, not a fitted probability. Age counts
 * 25 (older, still tokenless, means a launch is more overdue), TVL scale 25 ($1M to $1B on a log
 * scale), 7-day growth 20 (-20% to +50%), chain count 15 (up to 5 chains), and 15 when the
 * category has enough live peers to price against, 7 when it does not.
 */
export function launchReadiness(p: SnapshotProtocol, age: number | null, hasPeers: boolean): number {
  const ageForModel = age ?? MODEL.unknown_age_days;
  const ageScore = 25 * (Math.min(Math.max(ageForModel, 0), MODEL.maturity_days) / MODEL.maturity_days);
  const scaleScore = 25 * Math.min(1, Math.max(0, (Math.log10(Math.max(p.tvl_usd, 1)) - 6) / 3));
  const growth = Math.min(50, Math.max(-20, finite(p.change_7d, 0)));
  const growthScore = 20 * ((growth + 20) / 70);
  const chainScore = 15 * (Math.min(p.chains.length, 5) / 5);
  const categoryScore = hasPeers ? 15 : 7;
  return Math.max(0, Math.min(100, Math.round(ageScore + scaleScore + growthScore + chainScore + categoryScore)));
}

/** DefiLlama's version-marker rule: a name ending in a release is a pool of another protocol. */
const VERSIONED = /\s(V\d+(\.\d+)?|v\d+(\.\d+)?|\d+\.\d+)$/;

/** The house watchlist rule's exclusions, applied to the early rows too: a wrapped, staked or
 *  bridged product of a token that already trades is not a launch candidate, whatever its TVL.
 *  WBTC, Coinbase Bridge, Base Bridge, Binance Bitcoin and USDT0 are the snapshot's examples:
 *  ranking one of them first would rank a token that already trades as a token yet to come. */
const WRAPPED_OR_STAKED = /\bwrapped\b|\bstaked\b|\bstaking\b/i;
const EXCHANGE_NAMED = /^(Binance|Coinbase|Bybit|Kraken|Bitget|OKX|Bitfinex|Gemini)\b/;
const WRAPPER_CATEGORIES = new Set(['Bridge', 'Canonical Bridge', 'Liquid Staking', 'Liquid Restaking', 'Restaked BTC', 'CEX']);

/** Whether a protocol is one the board may rank: pre-token, not a wrapper, staking or bridge
 *  product of an already-launched token, not an exchange, not a versioned pool. */
export function isRankable(p: SnapshotProtocol): boolean {
  return (
    isPreToken(p) &&
    p.category !== 'CEX' &&
    !WRAPPER_CATEGORIES.has(p.category ?? '') &&
    !VERSIONED.test(p.name) &&
    !WRAPPED_OR_STAKED.test(p.name) &&
    !EXCHANGE_NAMED.test(p.name)
  );
}

/** The snapshot's protocol by slug. */
function bySlug(protocols: SnapshotProtocol[]): Map<string, SnapshotProtocol> {
  return new Map(protocols.map((p) => [p.slug, p]));
}

/** The headline sentence's figures: how many watchlist slugs, how many rows, how many live protocols. */
export interface BoardSummary {
  watchlist_size: number;
  board_size: number;
  early_size: number;
  live_size: number;
}

/** How much capital one farm position needs, from the protocol's own TVL. */
export function capitalFor(p: SnapshotProtocol): number {
  if (p.tvl_usd >= 5_000_000_000) return 250;
  if (p.tvl_usd >= 1_000_000_000) return 150;
  if (p.tvl_usd >= 100_000_000) return 100;
  return 50;
}

/** How long to hold, from the protocol's age: younger protocols get a longer qualifying window. */
export function holdDaysFor(age: number | null): number {
  if (age === null) return 30;
  if (age < 180) return 60;
  if (age < 365) return 45;
  return 30;
}

/** Gas for the whole farm: setup plus $2 a week over the hold. */
export function gasFor(capital: number, holdDays: number): number {
  const setup = capital >= 150 ? 8 : 4;
  return setup + 2 * Math.ceil(holdDays / 7);
}

/** The farm verdict from the expected airdrop against the cost of farming it. */
export function farmVerdict(expected: number, cost: number): FarmVerdict {
  if (expected >= 2 * cost) return 'Farm';
  if (expected >= cost) return 'Watch';
  return 'Skip';
}

/** Score every chosen protocol the same way: value if launched, launch odds, expected
 *  value. Shared by buildBoard and the bootstrap, so the rank ranges are ranges of the
 *  same score the board ranks by. */
function scoreProtocols(
  chosen: SnapshotProtocol[],
  snapshot: Snapshot,
  model: ModelConstants,
  fit: LogLogFit,
  residuals: Map<string, { n: number; residual: number }>,
  odds: OddsModel,
  peers: { global: number; byCategory: Map<string, PeerMultiple> },
): {
  p: SnapshotProtocol;
  value: number;
  odds: number;
  expected: number;
  growthPct: number;
  growthMult: number;
  maturityMult: number;
  age: number | null;
  peer: number;
  readiness: number;
}[] {
  return chosen.map((p) => {
    const peer = effectiveMultiple(p, fit, residuals);
    const hasPeers = (peers.byCategory.get(p.category ?? 'Other')?.n ?? 0) >= PEER_MIN_N;
    const { implied, growthPct, growthMult, maturityMult, age } = impliedValue(p, snapshot.as_of, model, peer);
    const readiness = launchReadiness(p, age, hasPeers);
    const o = launchOdds(p, age, odds);
    const expected = Math.max(1, Math.round(implied * o));
    return { p, value: implied, odds: o, expected, growthPct, growthMult, maturityMult, age, peer, readiness };
  });
}

/**
 * Bootstrap rank ranges: 20 resamples of the fitting data (priced live rows for the
 * value fit, live + pre-token rows for the odds fit), each refitting both models and
 * re-ranking the same board. A row's range is its 5th-95th percentile rank across the
 * resamples (the 2nd and 19th of 20 sorted ranks). Deterministic: one fixed seed.
 */
export function bootstrapRankRanges(
  snapshot: Snapshot,
  model: ModelConstants,
  chosen: SnapshotProtocol[],
): Map<string, { lo: number; hi: number }> {
  const B = 20;
  const rng = seededRng(20261114);
  const liveBase = snapshot.protocols.filter(isPricedLive).sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0));
  const oddsBase = snapshot.protocols
    .filter((p) => isPricedLive(p) || isPreToken(p))
    .sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0));
  const ranks = new Map<string, number[]>();
  for (let b = 0; b < B; b++) {
    const liveSample = Array.from({ length: liveBase.length }, () => liveBase[Math.floor(rng() * liveBase.length)]!);
    const fit = loglogFit(liveSample);
    const residuals = shrunkResiduals(liveSample, fit);
    const oddsSample = Array.from({ length: oddsBase.length }, () => oddsBase[Math.floor(rng() * oddsBase.length)]!);
    const odds = fitOdds(oddsSample, snapshot.as_of, 800);
    const peers = peerMultiples(snapshot.protocols);
    const scored = scoreProtocols(chosen, snapshot, model, fit, residuals, odds, peers);
    scored.sort((x, y) => y.expected - x.expected || (x.p.slug < y.p.slug ? -1 : x.p.slug > y.p.slug ? 1 : 0));
    scored.forEach((s, i) => {
      const list = ranks.get(s.p.slug) ?? [];
      list.push(i + 1);
      ranks.set(s.p.slug, list);
    });
  }
  const out = new Map<string, { lo: number; hi: number }>();
  for (const [slug, list] of ranks) {
    const sorted = [...list].sort((a, b) => a - b);
    out.set(slug, { lo: sorted[1]!, hi: sorted[sorted.length - 2]! });
  }
  return out;
}

/** The protocols the board ranks, strongest first, with ranks 1..n. Ranked by expected
 *  value (value if launched x launch odds), not by value alone. */
export function buildBoard(snapshot: Snapshot, model: ModelConstants = MODEL): BoardRow[] {
  const peers = peerMultiples(snapshot.protocols);
  const live = snapshot.protocols.filter(isPricedLive).sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0));
  const fit = loglogFit(live);
  const residuals = shrunkResiduals(live, fit);
  const odds = fitOdds(snapshot.protocols, snapshot.as_of);
  const index = bySlug(snapshot.protocols);
  const chosen = new Map<string, SnapshotProtocol>();
  // The watchlist is the floor: every slug, even one the snapshot no longer carries (it cannot, but
  // the board's coverage is the gate's row and is never gambled on a missing record).
  for (const slug of snapshot.watchlist) {
    const p = index.get(slug);
    if (p !== undefined) chosen.set(slug, p);
  }
  // The early radar: every other rankable pre-token protocol in the snapshot, by TVL. The
  // watchlist is the floor, never the ceiling: a protocol above the floor that the list leaves
  // out is no worse a subject, so the board carries every rankable pre-token protocol under
  // the house watchlist rule, 198 rows in this snapshot, not a capped sample.
  const early = snapshot.protocols
    .filter((p) => !chosen.has(p.slug) && isRankable(p))
    .sort((a, b) => b.tvl_usd - a.tvl_usd || (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0))
    .slice(0, EARLY_ROWS);
  for (const p of early) chosen.set(p.slug, p);

  const chosenList = [...chosen.values()];
  const ranges = bootstrapRankRanges(snapshot, model, chosenList);
  const scored = scoreProtocols(chosenList, snapshot, model, fit, residuals, odds, peers).map((s) => {
    // The expected airdrop pool is the expected value's community share: the odds discount
    // is already in the expected value, so readiness is shown as an index only, not
    // multiplied in a second time.
    const airdrop = Math.max(0, Math.round(s.expected * AIRDROP_SHARE));
    const perFarmer = Math.max(0, Math.round(airdrop / AIRDROP_FARMERS));
    const capital = capitalFor(s.p);
    const hold = holdDaysFor(s.age);
    const gas = gasFor(capital, hold);
    const cost = capital + gas;
    const verdict = farmVerdict(perFarmer, cost);
    return { ...s, airdrop, perFarmer, verdict, cost, capital, gas, hold };
  });
  scored.sort((a, b) => b.expected - a.expected || (a.p.slug < b.p.slug ? -1 : a.p.slug > b.p.slug ? 1 : 0));
  return scored.map((s, i) => {
    // The range is the bootstrap 5th-95th percentile widened to include the point rank:
    // a resampled fit can rank a bottom row a little above or below where the full fit
    // puts it, and the range must never exclude the rank the board actually shows.
    const b = ranges.get(s.p.slug) ?? { lo: i + 1, hi: i + 1 };
    const range = { lo: Math.min(b.lo, i + 1), hi: Math.max(b.hi, i + 1) };
    return {
      rank: i + 1,
      slug: s.p.slug,
      name: s.p.name,
      category: s.p.category,
      chains: s.p.chains,
      tvl_usd: s.p.tvl_usd,
      change_7d: s.p.change_7d,
      mcap_usd: s.p.mcap_usd,
      listed_at: s.p.listed_at,
      gecko_id: s.p.gecko_id,
      symbol: s.p.symbol,
      token_status: 'pre-token',
      age_days: s.age,
      implied_value_usd: s.expected,
      value_if_launched_usd: s.value,
      launch_odds: round4(s.odds),
      expected_value_usd: s.expected,
      rank_range_lo: range.lo,
      rank_range_hi: range.hi,
      peer_multiple: s.peer,
      launch_readiness: s.readiness,
      expected_airdrop_usd: s.airdrop,
      expected_per_farmer_usd: s.perFarmer,
      farm_verdict: s.verdict,
      farm_cost_usd: s.cost,
      model: {
        base_multiple: round4(s.peer),
        growth_pct: s.growthPct,
        growth_multiplier: round4(s.growthMult),
        maturity_multiplier: round4(s.maturityMult),
        age_days: s.age,
        peer_multiple: s.peer,
      },
      farm_steps: farmSteps(s.p, s.age, {
        capital: s.capital,
        gas: s.gas,
        cost: s.cost,
        expected: s.airdrop,
        perFarmer: s.perFarmer,
        verdict: s.verdict,
        hold: s.hold,
      }).map(stepText),
    };
  });
}

const round4 = (n: number): number => Math.round(n * 1e4) / 1e4;

/** A step as one string: its action, then its cost and time, within the gate's 20..600 characters. */
export function stepText(step: FarmStep): string {
  let s = `${step.text} Cost: ${step.cost}. Time: ${step.time}.`;
  if (s.length > 600) s = `${s.slice(0, 596)}...`;
  if (s.length < 20) s = `${s} Hold the position and check the protocol's own page.`;
  return s;
}

/** The first chain a protocol names, or a neutral phrase. */
function chainOf(p: SnapshotProtocol): string {
  return p.chains.length > 0 ? p.chains[0]! : 'its main chain';
}

/** Which action family a category belongs to, from the snapshot's own category string matched
 *  on substrings, never a protocol name. One family per row; the matching order is radar-4's. */
type FarmFamily =
  | 'lending'
  | 'dex'
  | 'bridge'
  | 'staking'
  | 'perps'
  | 'prediction'
  | 'curator'
  | 'stable'
  | 'rwa'
  | 'insurance'
  | 'options'
  | 'launchpad'
  | 'nft'
  | 'payment'
  | 'index'
  | 'farm'
  | 'other';

function familyOf(category: string | null): FarmFamily {
  const c = (category ?? '').toLowerCase();
  if (c.includes('lend') || c.includes('cdp') || c.includes('collateral')) return 'lending';
  if (c.includes('dex') || c.includes('yield') || c.includes('leveraged farm')) return 'dex';
  if (c.includes('bridge')) return 'bridge';
  if (c.includes('staking') || c.includes('restak')) return 'staking';
  if (c.includes('perpetual') || c.includes('derivative')) return 'perps';
  if (c.includes('prediction')) return 'prediction';
  if (c.includes('curator') || c.includes('allocator')) return 'curator';
  if (c.includes('stable')) return 'stable';
  if (c.includes('rwa')) return 'rwa';
  if (c.includes('insurance')) return 'insurance';
  if (c.includes('options')) return 'options';
  if (c.includes('launchpad')) return 'launchpad';
  if (c.includes('nft')) return 'nft';
  if (c.includes('payment')) return 'payment';
  if (c.includes('index')) return 'index';
  if (c.includes('farm')) return 'farm';
  return 'other';
}

/** Which of a family's two action variants this protocol gets: a deterministic hash of its slug,
 *  so the same snapshot always builds the same plan and no row is special-cased by name. */
function slugVariant(slug: string): 0 | 1 {
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return (h % 2) as 0 | 1;
}

/** A short TVL figure for a step's text, from the snapshot's own TVL. */
function fmtTvl(tvl: number): string {
  if (tvl >= 1_000_000_000) return `$${(tvl / 1_000_000_000).toFixed(2)}B`;
  if (tvl >= 1_000_000) return `$${(tvl / 1_000_000).toFixed(1)}M`;
  return `$${Math.round(tvl / 1_000)}K`;
}

/** The 7-day TVL move in words, or the honest fallback when the snapshot reports none. */
function growthText(change7d: number | null): string {
  if (change7d === null) return 'its 7-day TVL change was not reported';
  return `moved ${change7d > 0 ? '+' : ''}${change7d.toFixed(2)}% over the last 7 days`;
}

/** How long a protocol has run with no token, in words, from its listing date and the snapshot. */
function ageText(age: number | null): string {
  if (age === null) return 'an unreported length of time';
  if (age >= 365) return `${(age / 365).toFixed(1)} years`;
  return `${age} days`;
}

/** Where this family’s rewards or points are checked before withdrawing, in the protocol’s own app. */
function claimPageFor(family: FarmFamily): string {
  switch (family) {
    case 'dex':
      return 'pool rewards';
    case 'lending':
      return 'supply rewards';
    case 'staking':
      return 'staking rewards';
    case 'perps':
      return 'trading rewards';
    case 'prediction':
      return 'markets rewards';
    case 'curator':
      return 'vault rewards';
    case 'stable':
      return 'savings rewards';
    case 'rwa':
      return 'yield';
    case 'insurance':
      return 'cover';
    case 'options':
      return 'options rewards';
    case 'launchpad':
      return 'sale';
    case 'nft':
      return 'marketplace rewards';
    case 'payment':
      return 'rewards';
    case 'index':
      return 'index rewards';
    case 'farm':
      return 'farm rewards';
    case 'bridge':
      return 'bridge rewards';
    default:
      return 'points or rewards';
  }
}

/** The setup step: a fresh wallet funded for this protocol, with the funding shape the family
 *  needs — a DEX position is funded half in USDC and half in the chain's native token to pair,
 *  a staking position is funded in USDC and swapped into the staking asset, the rest in USDC. */
function setupFor(family: FarmFamily, name: string, capital: number, chain: string, setupGas: number): string {
  const base = `Open a fresh wallet that holds only the funds you plan to farm for ${name}, and keep its seed phrase offline.`;
  if (family === 'dex') {
    const half = capital / 2;
    return `${base} Fund it on ${chain} with $${half} of USDC and $${half} of ${chain}'s native token, to pair in the pool, plus about $${setupGas} for gas.`;
  }
  if (family === 'staking') {
    return `${base} Fund it on ${chain} with $${capital} of USDC and swap it into the chain's staking asset, plus about $${setupGas} for gas.`;
  }
  return `${base} Fund it on ${chain} with $${capital} of USDC, plus about $${setupGas} for gas.`;
}

/** The category's action, in the words a farmer can follow. Each family has two variants — a
 *  single-tranche open and a split or paired open — and the slug hash picks one, so two rows of
 *  the same family do not read as the same sentence with the name swapped. */
function actionFor(p: SnapshotProtocol, capital: number, chain: string, variant: 0 | 1): string {
  const name = p.name;
  const half = capital / 2;
  switch (familyOf(p.category)) {
    case 'lending':
      return variant === 0
        ? `Supply $${capital} of USDC to ${name} on ${chain} and keep the position open.`
        : `Supply $${capital} of USDC to ${name} on ${chain}, then borrow a small amount against the supply and repay it within the week, so the position counts as both supply and borrowing.`;
    case 'dex':
      return variant === 0
        ? `Provide $${capital} of liquidity to ${name}'s main pool on ${chain} and keep the position open.`
        : `Swap half the USDC into the pool's other asset through ${name} on ${chain}, then provide both sides as $${capital} of liquidity and keep the position open.`;
    case 'bridge':
      return variant === 0
        ? `Bridge $${capital} of USDC to ${chain} through ${name} and use the bridged funds in its app.`
        : `Bridge $${capital} of USDC through ${name} to ${chain} in two tranches a few days apart, and use the bridged funds in its app.`;
    case 'staking':
      return variant === 0
        ? `Stake $${capital} of the chain's staking asset through ${name} and keep the receipt.`
        : `Stake $${capital} of the chain's staking asset through ${name} in two tranches a week apart, and keep both receipts.`;
    case 'perps':
      return variant === 0
        ? `Deposit $${capital} of USDC as margin on ${name} and open one small hedge.`
        : `Deposit $${capital} of USDC as margin on ${name} and open one small position with a limit order instead of a market order, so the entry price is yours.`;
    case 'prediction':
      return variant === 0
        ? `Fund $${capital} and place one market position on ${name}.`
        : `Fund $${capital} and place two small market positions on ${name} on different outcomes, so the wallet shows activity on more than one market.`;
    case 'curator':
      return variant === 0
        ? `Deposit $${capital} into a ${name} vault on ${chain} and keep the shares.`
        : `Split $${capital} across two of the vaults ${name} runs on ${chain} and keep the shares of both.`;
    case 'stable':
      return variant === 0
        ? `Mint or deposit $${capital} of the stable asset through ${name} on ${chain}.`
        : `Deposit $${capital} of USDC through ${name} on ${chain} and mint the stable asset in two tranches a week apart.`;
    case 'rwa':
      return variant === 0
        ? `Mint $${capital} of ${name}'s yield asset on ${chain} and hold it.`
        : `Mint $${capital} of ${name}'s yield asset on ${chain} in two tranches a week apart and hold both lots.`;
    case 'insurance':
      return variant === 0
        ? `Buy $${capital} of cover from ${name} on ${chain} and keep the policy.`
        : `Buy $${capital} of cover from ${name} on ${chain} for the shortest term it offers, then renew it once, so the wallet shows two cover purchases.`;
    case 'options':
      return variant === 0
        ? `Deposit $${capital} of USDC into ${name} on ${chain} and open one small options position.`
        : `Deposit $${capital} of USDC into ${name} on ${chain} and open one small call and one small put, so the position is hedged either way.`;
    case 'launchpad':
      return variant === 0
        ? `Stake or lock $${capital} of USDC on ${name} on ${chain} to join its next sale.`
        : `Lock $${capital} of USDC on ${name} on ${chain} now, and top it up with a small amount when its next sale is announced.`;
    case 'nft':
      return variant === 0
        ? `List or buy one NFT worth about $${capital} through ${name} on ${chain}.`
        : `Buy one NFT worth about $${capital} through ${name} on ${chain} and list it for resale, so the wallet shows both sides of a trade.`;
    case 'payment':
      return variant === 0
        ? `Pay $${capital} through ${name} on ${chain} and keep the receipt.`
        : `Split the payment into two: pay $${half} through ${name} on ${chain} now and $${half} next week, and keep both receipts.`;
    case 'index':
      return variant === 0
        ? `Buy $${capital} of the index token on ${name} on ${chain} and hold it.`
        : `Buy $${half} of the index token on ${name} on ${chain} now and $${half} next week, averaging the entry price.`;
    case 'farm':
      return variant === 0
        ? `Deposit $${capital} of USDC into ${name}'s farm on ${chain} and keep the position open.`
        : `Deposit $${half} of USDC into ${name}'s farm on ${chain} now and $${half} after the first harvest, and redeposit the harvest.`;
    default:
      return variant === 0
        ? `Deposit $${capital} of USDC into ${name} on ${chain} and keep the position open.`
        : `Deposit $${half} of USDC into ${name} on ${chain} now and $${half} a week later, so the position shows two deposits.`;
  }
}

/** The weekly action that keeps a position active, specific to the category and the chain:
 *  a lending position is kept alive by borrowing and repaying, a DEX position by swapping,
 *  a staking position by restaking rewards, and so on. Each family has two variants, picked by
 *  the same slug hash as the opening action, so the weekly step is not one fixed sentence. */
function weeklyActionFor(p: SnapshotProtocol, chain: string, variant: 0 | 1): string {
  const name = p.name;
  switch (familyOf(p.category)) {
    case 'lending':
      return variant === 0
        ? `Each week, borrow a small amount against your ${name} supply on ${chain} and repay it the same week, so the position shows fresh activity.`
        : `Each week, add a small amount to your ${name} supply on ${chain} and borrow a little less against it, so the position grows instead of sitting still.`;
    case 'dex':
      return variant === 0
        ? `Each week, swap a small amount through ${name}'s main pool on ${chain} and add the proceeds back to the pool, so the position shows fresh activity.`
        : `Each week, claim the pool fees ${name} pays on ${chain} and add them back to the position, so the balance grows every week.`;
    case 'bridge':
      return variant === 0
        ? `Each week, bridge a small amount through ${name} to ${chain} and back, so the position shows fresh activity.`
        : `Each week, bridge a small amount through ${name} to ${chain} and leave it there a day before bridging back, so the stay reads as a real transfer rather than a round trip.`;
    case 'staking':
      return variant === 0
        ? `Each week, claim the staking rewards ${name} pays on ${chain} and restake them, so the position shows fresh activity.`
        : `Each week, check the staking rewards ${name} pays on ${chain} and restake only half, keeping the rest as a record of the yield.`;
    case 'perps':
      return variant === 0
        ? `Each week, open and close one small hedge on ${name} on ${chain}, so the position shows fresh activity.`
        : `Each week, close the hedge on ${name} on ${chain} and open a fresh one at the new price, so the position is never left stale.`;
    case 'prediction':
      return variant === 0
        ? `Each week, place one small market position on ${name} and settle it, so the position shows fresh activity.`
        : `Each week, settle the oldest open position on ${name} and place one new one, so the wallet always holds a live market.`;
    case 'curator':
      return variant === 0
        ? `Each week, move a small amount between the vaults ${name} runs on ${chain}, so the position shows fresh activity.`
        : `Each week, check the vaults ${name} runs on ${chain} and move a small amount into whichever one earned more, so the position follows performance.`;
    case 'stable':
      return variant === 0
        ? `Each week, mint a small amount of the stable asset through ${name} on ${chain} and redeem it, so the position shows fresh activity.`
        : `Each week, redeem a small amount of the stable asset through ${name} on ${chain} and mint it back, so the wallet shows both directions.`;
    case 'rwa':
      return variant === 0
        ? `Each week, claim the yield ${name} pays on ${chain} and add it back to the position, so the position shows fresh activity.`
        : `Each week, check the yield ${name} pays on ${chain} and record it in the farm log before adding it back, so the return is tracked.`;
    case 'insurance':
      return variant === 0
        ? `Each week, check the cover ${name} sold you on ${chain} and renew or top it up if it is close to expiry, so the position shows fresh activity.`
        : `Each week, check the cover ${name} sold you on ${chain} and note the expiry in the farm log, so a renewal is never missed.`;
    case 'options':
      return variant === 0
        ? `Each week, open and close one small options position on ${name} on ${chain}, so the position shows fresh activity.`
        : `Each week, close the options position on ${name} on ${chain} before expiry and open a fresh one, so no position is left to expire worthless.`;
    case 'launchpad':
      return variant === 0
        ? `Each week, vote or check in on ${name}'s next sale on ${chain}, so the position shows fresh activity.`
        : `Each week, read ${name}'s announcements for its next sale on ${chain} and confirm the locked amount still qualifies.`;
    case 'nft':
      return variant === 0
        ? `Each week, list or bid on one NFT through ${name} on ${chain}, so the position shows fresh activity.`
        : `Each week, check the floor of the NFT you hold through ${name} on ${chain} and adjust the listing price if it moved.`;
    case 'payment':
      return variant === 0
        ? `Each week, make one small payment through ${name} on ${chain}, so the position shows fresh activity.`
        : `Each week, pay a small recurring amount through ${name} on ${chain} to the same recipient, so the wallet shows a pattern, not a one-off.`;
    case 'index':
      return variant === 0
        ? `Each week, rebalance a small amount of the index token on ${name} on ${chain}, so the position shows fresh activity.`
        : `Each week, check the index token's weight on ${name} on ${chain} and rebalance only if one holding drifted, so the trades stay small.`;
    case 'farm':
      return variant === 0
        ? `Each week, harvest the farm rewards ${name} pays on ${chain} and redeposit them, so the position shows fresh activity.`
        : `Each week, harvest the farm rewards ${name} pays on ${chain}, redeposit half and keep half as a record of the yield.`;
    default:
      return variant === 0
        ? `Each week, make one small deposit, swap or vote on ${name} on ${chain}, so the position shows fresh activity.`
        : `Each week, alternate: one week a small deposit on ${name} on ${chain}, the next week a small swap or vote, so the activity varies.`;
  }
}

export interface FarmEconomics {
  capital: number;
  gas: number;
  cost: number;
  expected: number;
  perFarmer: number;
  verdict: FarmVerdict;
  hold: number;
}

/**
 * A protocol's farm plan: seven steps, each an action with a cost and a time, plus a verdict step
 * that states the money in, the money the model expects out, and the call. Every step is derived
 * from the protocol's own record (slug, category, chains, TVL, 7-day change, age) and the model's
 * own economics (capital, gas, hold, expected value, verdict) — never from a hand-written list of
 * protocols. No two rows share a whole plan: the setup names the chain and the funding shape, the
 * action and the weekly step each have two per-family variants picked by a hash of the slug, the
 * hold step carries the row's own TVL and 7-day move, the claim step names the family's rewards
 * page and the row's age, and the log step records the row's own numbers.
 */
export function farmSteps(p: SnapshotProtocol, age: number | null, econ: FarmEconomics): FarmStep[] {
  const chain = chainOf(p);
  const capital = econ.capital;
  const hold = econ.hold;
  const family = familyOf(p.category);
  const variant = slugVariant(p.slug);
  // Setup gas, the same $4 / $8 split gasFor charges: radar-4's step-2 cost tested the whole gas
  // total (>= $8 always) and so always printed $8; the setup step and the action step now both
  // print the setup gas the row actually pays.
  const setupGas = capital >= 150 ? 8 : 4;
  const action = actionFor(p, capital, chain, variant);
  const verdictLine =
    econ.verdict === 'Farm'
      ? `Farm it: your share of the pool is about $${econ.perFarmer} against $${econ.cost} in, more than twice the cost.`
      : econ.verdict === 'Watch'
        ? `Watch it: your share of the pool is about $${econ.perFarmer} against $${econ.cost} in, roughly breaking even, so farm only with money you can leave parked.`
        : `Skip it for now: your share of the pool is about $${econ.perFarmer} against $${econ.cost} in, less than the cost of farming, so wait for a better setup.`;
  return [
    {
      text: setupFor(family, p.name, capital, chain, setupGas),
      cost: `about $${setupGas} of gas for the first transaction`,
      time: '5 minutes',
    },
    {
      text: action,
      cost: `$${capital} of capital and about $${setupGas} of gas`,
      time: '15 minutes to set up',
    },
    {
      text: weeklyActionFor(p, chain, variant),
      cost: 'about $2 of gas a week',
      time: '10 minutes a week',
    },
    {
      text: `Hold the position for at least ${hold} days so the activity is counted in more than one snapshot. ${p.name} holds ${fmtTvl(p.tvl_usd)} in TVL and ${growthText(p.change_7d)}. Airdrop snapshots are usually taken without warning, so do not withdraw before ${p.name} announces a snapshot or a token: withdraw only after you have claimed.`,
      cost: `the $${capital} stays in the position`,
      time: `${hold} days`,
    },
    {
      text: `Before you withdraw, open ${p.name}'s ${claimPageFor(family)} page — ${p.name} has run ${ageText(age)} with no token on record, so if it announces points, they will appear there first. Claim only from the official site, never pay to claim, never share your seed phrase — and ignore any claim link sent to you by message or email.`,
      cost: 'no fee to check, and never pay to claim',
      time: '10 minutes',
    },
    {
      text: `Write the farm log for ${p.name}: ${p.category ?? 'no category'} on ${chain}, $${capital} in, hold ${hold} days, expected about $${econ.perFarmer} per farmer against $${econ.cost} in, verdict ${econ.verdict}. Log the wallet, the dates and every transaction, so you can repeat the position or unwind it.`,
      cost: 'nothing but the log',
      time: '5 minutes',
    },
    {
      text: `Verdict for ${p.name}: total cost about $${econ.cost} ($${capital} capital + $${econ.gas} gas over ${hold} days). Expected airdrop pool about $${econ.expected}, about $${econ.perFarmer} per farmer if 1,000 farmers share it. ${verdictLine}`,
      cost: `expected per farmer about $${econ.perFarmer}`,
      time: 'read this before you start',
    },
  ];
}

/** The live-token protocols, by market cap, for the dashboard's Live token view.
 *  Exactly the priced live set the accounting panel names (128 in this snapshot),
 *  exchanges included: they already trade, so their market cap is a fact, and the
 *  tab separates every trading protocol from the pre-token ranking. */
export function liveRows(snapshot: Snapshot): LiveRow[] {
  return snapshot.protocols
    .filter((p) => isPricedLive(p))
    .sort((a, b) => (b.mcap_usd ?? 0) - (a.mcap_usd ?? 0) || b.tvl_usd - a.tvl_usd)
    .slice(0, LIVE_ROWS)
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      category: p.category,
      chains: p.chains,
      tvl_usd: p.tvl_usd,
      mcap_usd: p.mcap_usd,
      change_7d: p.change_7d,
    }));
}

/**
 * Held-out validation, computed at run time from the priced live rows: split by slug order
 * (even index trains, odd index tests), fit log(mcap) = a + b x log(TVL) on the train half and
 * compare it with a flat median mcap/TVL multiple on the test half, by median |log error|.
 * Also the full-set log-log fit and its R^2, and the radar-4 model's own held-out error: the
 * train-half log-log fit plus the train-half shrunk category residuals, the growth weight and
 * the maturity range, scored on the test half; and the radar-4 model's R^2 on the full live
 * set (log implied value against log market cap). A second, walk-forward split (listed before
 * 2024-06-01 trains, on or after it tests) is computed the same way. Honest numbers: R^2 is
 * only about 0.27, so the model is a rough ranking, not a price forecast.
 */
export function validateModel(protocols: SnapshotProtocol[], asOf: string): Validation {
  const live = protocols.filter(isPricedLive).sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0));
  const train = live.filter((_, i) => i % 2 === 0);
  const test = live.filter((_, i) => i % 2 === 1);
  const fit = (rows: SnapshotProtocol[]): { a: number; b: number; r2: number } => {
    const xs = rows.map((p) => Math.log(p.tvl_usd));
    const ys = rows.map((p) => Math.log(p.mcap_usd!));
    const mx = xs.reduce((s, v) => s + v, 0) / xs.length;
    const my = ys.reduce((s, v) => s + v, 0) / ys.length;
    let sxy = 0;
    let sxx = 0;
    let syy = 0;
    for (let i = 0; i < xs.length; i++) {
      sxy += (xs[i]! - mx) * (ys[i]! - my);
      sxx += (xs[i]! - mx) ** 2;
      syy += (ys[i]! - my) ** 2;
    }
    const b = sxx === 0 ? 0 : sxy / sxx;
    const a = my - b * mx;
    return { a, b, r2: sxx === 0 || syy === 0 ? 0 : (sxy * sxy) / (sxx * syy) };
  };
  const full = fit(live);
  const trainFit = fit(train);
  const flat = median(train.map((p) => p.mcap_usd! / p.tvl_usd));
  const errLog = test.map((p) => Math.abs(Math.log(p.mcap_usd!) - (trainFit.a + trainFit.b * Math.log(p.tvl_usd))));
  const errFlat = test.map((p) => Math.abs(Math.log(p.mcap_usd!) - Math.log(flat * p.tvl_usd)));
  // The radar-4 model on the held-out half: train-half fit, train-half shrunk residuals, then
  // the growth and maturity multipliers the model actually applies (age from the snapshot).
  const trainResid = shrunkResiduals(train, trainFit);
  const modelErr = test.map((p) => {
    const adj = trainResid.get(p.category ?? 'Other')?.residual ?? 0;
    const growthPct = Math.min(MODEL.growth_cap, Math.max(MODEL.growth_floor, finite(p.change_7d, 0)));
    const growthMult = 1 + (growthPct / 100) * MODEL.growth_weight;
    const age = ageDays(asOf, p.listed_at) ?? MODEL.unknown_age_days;
    const maturityMult = MODEL.maturity_floor + (Math.min(Math.max(age, 0), MODEL.maturity_days) / MODEL.maturity_days) * MODEL.maturity_range;
    const pred = trainFit.a + trainFit.b * Math.log(p.tvl_usd) + adj + Math.log(growthMult) + Math.log(maturityMult);
    return Math.abs(Math.log(p.mcap_usd!) - pred);
  });
  // The radar-4 model's R^2 on the full live set: log implied value against log market cap.
  const fullResid = shrunkResiduals(live, full);
  const xs = live.map((p) => {
    const adj = fullResid.get(p.category ?? 'Other')?.residual ?? 0;
    const growthPct = Math.min(MODEL.growth_cap, Math.max(MODEL.growth_floor, finite(p.change_7d, 0)));
    const growthMult = 1 + (growthPct / 100) * MODEL.growth_weight;
    const age = ageDays(asOf, p.listed_at) ?? MODEL.unknown_age_days;
    const maturityMult = MODEL.maturity_floor + (Math.min(Math.max(age, 0), MODEL.maturity_days) / MODEL.maturity_days) * MODEL.maturity_range;
    return full.a + full.b * Math.log(p.tvl_usd) + adj + Math.log(growthMult) + Math.log(maturityMult);
  });
  const ys = live.map((p) => Math.log(p.mcap_usd!));
  const mx = xs.reduce((s, v) => s + v, 0) / xs.length;
  const my = ys.reduce((s, v) => s + v, 0) / ys.length;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < xs.length; i++) {
    sxy += (xs[i]! - mx) * (ys[i]! - my);
    sxx += (xs[i]! - mx) ** 2;
    syy += (ys[i]! - my) ** 2;
  }
  // Second split, walk-forward by listing date: train on live protocols listed before
  // 2024-06-01, test on those listed on or after it (rows with no listing date excluded).
  const wfTrain = live.filter((p) => p.listed_at !== null && p.listed_at < '2024-06-01');
  const wfTest = live.filter((p) => p.listed_at !== null && p.listed_at >= '2024-06-01');
  const wfFit = fit(wfTrain);
  const wfResid = shrunkResiduals(wfTrain, wfFit);
  const wfModelErr = wfTest.map((p) => {
    const adj = wfResid.get(p.category ?? 'Other')?.residual ?? 0;
    const growthPct = Math.min(MODEL.growth_cap, Math.max(MODEL.growth_floor, finite(p.change_7d, 0)));
    const growthMult = 1 + (growthPct / 100) * MODEL.growth_weight;
    const age = ageDays(asOf, p.listed_at) ?? MODEL.unknown_age_days;
    const maturityMult = MODEL.maturity_floor + (Math.min(Math.max(age, 0), MODEL.maturity_days) / MODEL.maturity_days) * MODEL.maturity_range;
    const pred = wfFit.a + wfFit.b * Math.log(p.tvl_usd) + adj + Math.log(growthMult) + Math.log(maturityMult);
    return Math.abs(Math.log(p.mcap_usd!) - pred);
  });
  const wfLogErr = wfTest.map((p) => Math.abs(Math.log(p.mcap_usd!) - (wfFit.a + wfFit.b * Math.log(p.tvl_usd))));
  const oddsVal = validateOdds(protocols, asOf);
  return {
    n_live: live.length,
    n_train: train.length,
    n_test: test.length,
    loglog_intercept: round4(full.a),
    loglog_slope: round4(full.b),
    loglog_r2: round4(full.r2),
    loglog_median_abs_log_error: round4(median(errLog)),
    flat_median_multiple: round4(flat),
    flat_median_abs_log_error: round4(median(errFlat)),
    model_median_abs_log_error: round4(median(modelErr)),
    model_r2: round4(sxx === 0 || syy === 0 ? 0 : (sxy * sxy) / (sxx * syy)),
    wf_n_train: wfTrain.length,
    wf_n_test: wfTest.length,
    wf_loglog_median_abs_log_error: round4(median(wfLogErr)),
    wf_model_median_abs_log_error: round4(median(wfModelErr)),
    odds_n_train: oddsVal.n_train,
    odds_n_test: oddsVal.n_test,
    odds_auc: oddsVal.auc,
    odds_brier: oddsVal.brier,
    odds_wf_n_train: oddsVal.wf_n_train,
    odds_wf_n_test: oddsVal.wf_n_test,
    odds_wf_auc: oddsVal.wf_auc,
    odds_wf_brier: oddsVal.wf_brier,
  };
}

/** A board row's compact form for data.js, with the farm plan generated in the page. */
export function radarRow(row: BoardRow): RadarRow {
  return {
    rank: row.rank,
    slug: row.slug,
    name: row.name,
    category: row.category,
    chains: row.chains,
    tvl_usd: row.tvl_usd,
    change_7d: row.change_7d,
    mcap_usd: row.mcap_usd,
    listed_at: row.listed_at,
    age_days: row.age_days,
    implied_value_usd: row.implied_value_usd,
    value_if_launched_usd: row.value_if_launched_usd,
    launch_odds: row.launch_odds,
    expected_value_usd: row.expected_value_usd,
    rank_range_lo: row.rank_range_lo,
    rank_range_hi: row.rank_range_hi,
    growth_multiplier: row.model.growth_multiplier,
    maturity_multiplier: row.model.maturity_multiplier,
    peer_multiple: row.peer_multiple,
    launch_readiness: row.launch_readiness,
    expected_airdrop_usd: row.expected_airdrop_usd,
    expected_per_farmer_usd: row.expected_per_farmer_usd,
    farm_verdict: row.farm_verdict,
    farm_cost_usd: row.farm_cost_usd,
  };
}

/** Everything the dashboard renders, from the snapshot. */
export function buildRadar(snapshot: Snapshot, model: ModelConstants = MODEL): { board: BoardRow[]; radar: RadarData } {
  const board = buildBoard(snapshot, model);
  const live = liveRows(snapshot);
  const peers = peerMultiples(snapshot.protocols);
  const early = board.filter((r) => !snapshot.watchlist.includes(r.slug)).length;
  const boardCategories = new Set(board.map((r) => r.category ?? 'Other'));
  const peerList = [...peers.byCategory.values()]
    .filter((e) => e.n >= PEER_MIN_N && boardCategories.has(e.category))
    .sort((a, b) => a.multiple - b.multiple)
    .map((e) => ({ category: e.category, n: e.n, multiple: round4(e.multiple) }));
  const radar: RadarData = {
    as_of: snapshot.as_of,
    source: snapshot.source,
    floor_usd: snapshot.floor_usd,
    model,
    model_version: MODEL_VERSION,
    airdrop_share: AIRDROP_SHARE,
    airdrop_farmers: AIRDROP_FARMERS,
    watchlist_size: snapshot.watchlist.length,
    board_size: board.length,
    early_size: early,
    live_size: live.length,
    global_multiple: round4(peers.global),
    peer_multiples: peerList,
    validation: validateModel(snapshot.protocols, snapshot.as_of),
    odds: fitOdds(snapshot.protocols, snapshot.as_of),
    accounting: buildAccounting(snapshot, board),
    rows: board.map(radarRow),
    live,
  };
  return { board, radar };
}

/** Why one pre-token protocol is not ranked, in the order the reasons are checked. */
export function exclusionReason(p: SnapshotProtocol): string {
  if (p.category === 'CEX') return 'exchange (CEX)';
  if (WRAPPER_CATEGORIES.has(p.category ?? '')) return `wrapper / staking / bridge product (${p.category})`;
  if (VERSIONED.test(p.name)) return 'versioned pool of another protocol';
  if (WRAPPED_OR_STAKED.test(p.name)) return 'wrapped / staked product in its name';
  if (EXCHANGE_NAMED.test(p.name)) return 'named after an exchange';
  return 'other';
}

/** The 758-protocol accounting: every protocol in the snapshot lands in exactly one bucket. */
export function buildAccounting(snapshot: Snapshot, board: BoardRow[]): Accounting {
  const ranked = new Set(board.map((r) => r.slug));
  const byReason = new Map<string, number>();
  let excluded = 0;
  let livePriced = 0;
  let tokenNoMcap = 0;
  for (const p of snapshot.protocols) {
    if (ranked.has(p.slug)) continue;
    if (isPricedLive(p)) {
      livePriced++;
      continue;
    }
    if (isPreToken(p)) {
      excluded++;
      const reason = exclusionReason(p);
      byReason.set(reason, (byReason.get(reason) ?? 0) + 1);
      continue;
    }
    tokenNoMcap++;
  }
  return {
    total: snapshot.protocols.length,
    ranked: board.length,
    excluded_pre_token: excluded,
    excluded_by_reason: [...byReason.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([reason, count]) => ({ reason, count })),
    live_priced: livePriced,
    token_no_mcap: tokenNoMcap,
  };
}

/** The snapshot out of a file's text, refused unless it is the shape the model scores. */
export function parseSnapshot(text: string): Snapshot {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new SnapshotError('snapshot.json is not JSON');
  }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) throw new SnapshotError('snapshot.json is not a JSON object');
  const o = raw as Record<string, unknown>;
  if (typeof o.as_of !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(o.as_of)) throw new SnapshotError('snapshot.json has no as_of date');
  if (typeof o.source !== 'string') throw new SnapshotError('snapshot.json has no source');
  if (typeof o.floor_usd !== 'number' || !Number.isSafeInteger(o.floor_usd) || o.floor_usd <= 0) throw new SnapshotError('snapshot.json has no floor_usd');
  if (!Array.isArray(o.protocols)) throw new SnapshotError('snapshot.json has no protocols array');
  if (!Array.isArray(o.watchlist) || o.watchlist.some((s) => typeof s !== 'string')) throw new SnapshotError('snapshot.json has no watchlist of slugs');
  const protocols = o.protocols.map((v, i) => {
    if (typeof v !== 'object' || v === null || Array.isArray(v)) throw new SnapshotError(`snapshot.json's protocol ${i} is not an object`);
    const p = v as Record<string, unknown>;
    if (typeof p.slug !== 'string' || typeof p.name !== 'string' || typeof p.tvl_usd !== 'number' || !Number.isFinite(p.tvl_usd)) {
      throw new SnapshotError(`snapshot.json's protocol ${i} lacks a slug, a name or a TVL`);
    }
    return {
      slug: p.slug,
      name: p.name,
      category: typeof p.category === 'string' ? p.category : null,
      chains: Array.isArray(p.chains) ? p.chains.filter((c): c is string => typeof c === 'string') : [],
      tvl_usd: p.tvl_usd,
      change_7d: typeof p.change_7d === 'number' && Number.isFinite(p.change_7d) ? p.change_7d : null,
      mcap_usd: typeof p.mcap_usd === 'number' && Number.isFinite(p.mcap_usd) ? p.mcap_usd : null,
      listed_at: typeof p.listed_at === 'string' ? p.listed_at : null,
      gecko_id: typeof p.gecko_id === 'string' ? p.gecko_id : null,
      symbol: typeof p.symbol === 'string' ? p.symbol : null,
    };
  });
  return {
    as_of: o.as_of,
    source: o.source,
    floor_usd: o.floor_usd,
    protocols,
    watchlist: o.watchlist as string[],
  };
}

/** Why a board is not one the gate will take, or null: coverage, ranks, order, one shared implied value, and farm steps. */
export function boardIssue(board: BoardRow[], snapshot: Snapshot): string | null {
  const slugs = new Set(board.map((r) => r.slug));
  const missing = snapshot.watchlist.filter((s) => !slugs.has(s));
  if (missing.length > 0) return `the board misses ${missing.length} watchlist slug${missing.length === 1 ? '' : 's'}: ${missing.slice(0, 5).join(', ')}`;
  const ranks = board.map((r) => r.rank).sort((a, b) => a - b);
  for (let i = 0; i < ranks.length; i++) if (ranks[i] !== i + 1) return `rank ${i + 1} is ${ranks[i]}`;
  for (let i = 1; i < board.length; i++) if (board[i]!.implied_value_usd > board[i - 1]!.implied_value_usd) return `row ${i + 1} outranks row ${i} on implied value`;
  if (board.length >= 2 && board[0]!.implied_value_usd === board[board.length - 1]!.implied_value_usd) {
    return `all ${board.length} rows share the same implied value $${board[0]!.implied_value_usd}: a board that ranks nothing by value is not a ranking`;
  }
  for (const r of board) {
    const steps = r.farm_steps;
    if (steps.length < 3 || steps.length > 12) return `${r.slug} has ${steps.length} farm steps`;
    for (const s of steps) if (s.length < 20 || s.length > 600) return `${r.slug} has a farm step of ${s.length} characters`;
    if (!Number.isSafeInteger(r.implied_value_usd) || r.implied_value_usd <= 0) return `${r.slug} has implied value ${r.implied_value_usd}`;
    if (r.implied_value_usd !== r.expected_value_usd) return `${r.slug} has implied value ${r.implied_value_usd} but expected value ${r.expected_value_usd}`;
    if (!(r.launch_odds >= 0.02 && r.launch_odds <= 0.98)) return `${r.slug} has launch odds ${r.launch_odds}`;
    if (r.value_if_launched_usd < r.implied_value_usd) return `${r.slug} has value if launched below its expected value`;
    if (r.rank_range_lo > r.rank || r.rank_range_hi < r.rank || r.rank_range_lo < 1 || r.rank_range_hi > board.length) {
      return `${r.slug} has rank range ${r.rank_range_lo}-${r.rank_range_hi} around rank ${r.rank}`;
    }
  }
  return null;
}

/** A compact data.js: the dashboard's whole dataset as one script, no fetch and no network. */
export function dataScript(radar: RadarData): string {
  return `window.RADAR=${JSON.stringify(radar)};\n`;
}
