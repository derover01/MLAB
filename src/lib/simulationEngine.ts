import type {
  ChannelId,
  MarketingDecisions,
  PhaseResult,
  SimulationCase,
  SimulationTotals,
} from "@/lib/types";
import { clamp, safeDiv } from "@/lib/utils";

// Checkpoints at which the user can "simulate the next phase", expressed as a
// fraction of the case's total duration (spec reference case: 30 days -> 1/3/7/14/30).
const PHASE_FRACTIONS = [1 / 30, 3 / 30, 7 / 30, 14 / 30, 1] as const;

export function getPhaseDays(durationDays: number): number[] {
  const days = PHASE_FRACTIONS.map((f) => Math.round(f * durationDays));
  // Ensure strictly increasing, unique checkpoints even for very short durations.
  const unique: number[] = [];
  for (const d of days) {
    const day = Math.max(d, (unique[unique.length - 1] ?? 0) + 1);
    unique.push(Math.min(day, durationDays));
  }
  return Array.from(new Set(unique));
}

export interface DecisionScores {
  targeting: number;
  offer: number;
  positioning: number;
  copy: number;
  landingPage: number;
  channelFit: Record<ChannelId, number>;
  budgetConcentration: number; // 0-100, 100 = all-in on one channel (risk)
}

export function computeDecisionScores(
  simCase: SimulationCase,
  decisions: MarketingDecisions,
): DecisionScores {
  const audience = simCase.audiences.find((a) => a.id === decisions.audienceId);
  const offer = simCase.offers.find((o) => o.id === decisions.offerId);
  const positioning = simCase.positioning.find((p) => p.id === decisions.positioningId);
  const copy = simCase.copyOptions.find((c) => c.id === decisions.copyId);
  const landingPage = simCase.landingPages.find((l) => l.id === decisions.landingPageId);

  const channelFit: Record<string, number> = {};
  for (const channel of simCase.channels) {
    channelFit[channel.id] = audience
      ? channel.fitByAudience[audience.id] ?? 50
      : 50;
  }

  const activeAllocations = decisions.budgetAllocations.filter((a) => a.amount > 0);
  const totalBudget = activeAllocations.reduce((sum, a) => sum + a.amount, 0);
  const maxShare = totalBudget
    ? Math.max(...activeAllocations.map((a) => a.amount)) / totalBudget
    : 0;
  const budgetConcentration = clamp(maxShare * 100, 0, 100);

  return {
    targeting: audience?.fitScore ?? 50,
    offer: offer?.score ?? 50,
    positioning: positioning?.score ?? 50,
    copy: copy?.score ?? 50,
    landingPage: landingPage?.score ?? 50,
    channelFit: channelFit as Record<ChannelId, number>,
    budgetConcentration,
  };
}

function scoreMultiplier(score: number, min: number, max: number): number {
  return min + (clamp(score, 0, 100) / 100) * (max - min);
}

// Small seeded jitter so numbers don't look perfectly round, without being wildly random.
function jitter(seed: number, amplitude: number): number {
  const x = Math.sin(seed * 999.7) * 10000;
  const frac = x - Math.floor(x);
  return 1 + (frac - 0.5) * 2 * amplitude;
}

/**
 * Runs one simulation phase (the days between two checkpoints) for every channel
 * that has budget allocated, using the funnel model from the product spec:
 * budget -> CPM -> impressions -> CTR -> clicks -> LP conversion -> leads ->
 * sales conversion -> customers -> revenue -> ROAS.
 */
export function simulatePhase(
  simCase: SimulationCase,
  decisions: MarketingDecisions,
  scores: DecisionScores,
  day: number,
  daysInPhase: number,
): PhaseResult[] {
  const results: PhaseResult[] = [];
  const audience = simCase.audiences.find((a) => a.id === decisions.audienceId);

  for (const allocation of decisions.budgetAllocations) {
    if (allocation.amount <= 0) continue;
    const channel = simCase.channels.find((c) => c.id === allocation.channelId);
    if (!channel) continue;

    const spend = (allocation.amount / simCase.durationDays) * daysInPhase * jitter(day + spendSeed(channel.id), 0.05);

    const channelFit = scores.channelFit[channel.id] ?? 50;
    const ctrMultiplier =
      scoreMultiplier(scores.targeting, 0.7, 1.3) *
      scoreMultiplier(scores.copy, 0.8, 1.25) *
      scoreMultiplier(channelFit, 0.75, 1.2);
    const effectiveCtr = clamp(channel.expectedCtr * ctrMultiplier * jitter(day + spendSeed(channel.id) + 1, 0.08), 0.05, 25);

    // Better CTR/quality lowers effective CPM slightly (like an ad-auction quality score).
    const qualityDiscount = scoreMultiplier(effectiveCtr / Math.max(channel.expectedCtr, 0.1), 0.9, 1.05);
    const effectiveCpm = channel.avgCpm / qualityDiscount;

    const impressions = safeDiv(spend, effectiveCpm) * 1000;
    const clicks = impressions * (effectiveCtr / 100);
    const cpc = safeDiv(spend, clicks);
    const cpm = safeDiv(spend, impressions) * 1000;

    const baseConversion =
      (simCase.benchmarks.conversionRate[0] + simCase.benchmarks.conversionRate[1]) / 2;
    const conversionMultiplier =
      scoreMultiplier(scores.offer, 0.6, 1.4) *
      scoreMultiplier(scores.positioning, 0.8, 1.2) *
      scoreMultiplier(scores.landingPage, 0.55, 1.45) *
      scoreMultiplier(channel.intentLevel, 0.7, 1.3) *
      scoreMultiplier(audience?.fitScore ?? 50, 0.75, 1.2);
    const conversionRate = clamp(
      baseConversion * conversionMultiplier * jitter(day + spendSeed(channel.id) + 2, 0.1),
      0.05,
      40,
    );
    const leads = clicks * (conversionRate / 100);

    // Lead -> customer base rate, case-specific: a car or property has a much longer,
    // lower-probability sales cycle than a fitness membership or an impulse fashion purchase.
    const salesConversionBase = simCase.leadToCustomerRate ?? 35;
    const salesConversionMultiplier =
      scoreMultiplier(scores.offer, 0.8, 1.25) *
      scoreMultiplier(channel.intentLevel, 0.85, 1.2);
    const salesConversionRate = clamp(salesConversionBase * salesConversionMultiplier, 5, 90);
    const customers = leads * (salesConversionRate / 100);

    const revenue = customers * simCase.price;
    const cpa = safeDiv(spend, customers);
    const roas = safeDiv(revenue, spend);

    results.push({
      day,
      channelId: channel.id,
      spend,
      impressions,
      clicks,
      ctr: effectiveCtr,
      cpc,
      cpm,
      leads,
      conversionRate,
      customers,
      cpa,
      revenue,
      roas,
    });
  }

  return results;
}

function spendSeed(channelId: string): number {
  let hash = 0;
  for (let i = 0; i < channelId.length; i++) hash += channelId.charCodeAt(i) * (i + 1);
  return hash;
}

export function aggregateTotals(
  simCase: SimulationCase,
  phaseResults: PhaseResult[],
): SimulationTotals {
  const spend = sum(phaseResults, (r) => r.spend);
  const impressions = sum(phaseResults, (r) => r.impressions);
  const clicks = sum(phaseResults, (r) => r.clicks);
  const leads = sum(phaseResults, (r) => r.leads);
  const customers = sum(phaseResults, (r) => r.customers);
  const revenue = sum(phaseResults, (r) => r.revenue);
  const profit = revenue * simCase.margin - spend;

  return {
    spend,
    impressions,
    clicks,
    ctr: safeDiv(clicks, impressions) * 100,
    cpc: safeDiv(spend, clicks),
    cpm: safeDiv(spend, impressions) * 1000,
    leads,
    conversionRate: safeDiv(leads, clicks) * 100,
    customers,
    cpa: safeDiv(spend, customers),
    revenue,
    profit,
    roas: safeDiv(revenue, spend),
    cac: safeDiv(spend, customers),
    aov: safeDiv(revenue, customers),
  };
}

function sum<T>(items: T[], pick: (item: T) => number): number {
  return items.reduce((total, item) => total + pick(item), 0);
}

export function channelTotals(phaseResults: PhaseResult[], channelId: ChannelId) {
  const items = phaseResults.filter((r) => r.channelId === channelId);
  const spend = sum(items, (r) => r.spend);
  const revenue = sum(items, (r) => r.revenue);
  const clicks = sum(items, (r) => r.clicks);
  const impressions = sum(items, (r) => r.impressions);
  const customers = sum(items, (r) => r.customers);
  return {
    channelId,
    spend,
    revenue,
    clicks,
    impressions,
    customers,
    roas: safeDiv(revenue, spend),
    ctr: safeDiv(clicks, impressions) * 100,
  };
}
