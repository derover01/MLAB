"use client";

import { useAppStore } from "@/lib/store";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatTile } from "@/components/ui/StatTile";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";
import { SKILL_LABELS, type SkillKey } from "@/lib/types";
import { getSimulationCase } from "@/data/simulationCases";

const TOOLTIP_STYLE = {
  background: "var(--chart-surface)",
  border: "1px solid var(--chart-grid)",
  borderRadius: 8,
  fontSize: 12,
  color: "var(--chart-ink)",
};

export default function AnalyticsPage() {
  const xpEvents = useAppStore((s) => s.xpEvents);
  const learningProgress = useAppStore((s) => s.learningProgress);
  const simulationSessions = useAppStore((s) => s.simulationSessions);
  const skillScores = useAppStore((s) => s.skillScores);
  const hasHydrated = useAppStore((s) => s.hasHydrated);

  if (!hasHydrated) return null;

  const xpSeries = xpEvents.reduce<{ index: number; XP: number }[]>((acc, event) => {
    const previous = acc[acc.length - 1]?.XP ?? 0;
    acc.push({ index: acc.length + 1, XP: previous + event.amount });
    return acc;
  }, []);
  const cumulative = xpSeries[xpSeries.length - 1]?.XP ?? 0;

  const quizScores = Object.values(learningProgress)
    .map((p) => p.quizScore)
    .filter((s): s is number => typeof s === "number");
  const avgQuizAccuracy = quizScores.length
    ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
    : 0;

  const completedSims = simulationSessions.filter((s) => s.completedAt);
  const scoreSeries = completedSims.map((s, i) => ({
    attempt: `#${i + 1}`,
    Score: s.marketingScore?.overall ?? 0,
    case: getSimulationCase(s.caseId)?.title ?? s.caseId,
  }));

  const skillData = (Object.keys(SKILL_LABELS) as SkillKey[]).map((key) => ({
    skill: SKILL_LABELS[key],
    score: skillScores[key],
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Analytics</h1>
        <p className="text-sm text-foreground-muted mt-1">Deine persönliche Entwicklung über Zeit.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatTile label="Gesamt-XP" value={String(cumulative)} />
        <StatTile label="Ø Quiz Accuracy" value={`${avgQuizAccuracy} %`} />
        <StatTile label="Simulationen abgeschlossen" value={String(completedSims.length)} />
        <StatTile label="Learnings abgeschlossen" value={String(Object.values(learningProgress).filter((p) => p.completed).length)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="XP-Verlauf" subtitle="Kumulierte XP über alle Aktivitäten" />
          {xpSeries.length ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={xpSeries}>
                  <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
                  <XAxis dataKey="index" tick={{ fill: "var(--chart-ink-muted)", fontSize: 11 }} axisLine={{ stroke: "var(--chart-baseline)" }} tickLine={false} />
                  <YAxis tick={{ fill: "var(--chart-ink-muted)", fontSize: 11 }} axisLine={false} tickLine={false} width={40} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Line type="monotone" dataKey="XP" stroke="var(--chart-1)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-sm text-foreground-muted">Noch keine Aktivität erfasst.</p>
          )}
        </Card>

        <Card>
          <CardHeader title="Marketing Score über Zeit" subtitle="Verlauf über deine Simulationsversuche" />
          {scoreSeries.length ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={scoreSeries}>
                  <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
                  <XAxis dataKey="attempt" tick={{ fill: "var(--chart-ink-muted)", fontSize: 11 }} axisLine={{ stroke: "var(--chart-baseline)" }} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fill: "var(--chart-ink-muted)", fontSize: 11 }} axisLine={false} tickLine={false} width={32} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Line type="monotone" dataKey="Score" stroke="var(--chart-3)" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-sm text-foreground-muted">Noch keine abgeschlossene Simulation.</p>
          )}
        </Card>
      </div>

      <Card>
        <CardHeader title="Skills im Überblick" subtitle="Stärkste und schwächste Marketing-Disziplinen" />
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={skillData} layout="vertical" margin={{ left: 24 }}>
              <CartesianGrid stroke="var(--chart-grid)" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tick={{ fill: "var(--chart-ink-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="skill" tick={{ fill: "var(--chart-ink-secondary)", fontSize: 11 }} axisLine={false} tickLine={false} width={140} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Bar dataKey="score" fill="var(--chart-1)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
