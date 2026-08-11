import type {
  MarketingScoreBreakdown,
  PhaseResult,
  SimulationCase,
  SimulationTotals,
} from "@/lib/types";
import type { DecisionScores } from "@/lib/simulationEngine";
import { channelTotals } from "@/lib/simulationEngine";
import { clamp, safeDiv } from "@/lib/utils";

function benchmarkScore(value: number, range: [number, number]): number {
  const [low, high] = range;
  const span = (high - low) / 2 || 1;
  if (value >= low && value <= high) {
    // Inside the benchmark band: 70-90 depending on closeness to the top.
    return 70 + clamp(((value - low) / (high - low)) * 20, 0, 20);
  }
  if (value > high) {
    // Above benchmark: reward, with diminishing returns.
    return clamp(90 + ((value - high) / span) * 10, 90, 100);
  }
  // Below benchmark: penalize proportionally to how far below.
  return clamp(70 - ((low - value) / span) * 60, 0, 70);
}

export function computeMarketingScore(
  simCase: SimulationCase,
  decisions: { budgetAllocations: { channelId: string; amount: number }[] },
  scores: DecisionScores,
  totals: SimulationTotals,
): MarketingScoreBreakdown {
  const targeting = scores.targeting;
  const positioning = scores.positioning;
  const offer = scores.offer;
  const copywriting = scores.copy;
  const creative = (scores.copy + scores.landingPage) / 2;

  const activeAllocations = decisions.budgetAllocations.filter((a) => a.amount > 0);
  const totalBudget = activeAllocations.reduce((s, a) => s + a.amount, 0);
  const weightedChannelFit = totalBudget
    ? activeAllocations.reduce((s, a) => {
        const fit = scores.channelFit[a.channelId as keyof typeof scores.channelFit] ?? 50;
        return s + fit * (a.amount / totalBudget);
      }, 0)
    : 50;
  const channelSelection = weightedChannelFit;

  const concentrationPenalty = clamp((scores.budgetConcentration - 60) * 0.8, 0, 40);
  const roasQuality = clamp(safeDiv(totals.roas, simCase.benchmarks.roas[1]) * 100, 0, 100);
  const budgetAllocation = clamp(
    weightedChannelFit * 0.6 + roasQuality * 0.4 - concentrationPenalty,
    0,
    100,
  );

  const conversionOptimization = benchmarkScore(
    totals.conversionRate,
    simCase.benchmarks.conversionRate,
  );

  const ctrHealth = benchmarkScore(totals.ctr, simCase.benchmarks.ctr);
  const roasHealth = benchmarkScore(totals.roas, simCase.benchmarks.roas);
  const analytics = (ctrHealth + roasHealth + conversionOptimization) / 3;

  const strategy = (targeting + positioning + offer) / 3;

  const overall = clamp(
    strategy * 0.15 +
      targeting * 0.12 +
      positioning * 0.08 +
      offer * 0.12 +
      creative * 0.1 +
      copywriting * 0.1 +
      channelSelection * 0.1 +
      budgetAllocation * 0.08 +
      conversionOptimization * 0.1 +
      analytics * 0.05,
    0,
    100,
  );

  return {
    strategy: Math.round(strategy),
    targeting: Math.round(targeting),
    positioning: Math.round(positioning),
    offer: Math.round(offer),
    creative: Math.round(creative),
    copywriting: Math.round(copywriting),
    channelSelection: Math.round(channelSelection),
    budgetAllocation: Math.round(budgetAllocation),
    conversionOptimization: Math.round(conversionOptimization),
    analytics: Math.round(analytics),
    overall: Math.round(overall),
  };
}

export function bestAndWorstChannel(simCase: SimulationCase, phaseResults: PhaseResult[]) {
  const ids = Array.from(new Set(phaseResults.map((r) => r.channelId)));
  const totalsByChannel = ids.map((id) => channelTotals(phaseResults, id));
  if (!totalsByChannel.length) return { best: null, worst: null };
  const sorted = [...totalsByChannel].sort((a, b) => b.roas - a.roas);
  const label = (id: string) => simCase.channels.find((c) => c.id === id)?.label ?? id;
  return {
    best: sorted[0] ? { ...sorted[0], label: label(sorted[0].channelId) } : null,
    worst:
      sorted.length > 1
        ? { ...sorted[sorted.length - 1], label: label(sorted[sorted.length - 1].channelId) }
        : null,
  };
}
