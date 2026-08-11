"use client";

import { useMemo, useState } from "react";
import type { BudgetAllocation, MarketingDecisions, SimulationCase, SimulationSession } from "@/lib/types";
import { computeDecisionScores, simulatePhase, aggregateTotals, getPhaseDays } from "@/lib/simulationEngine";
import { computeMarketingScore } from "@/lib/scoring";
import { useAppStore } from "@/lib/store";
import { XP_REWARDS } from "@/data/levels";
import { ACHIEVEMENTS } from "@/data/achievements";
import { uid, formatCurrency, formatNumber } from "@/lib/utils";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatTile } from "@/components/ui/StatTile";
import { Badge } from "@/components/ui/Badge";
import { OptionSelector } from "@/components/simulation/OptionSelector";
import { BudgetAllocator } from "@/components/simulation/BudgetAllocator";
import { SpendRevenueChart, ChannelPerformanceChart } from "@/components/simulation/SimulationCharts";
import { FunnelBars } from "@/components/simulation/FunnelBars";
import { computeInsights, InsightsPanel } from "@/components/simulation/InsightsPanel";
import { PostSimulationReport } from "@/components/simulation/PostSimulationReport";
import { MapPin, Wallet, Calendar, Target as TargetIcon } from "lucide-react";

export function SimulationRunner({ simCase }: { simCase: SimulationCase }) {
  const sessions = useAppStore((s) => s.simulationSessions);
  const saveSimulationSession = useAppStore((s) => s.saveSimulationSession);
  const addXp = useAppStore((s) => s.addXp);
  const unlockAchievement = useAppStore((s) => s.unlockAchievement);
  const applyMarketingScoreToSkills = useAppStore((s) => s.applyMarketingScoreToSkills);
  const hasHydrated = useAppStore((s) => s.hasHydrated);

  const existing = sessions.find((s) => s.caseId === simCase.id && !s.completedAt);
  const [sessionId, setSessionId] = useState<string | null>(existing?.id ?? null);

  const session = sessions.find((s) => s.id === sessionId) ?? null;

  const [audienceId, setAudienceId] = useState<string | null>(null);
  const [positioningId, setPositioningId] = useState<string | null>(null);
  const [offerId, setOfferId] = useState<string | null>(null);
  const [copyId, setCopyId] = useState<string | null>(null);
  const [landingPageId, setLandingPageId] = useState<string | null>(null);
  const [allocations, setAllocations] = useState<Record<string, number>>({});

  const phaseDays = useMemo(() => getPhaseDays(simCase.durationDays), [simCase.durationDays]);

  if (!hasHydrated) return null;

  if (!session) {
    const totalAllocated = Object.values(allocations).reduce((s, v) => s + (v || 0), 0);
    const readyToStart =
      audienceId && positioningId && offerId && copyId && landingPageId && totalAllocated > 0 && totalAllocated <= simCase.budget;

    function startSimulation() {
      const budgetAllocations: BudgetAllocation[] = simCase.channels
        .map((c) => ({ channelId: c.id, amount: allocations[c.id] || 0 }))
        .filter((a) => a.amount > 0);

      const decisions: MarketingDecisions = {
        audienceId: audienceId!,
        positioningId: positioningId!,
        offerId: offerId!,
        copyId: copyId!,
        landingPageId: landingPageId!,
        budgetAllocations,
      };

      const newSession: SimulationSession = {
        id: uid("sim"),
        caseId: simCase.id,
        startedAt: new Date().toISOString(),
        decisions,
        phaseResults: [],
        currentDayIndex: -1,
        totals: aggregateTotals(simCase, []),
      };
      saveSimulationSession(newSession);
      setSessionId(newSession.id);
    }

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Card>
          <CardHeader title={simCase.title} subtitle={simCase.situation} />
          <div className="flex flex-wrap gap-4 text-xs text-foreground-muted">
            <span className="flex items-center gap-1"><MapPin size={12} /> {simCase.location}</span>
            <span className="flex items-center gap-1"><Wallet size={12} /> {formatCurrency(simCase.budget, simCase.currency)}</span>
            <span className="flex items-center gap-1"><Calendar size={12} /> {simCase.durationDays} Tage</span>
            <span className="flex items-center gap-1"><TargetIcon size={12} /> {simCase.goal}</span>
          </div>
        </Card>

        <Card>
          <CardHeader title="1. Zielgruppe wählen" />
          <OptionSelector options={simCase.audiences} value={audienceId} onChange={setAudienceId} />
        </Card>

        <Card>
          <CardHeader title="2. Positionierung wählen" />
          <OptionSelector options={simCase.positioning} value={positioningId} onChange={setPositioningId} />
        </Card>

        <Card>
          <CardHeader title="3. Angebot (Offer) wählen" />
          <OptionSelector options={simCase.offers} value={offerId} onChange={setOfferId} />
        </Card>

        <Card>
          <CardHeader title="4. Ad Copy wählen" />
          <OptionSelector options={simCase.copyOptions} value={copyId} onChange={setCopyId} />
        </Card>

        <Card>
          <CardHeader title="5. Landingpage wählen" />
          <OptionSelector options={simCase.landingPages} value={landingPageId} onChange={setLandingPageId} />
        </Card>

        <Card>
          <CardHeader title="6. Budget auf Kanäle verteilen" subtitle={`Gesamtbudget: ${formatCurrency(simCase.budget, simCase.currency)}`} />
          <BudgetAllocator
            channels={simCase.channels}
            budget={simCase.budget}
            currency={simCase.currency}
            allocations={allocations}
            onChange={(channelId, amount) => setAllocations((prev) => ({ ...prev, [channelId]: amount }))}
          />
        </Card>

        <Button size="lg" onClick={startSimulation} disabled={!readyToStart}>
          Simulation starten
        </Button>
      </div>
    );
  }

  // --- Running / completed simulation ---
  const scores = computeDecisionScores(simCase, session.decisions);
  const isComplete = Boolean(session.completedAt);
  const nextIndex = session.currentDayIndex + 1;
  const nextDay = phaseDays[nextIndex];

  function handleNextPhase() {
    if (!session) return;
    const prevDay = session.currentDayIndex >= 0 ? phaseDays[session.currentDayIndex] : 0;
    const day = phaseDays[nextIndex];
    const daysInPhase = day - prevDay;

    const newResults = simulatePhase(simCase, session.decisions, scores, day, daysInPhase);
    const phaseResults = [...session.phaseResults, ...newResults];
    const totals = aggregateTotals(simCase, phaseResults);
    const isLast = nextIndex === phaseDays.length - 1;

    const updated: SimulationSession = {
      ...session,
      phaseResults,
      totals,
      currentDayIndex: nextIndex,
      completedAt: isLast ? new Date().toISOString() : undefined,
    };

    if (isLast) {
      const marketingScore = computeMarketingScore(simCase, session.decisions, scores, totals);
      updated.marketingScore = marketingScore;
      applyMarketingScoreToSkills(marketingScore);
      addXp(XP_REWARDS.simulationComplete, `Simulation abgeschlossen: ${simCase.title}`);

      const isFirstSimulation = !sessions.some((s) => s.completedAt);
      if (isFirstSimulation) unlockAchievement(ACHIEVEMENTS.find((a) => a.id === "first-campaign")!);
      if (totals.profit > 0) unlockAchievement(ACHIEVEMENTS.find((a) => a.id === "first-profitable")!);
      if (totals.roas >= 4) unlockAchievement(ACHIEVEMENTS.find((a) => a.id === "roas-master")!);
      if (totals.clicks >= 1000) unlockAchievement(ACHIEVEMENTS.find((a) => a.id === "thousand-visitors")!);
      if (marketingScore.overall >= 90) unlockAchievement(ACHIEVEMENTS.find((a) => a.id === "perfect-funnel")!);
    } else {
      addXp(XP_REWARDS.simulationPhase, `Phase simuliert: Tag ${day}`);
    }

    saveSimulationSession(updated);
  }

  const insights = computeInsights(simCase, session.totals, session.phaseResults, scores);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-xl font-semibold text-foreground">{simCase.title}</h1>
          <p className="text-sm text-foreground-muted">{simCase.goal}</p>
        </div>
        <Badge tone={isComplete ? "success" : "primary"}>
          {isComplete ? "Abgeschlossen" : `Tag ${session.currentDayIndex >= 0 ? phaseDays[session.currentDayIndex] : 0} / ${simCase.durationDays}`}
        </Badge>
      </div>

      {isComplete && session.marketingScore ? (
        <PostSimulationReport
          breakdown={session.marketingScore}
          totals={session.totals}
          goal={simCase.goal}
          currency={simCase.currency}
        />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatTile label="Spend" value={formatCurrency(session.totals.spend, simCase.currency)} />
            <StatTile label="Clicks" value={formatNumber(session.totals.clicks)} />
            <StatTile label="CTR" value={`${session.totals.ctr.toFixed(2)} %`} />
            <StatTile label="ROAS" value={session.totals.roas.toFixed(2)} />
            <StatTile label="Leads" value={formatNumber(session.totals.leads)} />
            <StatTile label="Conversion Rate" value={`${session.totals.conversionRate.toFixed(2)} %`} />
            <StatTile label="Customers" value={formatNumber(session.totals.customers)} />
            <StatTile label="Revenue" value={formatCurrency(session.totals.revenue, simCase.currency)} />
          </div>

          {session.phaseResults.length > 0 && (
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader title="Spend & Revenue über Zeit" />
                <SpendRevenueChart phaseResults={session.phaseResults} />
              </Card>
              <Card>
                <CardHeader title="Channel Performance (ROAS)" />
                <ChannelPerformanceChart simCase={simCase} phaseResults={session.phaseResults} />
              </Card>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader title="Funnel" />
              <FunnelBars
                impressions={session.totals.impressions}
                clicks={session.totals.clicks}
                leads={session.totals.leads}
                customers={session.totals.customers}
              />
            </Card>
            <Card>
              <CardHeader title="Live Insights" subtitle="Basierend auf deinen aktuellen Simulationsdaten" />
              {insights.length ? <InsightsPanel insights={insights} /> : (
                <p className="text-sm text-foreground-muted">Starte die erste Phase, um Insights zu erhalten.</p>
              )}
            </Card>
          </div>

          <div className="flex justify-center">
            <Button size="lg" onClick={handleNextPhase}>
              Nächste Phase simulieren (Tag {nextDay})
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
