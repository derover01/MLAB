"use client";

import { useState } from "react";
import type { LearningTask } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { FeedbackCard } from "@/components/feedback/FeedbackCard";
import { cn } from "@/lib/utils";

export function LearningTaskStep({
  task,
  onComplete,
}: {
  task: LearningTask;
  onComplete: (allCorrect: boolean) => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  function toggle(id: string) {
    if (submitted) return;
    if (task.multiSelect) {
      setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    } else {
      setSelected([id]);
    }
  }

  function submit() {
    if (!selected.length) return;
    setSubmitted(true);
    const correctIds = task.options.filter((o) => o.isCorrect).map((o) => o.id);
    const allCorrect =
      selected.length === correctIds.length && selected.every((id) => correctIds.includes(id));
    onComplete(allCorrect);
  }

  return (
    <div className="space-y-4">
      <p className="text-base font-medium text-foreground">{task.prompt}</p>
      <div className="space-y-2">
        {task.options.map((option) => {
          const isSelected = selected.includes(option.id);
          return (
            <button
              key={option.id}
              type="button"
              disabled={submitted}
              onClick={() => toggle(option.id)}
              className={cn(
                "w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors",
                isSelected && !submitted && "border-primary bg-primary-soft text-primary",
                !isSelected && !submitted && "border-border hover:bg-surface-muted",
                submitted && option.isCorrect && "border-success bg-success-soft text-success",
                submitted && isSelected && !option.isCorrect && "border-danger bg-danger-soft text-danger",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      {submitted && (
        <div className="space-y-2">
          {task.options
            .filter((o) => selected.includes(o.id) || o.isCorrect)
            .map((o) => (
              <FeedbackCard
                key={o.id}
                tier={o.isCorrect ? "success" : "warning"}
                title={o.label}
                body={o.feedback}
              />
            ))}
        </div>
      )}
      {!submitted && (
        <Button onClick={submit} disabled={!selected.length}>
          Aufgabe abgeben
        </Button>
      )}
    </div>
  );
}
