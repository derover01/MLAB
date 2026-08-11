"use client";

import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { getLevelProgress } from "@/data/levels";
import { LEARNINGS } from "@/data/learnings";
import { learningProgressStats, nextIncompleteLearning } from "@/lib/progression";
import { CHALLENGES } from "@/data/challenges";
import { getSimulationCase } from "@/data/simulationCases";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { StatTile } from "@/components/ui/StatTile";
import { Badge } from "@/components/ui/Badge";
import { SkillRadarChart } from "@/components/dashboard/SkillRadarChart";
import { DailyQuestionCard } from "@/components/dashboard/DailyQuestionCard";
import { formatCurrency } from "@/lib/utils";
import { ArrowRight, FlaskConical, Sparkles, Target, TrendingUp } from "lucide-react";
import { useEffect } from "react";

export default function DashboardPage() {
  const hasHydrated = useAppStore((s) => s.hasHydrated);
  const xp = useAppStore((s) => s.xp);
  const skillScores = useAppStore((s) => s.skillScores);
  const learningProgress = useAppStore((s) => s.learningProgress);
  const challengeResults = useAppStore((s) => s.challengeResults);
  const simulationSessions = useAppStore((s) => s.simulationSessions);
  const touchActivity = useAppStore((s) => s.touchActivity);

  useEffect(() => {
    touchActivity();
  }, [touchActivity]);

  const { current, next, progressPct, xpToNext } = getLevelProgress(xp);
  const stats = learningProgressStats(LEARNINGS, learningProgress);
  const nextLearning = nextIncompleteLearning(LEARNINGS, learningProgress);

  const openChallenge = CHALLENGES.find(
    (c) => !challengeResults.some((r) => r.challengeId === c.id),
  );

  const lastSession = simulationSessions[simulationSessions.length - 1];
  const lastCase = lastSession ? getSimulationCase(lastSession.caseId) : undefined;

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-primary to-primary/80 border-none text-primary-foreground">
        <p className="text-sm opacity-90">Willkommen zurück.</p>
        <h1 className="text-2xl font-semibold mt-1">
          {hasHydrated ? current.title : "Marketing Lab"}
        </h1>
        <div className="mt-4 max-w-sm">
          <div className="flex items-center justify-between text-xs mb-1 opacity-90">
            <span>{xp} XP</span>
            {next && <span>{xpToNext} XP bis {next.title}</span>}
          </div>
          <ProgressBar value={progressPct} max={100} trackClassName="bg-white/20" colorClassName="bg-white" />
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Learning Progress"
            subtitle={`${stats.completed} / ${stats.total} Learnings abgeschlossen`}
            action={<Badge tone="primary">{stats.pct} %</Badge>}
          />
          <ProgressBar value={stats.completed} max={stats.total} className="mb-4" />
          {nextLearning ? (
            <Link href={`/learnings/${nextLearning.id}`}>
              <Button>
                Learning fortsetzen <ArrowRight size={15} />
              </Button>
            </Link>
          ) : (
            <p className="text-sm text-foreground-muted">Alle verfügbaren Learnings abgeschlossen 🎉</p>
          )}
        </Card>

        <Card>
          <CardHeader title="Aktuelle Challenge" action={<Target size={16} className="text-primary" />} />
          {openChallenge ? (
            <>
              <p className="text-sm text-foreground mb-1">{openChallenge.title}</p>
              <p className="text-xs text-foreground-muted mb-4">{openChallenge.scenario}</p>
              <Link href={`/challenges/${openChallenge.id}`}>
                <Button size="sm">Challenge starten</Button>
              </Link>
            </>
          ) : (
            <p className="text-sm text-foreground-muted">Alle Challenges gelöst. Weitere folgen bald.</p>
          )}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Marketing Skill Score"
            subtitle="Deine Fähigkeiten über alle Marketing-Disziplinen"
          />
          <SkillRadarChart scores={skillScores} />
        </Card>

        <Card>
          <CardHeader title="Letzte Simulation" action={<FlaskConical size={16} className="text-primary" />} />
          {lastSession && lastCase ? (
            <div className="space-y-3">
              <p className="text-sm font-medium text-foreground">{lastCase.title}</p>
              <div className="grid grid-cols-2 gap-2">
                <StatTile label="Spend" value={formatCurrency(lastSession.totals.spend)} />
                <StatTile label="ROAS" value={lastSession.totals.roas.toFixed(1)} />
                <StatTile label="Customers" value={String(Math.round(lastSession.totals.customers))} />
                <StatTile
                  label="Marketing Score"
                  value={lastSession.marketingScore ? String(lastSession.marketingScore.overall) : "—"}
                />
              </div>
              <Link href={`/simulator/${lastCase.id}`}>
                <Button size="sm" variant="secondary">Simulation fortsetzen</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-foreground-muted">Noch keine Simulation gestartet.</p>
              <Link href="/simulator">
                <Button size="sm">
                  <Sparkles size={14} /> Erste Simulation starten
                </Button>
              </Link>
            </div>
          )}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DailyQuestionCard />
        </div>
        <Card>
          <CardHeader title="Dein Fortschritt" action={<TrendingUp size={16} className="text-primary" />} />
          <div className="space-y-3">
            <StatTile label="XP gesamt" value={String(xp)} />
            <StatTile label="Simulationen" value={String(simulationSessions.length)} />
            <StatTile label="Challenges gelöst" value={String(challengeResults.length)} />
          </div>
        </Card>
      </div>
    </div>
  );
}
