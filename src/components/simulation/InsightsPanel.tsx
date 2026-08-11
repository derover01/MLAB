import type { FeedbackItem, FeedbackTier, PhaseResult, SimulationCase, SimulationTotals } from "@/lib/types";
import type { DecisionScores } from "@/lib/simulationEngine";
import { bestAndWorstChannel } from "@/lib/scoring";
import { benchmarkFeedback } from "@/lib/feedback";
import { FeedbackCard } from "@/components/feedback/FeedbackCard";
import { uid } from "@/lib/utils";

const TIER_WEIGHT: Record<FeedbackTier, number> = {
  critical: 0,
  warning: 1,
  perfect: 2,
  success: 3,
  info: 4,
};

export function computeInsights(
  simCase: SimulationCase,
  totals: SimulationTotals,
  phaseResults: PhaseResult[],
  scores: DecisionScores,
): FeedbackItem[] {
  const items: FeedbackItem[] = [];

  items.push(benchmarkFeedback("CTR", totals.ctr, simCase.benchmarks.ctr, " %"));
  items.push(benchmarkFeedback("Conversion Rate", totals.conversionRate, simCase.benchmarks.conversionRate, " %"));
  items.push(benchmarkFeedback("ROAS", totals.roas, simCase.benchmarks.roas, "x"));

  const ctrHealthy = totals.ctr >= simCase.benchmarks.ctr[0];
  const conversionWeak = totals.conversionRate < simCase.benchmarks.conversionRate[0];
  if (ctrHealthy && conversionWeak) {
    items.push({
      id: uid("fb"),
      tier: "warning",
      title: "Deine Anzeigen erhalten ausreichend Klicks.",
      body: "Die CTR liegt im gesunden Bereich — das Problem entsteht wahrscheinlich erst nach dem Klick. Prüfe Landingpage und Angebot.",
    });
  }

  if (scores.budgetConcentration > 70) {
    items.push({
      id: uid("fb"),
      tier: "critical",
      title: "Starke Abhängigkeit von einem einzigen Kanal.",
      body: `Über ${Math.round(scores.budgetConcentration)} % deines Budgets fließen in einen Kanal. Das erhöht dein Risiko, falls dieser Kanal an Wirkung verliert.`,
    });
  }

  const { best, worst } = bestAndWorstChannel(simCase, phaseResults);
  if (best && worst && best.channelId !== worst.channelId && worst.spend > 0) {
    const diffPct = worst.roas > 0 ? Math.round(((best.roas - worst.roas) / worst.roas) * 100) : 100;
    items.push({
      id: uid("fb"),
      tier: "info",
      title: `${best.label} performt aktuell am stärksten.`,
      body: `${best.label} erzielt einen um ca. ${diffPct}% höheren ROAS als ${worst.label}.`,
    });
  }

  return items.sort((a, b) => TIER_WEIGHT[a.tier] - TIER_WEIGHT[b.tier]).slice(0, 4);
}

export function InsightsPanel({ insights }: { insights: FeedbackItem[] }) {
  if (!insights.length) return null;
  return (
    <div className="space-y-2">
      {insights.map((insight) => (
        <FeedbackCard key={insight.id} tier={insight.tier} title={insight.title} body={insight.body} />
      ))}
    </div>
  );
}
