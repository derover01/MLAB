import Link from "next/link";
import type { MarketingScoreBreakdown, SimulationTotals } from "@/lib/types";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";
import { CheckCircle2, AlertTriangle, TrendingUp, ArrowRight } from "lucide-react";

const DIMENSION_LABELS: Record<keyof Omit<MarketingScoreBreakdown, "overall">, string> = {
  strategy: "Strategie",
  targeting: "Targeting",
  positioning: "Positionierung",
  offer: "Angebot",
  creative: "Creative",
  copywriting: "Copywriting",
  channelSelection: "Kanalwahl",
  budgetAllocation: "Budgetverteilung",
  conversionOptimization: "Conversion Optimization",
  analytics: "Analytics",
};

const DIMENSION_LEARNING: Record<keyof Omit<MarketingScoreBreakdown, "overall">, { id: string; title: string }> = {
  strategy: { id: "learning-27", title: "Learning 27: Die komplette Marketingstrategie" },
  targeting: { id: "learning-03", title: "Learning 3: Zielgruppen" },
  positioning: { id: "learning-06", title: "Learning 6: Positionierung" },
  offer: { id: "learning-08", title: "Learning 8: Angebot / Offer" },
  creative: { id: "learning-13", title: "Learning 13: Hooks" },
  copywriting: { id: "learning-12", title: "Learning 12: Copywriting" },
  channelSelection: { id: "learning-20", title: "Learning 20: Paid Advertising Grundlagen" },
  budgetAllocation: { id: "learning-26", title: "Learning 26: Marketingbudget & Channel Mix" },
  conversionOptimization: { id: "learning-24", title: "Learning 24: Landingpages & CRO" },
  analytics: { id: "learning-25", title: "Learning 25: Marketing Analytics & KPIs" },
};

export function PostSimulationReport({
  breakdown,
  totals,
  goal,
  currency,
}: {
  breakdown: MarketingScoreBreakdown;
  totals: SimulationTotals;
  goal: string;
  currency: string;
}) {
  const dims = (Object.keys(DIMENSION_LABELS) as (keyof typeof DIMENSION_LABELS)[])
    .map((key) => ({ key, label: DIMENSION_LABELS[key], score: breakdown[key] }))
    .sort((a, b) => b.score - a.score);

  const strong = dims.slice(0, 3);
  const weak = [...dims].sort((a, b) => a.score - b.score).slice(0, 3);
  const biggestMistake = weak[0];
  const bestDecision = strong[0];
  const recommendation = DIMENSION_LEARNING[biggestMistake.key];

  return (
    <div className="space-y-6">
      <Card className="text-center py-8">
        <p className="text-xs uppercase tracking-wide text-foreground-muted mb-2">
          Marketing Performance Report
        </p>
        <p className="text-5xl font-bold text-primary">{breakdown.overall}</p>
        <p className="text-sm text-foreground-muted mt-1">Overall Score / 100</p>
        <div className="flex justify-center gap-6 mt-6 text-sm">
          <div>
            <p className="font-semibold text-foreground">{formatCurrency(totals.revenue, currency)}</p>
            <p className="text-xs text-foreground-muted">Revenue</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">{totals.roas.toFixed(1)}x</p>
            <p className="text-xs text-foreground-muted">ROAS</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">{Math.round(totals.customers)}</p>
            <p className="text-xs text-foreground-muted">Neue Kunden</p>
          </div>
        </div>
        <p className="text-xs text-foreground-muted mt-4 max-w-md mx-auto">Ziel: {goal}</p>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader title="Was lief gut?" action={<CheckCircle2 size={16} className="text-success" />} />
          <ul className="space-y-2">
            {strong.map((d) => (
              <li key={d.key} className="flex items-center justify-between text-sm">
                <span className="text-foreground">{d.label}</span>
                <Badge tone="success">{d.score}</Badge>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Was lief schlecht?" action={<AlertTriangle size={16} className="text-warning" />} />
          <ul className="space-y-2">
            {weak.map((d) => (
              <li key={d.key} className="flex items-center justify-between text-sm">
                <span className="text-foreground">{d.label}</span>
                <Badge tone="warning">{d.score}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <CardHeader title="Größter Fehler & beste Entscheidung" action={<TrendingUp size={16} className="text-primary" />} />
        <div className="grid gap-4 sm:grid-cols-2 text-sm">
          <div>
            <p className="text-xs font-semibold text-danger uppercase tracking-wide mb-1">Größter Fehler</p>
            <p className="text-foreground-muted">
              {biggestMistake.label} war mit einem Score von {biggestMistake.score} dein größter Schwachpunkt in dieser Simulation.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-success uppercase tracking-wide mb-1">Beste Entscheidung</p>
            <p className="text-foreground-muted">
              {bestDecision.label} war mit einem Score von {bestDecision.score} deine stärkste Entscheidung.
            </p>
          </div>
        </div>
      </Card>

      <Card className="bg-primary-soft border-primary/20">
        <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">Was solltest du lernen?</p>
        <p className="text-sm text-foreground mb-3">
          {biggestMistake.label} war dein größter Engpass. Statt mehr Budget einzusetzen, lohnt es sich, hier gezielt nachzuschärfen.
        </p>
        <Link href={`/learnings/${recommendation.id}`} className="inline-flex items-center gap-1 text-sm font-medium text-primary">
          {recommendation.title} <ArrowRight size={14} />
        </Link>
      </Card>
    </div>
  );
}
