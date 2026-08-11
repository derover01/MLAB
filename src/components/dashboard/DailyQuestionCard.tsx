"use client";

import { useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { FeedbackCard } from "@/components/feedback/FeedbackCard";
import { getDailyQuestion } from "@/data/dailyQuestions";
import { useAppStore } from "@/lib/store";
import { HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function DailyQuestionCard() {
  const hasHydrated = useAppStore((s) => s.hasHydrated);
  const answeredDate = useAppStore((s) => s.dailyQuestionAnsweredDate);
  const answerDailyQuestion = useAppStore((s) => s.answerDailyQuestion);

  const today = new Date().toISOString().slice(0, 10);
  const question = getDailyQuestion(today);
  const [selected, setSelected] = useState<string | null>(null);

  const alreadyAnswered = hasHydrated && answeredDate === today;
  const isCorrect = selected === question.correctId;

  function choose(id: string) {
    if (selected || alreadyAnswered) return;
    setSelected(id);
    answerDailyQuestion(id === question.correctId);
  }

  return (
    <Card>
      <CardHeader
        title="Daily Marketing Question"
        subtitle="Jeden Tag eine neue Frage — +10 XP für richtige Antworten."
        action={<HelpCircle size={16} className="text-primary" />}
      />
      {alreadyAnswered && !selected ? (
        <FeedbackCard tier="info" title="Heute schon beantwortet" body="Komm morgen für die nächste Frage wieder." />
      ) : (
        <div className="space-y-3">
          <p className="text-sm font-medium text-foreground">{question.prompt}</p>
          <div className="space-y-2">
            {question.options.map((option) => (
              <button
                key={option.id}
                type="button"
                disabled={!!selected}
                onClick={() => choose(option.id)}
                className={cn(
                  "w-full text-left rounded-lg border px-3 py-2 text-sm transition-colors",
                  selected === option.id && option.id === question.correctId && "border-success bg-success-soft text-success",
                  selected === option.id && option.id !== question.correctId && "border-danger bg-danger-soft text-danger",
                  selected && selected !== option.id && option.id === question.correctId && "border-success bg-success-soft text-success",
                  !selected && "border-border hover:bg-surface-muted",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
          {selected && (
            <FeedbackCard
              tier={isCorrect ? "success" : "warning"}
              title={isCorrect ? "Richtig! +10 XP" : "Nicht ganz."}
              body={question.explanation}
            />
          )}
        </div>
      )}
    </Card>
  );
}
