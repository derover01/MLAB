"use client";

import { useState } from "react";
import { Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function HintLadder({
  hint1,
  hint2,
  solution,
}: {
  hint1: string;
  hint2: string;
  solution: string;
}) {
  const [stage, setStage] = useState(0);

  return (
    <div className="rounded-xl border border-border bg-surface-muted p-4 space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Lightbulb size={16} className="text-warning" />
        Brauchst du einen Hinweis?
      </div>
      {stage >= 1 && (
        <p className="text-sm text-foreground-muted">
          <span className="font-medium text-foreground">Hinweis 1:</span> {hint1}
        </p>
      )}
      {stage >= 2 && (
        <p className="text-sm text-foreground-muted">
          <span className="font-medium text-foreground">Hinweis 2:</span> {hint2}
        </p>
      )}
      {stage >= 3 && (
        <p className="text-sm text-foreground-muted">
          <span className="font-medium text-foreground">Lösung erklärt:</span> {solution}
        </p>
      )}
      {stage < 3 && (
        <Button size="sm" variant="secondary" onClick={() => setStage((s) => s + 1)}>
          {stage === 0 && "Hinweis anzeigen"}
          {stage === 1 && "Weiterer Hinweis"}
          {stage === 2 && "Lösung erklären"}
        </Button>
      )}
    </div>
  );
}
