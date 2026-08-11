"use client";

import { useMemo, useState } from "react";
import type { QuizQuestion } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { FeedbackCard } from "@/components/feedback/FeedbackCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

function arraysEqualAsSets(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const setB = new Set(b);
  return a.every((x) => setB.has(x));
}

export function QuizRunner({
  questions,
  onComplete,
}: {
  questions: QuizQuestion[];
  onComplete: (scorePct: number) => void;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[index];
  const isCorrect = useMemo(
    () => submitted && arraysEqualAsSets(selected, question.correctOptionIds),
    [submitted, selected, question],
  );

  function toggleOption(optionId: string) {
    if (submitted) return;
    if (question.type === "multi") {
      setSelected((prev) =>
        prev.includes(optionId) ? prev.filter((id) => id !== optionId) : [...prev, optionId],
      );
    } else {
      setSelected([optionId]);
    }
  }

  function handleSubmit() {
    if (!selected.length) return;
    const correct = arraysEqualAsSets(selected, question.correctOptionIds);
    if (correct) setCorrectCount((c) => c + 1);
    setSubmitted(true);
  }

  function handleNext() {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelected([]);
      setSubmitted(false);
    } else {
      const scorePct = Math.round((correctCount / questions.length) * 100);
      setFinished(true);
      onComplete(scorePct);
    }
  }

  if (finished) {
    const scorePct = Math.round((correctCount / questions.length) * 100);
    return (
      <div className="rounded-xl border border-border p-6 text-center space-y-2">
        <CheckCircle2 className="mx-auto text-success" size={28} />
        <p className="text-lg font-semibold text-foreground">
          {correctCount} / {questions.length} richtig ({scorePct} %)
        </p>
        <p className="text-sm text-foreground-muted">Quiz abgeschlossen.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-foreground-muted">
        <span>
          Frage {index + 1} / {questions.length}
        </span>
        <span>{correctCount} richtig bisher</span>
      </div>
      <ProgressBar value={index} max={questions.length} size="sm" />

      <p className="text-base font-medium text-foreground">{question.prompt}</p>

      <div className="space-y-2">
        {question.options.map((option) => {
          const isSelected = selected.includes(option.id);
          const showCorrect = submitted && question.correctOptionIds.includes(option.id);
          const showWrong = submitted && isSelected && !question.correctOptionIds.includes(option.id);
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => toggleOption(option.id)}
              disabled={submitted}
              className={cn(
                "w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors",
                isSelected && !submitted && "border-primary bg-primary-soft text-primary",
                !isSelected && !submitted && "border-border hover:bg-surface-muted",
                showCorrect && "border-success bg-success-soft text-success",
                showWrong && "border-danger bg-danger-soft text-danger",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {submitted && (
        <FeedbackCard
          tier={isCorrect ? "success" : "warning"}
          title={isCorrect ? "Richtig." : "Nicht ganz."}
          body={isCorrect ? question.explanationCorrect : question.explanationIncorrect}
        />
      )}

      <div className="flex justify-end gap-2">
        {!submitted ? (
          <Button onClick={handleSubmit} disabled={!selected.length}>
            Antwort prüfen
          </Button>
        ) : (
          <Button onClick={handleNext}>
            {index + 1 < questions.length ? "Nächste Frage" : "Quiz abschließen"}
          </Button>
        )}
      </div>
    </div>
  );
}
