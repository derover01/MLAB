"use client";

import { useState } from "react";
import type { MiniSimulation } from "@/lib/types";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { FeedbackCard } from "@/components/feedback/FeedbackCard";
import { clamp } from "@/lib/utils";

export function MiniSimulationStep({
  simulation,
  onComplete,
}: {
  simulation: MiniSimulation;
  onComplete: (score: number) => void;
}) {
  const [chosenId, setChosenId] = useState<string | null>(null);

  const chosen = simulation.options.find((o) => o.id === chosenId);
  const resultScore = chosen ? clamp(simulation.baseScore + chosen.scoreDelta, 0, 100) : simulation.baseScore;

  function choose(id: string) {
    if (chosenId) return;
    setChosenId(id);
    const option = simulation.options.find((o) => o.id === id)!;
    onComplete(clamp(simulation.baseScore + option.scoreDelta, 0, 100));
  }

  return (
    <div className="space-y-4">
      <p className="text-base font-medium text-foreground">{simulation.scenario}</p>
      <div className="space-y-2">
        {simulation.options.map((option) => (
          <button
            key={option.id}
            type="button"
            disabled={!!chosenId}
            onClick={() => choose(option.id)}
            className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors ${
              chosenId === option.id
                ? option.scoreDelta >= 15
                  ? "border-success bg-success-soft text-success"
                  : option.scoreDelta <= -10
                    ? "border-danger bg-danger-soft text-danger"
                    : "border-warning bg-warning-soft text-warning"
                : "border-border hover:bg-surface-muted"
            }`}
          >
            <div className="font-medium">{option.label}</div>
            {option.description && (
              <div className="text-xs text-foreground-muted mt-0.5">{option.description}</div>
            )}
          </button>
        ))}
      </div>

      {chosen && (
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs text-foreground-muted mb-1">
              <span>{simulation.outcomeLabel}</span>
              <span className="font-semibold text-foreground">{resultScore} / 100</span>
            </div>
            <ProgressBar
              value={resultScore}
              colorClassName={
                resultScore >= 70 ? "bg-success" : resultScore >= 45 ? "bg-warning" : "bg-danger"
              }
            />
          </div>
          <FeedbackCard
            tier={chosen.scoreDelta >= 20 ? "perfect" : chosen.scoreDelta >= 10 ? "success" : chosen.scoreDelta <= -10 ? "warning" : "info"}
            title={chosen.label}
            body={chosen.feedback}
          />
        </div>
      )}

      {chosenId && <MiniSimContinueHint />}
    </div>
  );
}

function MiniSimContinueHint() {
  return <p className="text-xs text-foreground-muted">Weiter geht es unten mit &quot;Weiter&quot;.</p>;
}
