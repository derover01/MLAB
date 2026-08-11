"use client";

import { useState } from "react";
import type { Challenge } from "@/lib/types";
import { useAppStore } from "@/lib/store";
import { XP_REWARDS } from "@/data/levels";
import { ACHIEVEMENTS } from "@/data/achievements";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FeedbackCard } from "@/components/feedback/FeedbackCard";
import { HintLadder } from "@/components/feedback/HintLadder";
import { cn } from "@/lib/utils";
import { BarChart3 } from "lucide-react";

export function ChallengeRunner({ challenge }: { challenge: Challenge }) {
  const results = useAppStore((s) => s.challengeResults);
  const saveChallengeResult = useAppStore((s) => s.saveChallengeResult);
  const addXp = useAppStore((s) => s.addXp);
  const unlockAchievement = useAppStore((s) => s.unlockAchievement);

  const [diagnosisId, setDiagnosisId] = useState<string | null>(null);
  const [diagnosisSubmitted, setDiagnosisSubmitted] = useState(false);
  const [decisionId, setDecisionId] = useState<string | null>(null);
  const [decisionSubmitted, setDecisionSubmitted] = useState(false);

  const diagnosisCorrect = challenge.diagnosisOptions.find((o) => o.id === diagnosisId)?.isCorrect ?? false;
  const decisionOption = challenge.decisionOptions.find((o) => o.id === decisionId);

  function submitDiagnosis() {
    if (!diagnosisId) return;
    setDiagnosisSubmitted(true);
  }

  function submitDecision() {
    if (!decisionId || !decisionOption) return;
    setDecisionSubmitted(true);

    const diagnosisScore = diagnosisCorrect ? 100 : 40;
    const decisionScore = decisionOption.score;
    const reasoningScore = diagnosisCorrect
      ? Math.round((100 + decisionScore) / 2 * 0.9)
      : Math.round(decisionScore * 0.6);
    const resultScore = decisionScore;

    saveChallengeResult({
      challengeId: challenge.id,
      diagnosisScore,
      decisionScore,
      reasoningScore,
      resultScore,
      completedAt: new Date().toISOString(),
    });

    let xp = XP_REWARDS.challengeComplete;
    if (diagnosisCorrect && decisionScore >= 90) xp += XP_REWARDS.perfectDecision;
    addXp(xp, `Challenge gelöst: ${challenge.title}`);

    const isFirst = results.length === 0;
    if (isFirst) unlockAchievement(ACHIEVEMENTS.find((a) => a.id === "challenge-solver")!);
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <Badge tone="primary">{challenge.difficulty}</Badge>
        <h1 className="text-xl font-semibold text-foreground mt-2">{challenge.title}</h1>
        <p className="text-sm text-foreground-muted mt-1">{challenge.scenario}</p>
      </div>

      <Card>
        <CardHeader title="Daten" action={<BarChart3 size={16} className="text-primary" />} />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {challenge.data.map((d) => (
            <div key={d.label} className="rounded-lg border border-border p-3 text-center">
              <p className="text-lg font-semibold text-foreground">{d.value}</p>
              <p className="text-xs text-foreground-muted mt-0.5">{d.label}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader title="Schritt 1: Diagnose" subtitle={challenge.diagnosisQuestion} />
        <div className="space-y-2 mb-4">
          {challenge.diagnosisOptions.map((option) => {
            const isSelected = diagnosisId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                disabled={diagnosisSubmitted}
                onClick={() => setDiagnosisId(option.id)}
                className={cn(
                  "w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors",
                  isSelected && !diagnosisSubmitted && "border-primary bg-primary-soft text-primary",
                  !isSelected && !diagnosisSubmitted && "border-border hover:bg-surface-muted",
                  diagnosisSubmitted && option.isCorrect && "border-success bg-success-soft text-success",
                  diagnosisSubmitted && isSelected && !option.isCorrect && "border-danger bg-danger-soft text-danger",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {!diagnosisSubmitted && !diagnosisId && (
          <HintLadder hint1={challenge.hint1} hint2={challenge.hint2} solution={challenge.diagnosisExplanation} />
        )}

        {!diagnosisSubmitted ? (
          <Button className="mt-4" onClick={submitDiagnosis} disabled={!diagnosisId}>
            Diagnose abgeben
          </Button>
        ) : (
          <FeedbackCard
            className="mt-4"
            tier={diagnosisCorrect ? "success" : "warning"}
            title={diagnosisCorrect ? "Richtig erkannt." : "Nicht ganz."}
            body={challenge.diagnosisExplanation}
          />
        )}
      </Card>

      {diagnosisSubmitted && (
        <Card>
          <CardHeader title="Schritt 2: Entscheidung" subtitle={challenge.decisionQuestion} />
          <div className="space-y-2 mb-4">
            {challenge.decisionOptions.map((option) => {
              const isSelected = decisionId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={decisionSubmitted}
                  onClick={() => setDecisionId(option.id)}
                  className={cn(
                    "w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors",
                    isSelected && !decisionSubmitted && "border-primary bg-primary-soft text-primary",
                    !isSelected && !decisionSubmitted && "border-border hover:bg-surface-muted",
                    decisionSubmitted && isSelected && option.score >= 80 && "border-success bg-success-soft text-success",
                    decisionSubmitted && isSelected && option.score < 80 && option.score >= 50 && "border-warning bg-warning-soft text-warning",
                    decisionSubmitted && isSelected && option.score < 50 && "border-danger bg-danger-soft text-danger",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          {!decisionSubmitted ? (
            <Button onClick={submitDecision} disabled={!decisionId}>
              Entscheidung abgeben
            </Button>
          ) : (
            decisionOption && (
              <FeedbackCard
                tier={decisionOption.score >= 90 ? "perfect" : decisionOption.score >= 70 ? "success" : decisionOption.score >= 50 ? "warning" : "critical"}
                title={decisionOption.label}
                body={decisionOption.feedback}
              />
            )
          )}
        </Card>
      )}

      {decisionSubmitted && decisionOption && (
        <Card>
          <CardHeader title="Bewertung" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <ScoreTile label="Diagnosis" score={diagnosisCorrect ? 100 : 40} />
            <ScoreTile label="Decision" score={decisionOption.score} />
            <ScoreTile
              label="Reasoning"
              score={diagnosisCorrect ? Math.round((100 + decisionOption.score) / 2 * 0.9) : Math.round(decisionOption.score * 0.6)}
            />
            <ScoreTile label="Result" score={decisionOption.score} />
          </div>
        </Card>
      )}
    </div>
  );
}

function ScoreTile({ label, score }: { label: string; score: number }) {
  return (
    <div className="rounded-lg border border-border p-3">
      <p className="text-lg font-semibold text-foreground">{score}</p>
      <p className="text-xs text-foreground-muted">{label}</p>
    </div>
  );
}
