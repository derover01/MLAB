"use client";

import { useAppStore } from "@/lib/store";
import { getLevelProgress } from "@/data/levels";
import { LEARNINGS } from "@/data/learnings";
import { learningProgressStats } from "@/lib/progression";
import { getSimulationCase } from "@/data/simulationCases";
import { SKILL_LABELS, type SkillKey } from "@/lib/types";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatTile } from "@/components/ui/StatTile";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";
import { ACHIEVEMENTS } from "@/data/achievements";

export default function ProfilePage() {
  const xp = useAppStore((s) => s.xp);
  const streakDays = useAppStore((s) => s.streakDays);
  const learningProgress = useAppStore((s) => s.learningProgress);
  const challengeResults = useAppStore((s) => s.challengeResults);
  const simulationSessions = useAppStore((s) => s.simulationSessions);
  const skillScores = useAppStore((s) => s.skillScores);
  const unlockedAchievements = useAppStore((s) => s.unlockedAchievementIds);
  const hasHydrated = useAppStore((s) => s.hasHydrated);

  const { current } = getLevelProgress(xp);
  const stats = learningProgressStats(LEARNINGS, learningProgress);

  const skillEntries = (Object.keys(SKILL_LABELS) as SkillKey[]).map((key) => ({
    key,
    label: SKILL_LABELS[key],
    score: skillScores[key],
  }));
  const bestSkill = [...skillEntries].sort((a, b) => b.score - a.score)[0];
  const weakestSkill = [...skillEntries].sort((a, b) => a.score - b.score)[0];

  const avgMarketingScore = simulationSessions.length
    ? Math.round(
        simulationSessions.reduce((sum, s) => sum + (s.marketingScore?.overall ?? 0), 0) /
          simulationSessions.length,
      )
    : 0;

  if (!hasHydrated) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Profil</h1>
        <p className="text-sm text-foreground-muted mt-1">{current.title} · {xp} XP</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile label="Learnings abgeschlossen" value={`${stats.completed}/${stats.total}`} />
        <StatTile label="Challenges gelöst" value={String(challengeResults.length)} />
        <StatTile label="Ø Marketing Score" value={String(avgMarketingScore)} />
        <StatTile label="Streak" value={`${streakDays} Tage`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Beste & schwächste Fähigkeit" />
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-success">Stärkste Fähigkeit: {bestSkill.label}</span>
                <span>{bestSkill.score}</span>
              </div>
              <ProgressBar value={bestSkill.score} colorClassName="bg-success" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-warning">Ausbaufähig: {weakestSkill.label}</span>
                <span>{weakestSkill.score}</span>
              </div>
              <ProgressBar value={weakestSkill.score} colorClassName="bg-warning" />
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Achievements" subtitle={`${unlockedAchievements.length} / ${ACHIEVEMENTS.length} freigeschaltet`} />
          <div className="flex flex-wrap gap-2">
            {unlockedAchievements.length === 0 && (
              <p className="text-sm text-foreground-muted">Noch keine Achievements freigeschaltet.</p>
            )}
            {unlockedAchievements.map((id) => {
              const a = ACHIEVEMENTS.find((x) => x.id === id);
              return a ? <Badge key={id} tone="perfect">{a.title}</Badge> : null;
            })}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Simulation History" subtitle="Alle bisherigen Simulationsläufe" />
        {simulationSessions.length === 0 ? (
          <p className="text-sm text-foreground-muted">Noch keine Simulationen abgeschlossen.</p>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-foreground-muted border-b border-border">
                  <th className="py-2 pr-4">Case</th>
                  <th className="py-2 pr-4">Spend</th>
                  <th className="py-2 pr-4">Revenue</th>
                  <th className="py-2 pr-4">ROAS</th>
                  <th className="py-2 pr-4">Marketing Score</th>
                </tr>
              </thead>
              <tbody>
                {simulationSessions.map((session) => {
                  const simCase = getSimulationCase(session.caseId);
                  return (
                    <tr key={session.id} className="border-b border-border/50">
                      <td className="py-2 pr-4">{simCase?.title ?? session.caseId}</td>
                      <td className="py-2 pr-4">{formatCurrency(session.totals.spend)}</td>
                      <td className="py-2 pr-4">{formatCurrency(session.totals.revenue)}</td>
                      <td className="py-2 pr-4">{session.totals.roas.toFixed(1)}</td>
                      <td className="py-2 pr-4 font-medium">{session.marketingScore?.overall ?? "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
