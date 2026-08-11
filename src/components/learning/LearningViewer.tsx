"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Learning } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Badge } from "@/components/ui/Badge";
import { VisualizationBlock } from "@/components/learning/VisualizationBlock";
import { QuizRunner } from "@/components/quiz/QuizRunner";
import { LearningTaskStep } from "@/components/learning/LearningTaskStep";
import { MiniSimulationStep } from "@/components/learning/MiniSimulationStep";
import { useAppStore } from "@/lib/store";
import { XP_REWARDS } from "@/data/levels";
import { ACHIEVEMENTS } from "@/data/achievements";
import { LEARNINGS } from "@/data/learnings";
import { ChevronLeft, ChevronRight, Lightbulb, ListChecks } from "lucide-react";

type StepKey =
  | "intro"
  | "explanation"
  | "example"
  | "visualization"
  | "keyTerms"
  | "mistakes"
  | "quiz"
  | "task"
  | "miniSimulation"
  | "summary";

export function LearningViewer({ learning }: { learning: Learning }) {
  const content = learning.content!;
  const router = useRouter();
  const completeLearning = useAppStore((s) => s.completeLearning);
  const addXp = useAppStore((s) => s.addXp);
  const unlockAchievement = useAppStore((s) => s.unlockAchievement);
  const learningProgress = useAppStore((s) => s.learningProgress);

  const steps: StepKey[] = useMemo(() => {
    const base: StepKey[] = ["intro", "explanation", "example"];
    if (content.visualization) base.push("visualization");
    base.push("keyTerms", "mistakes", "quiz", "task", "miniSimulation", "summary");
    return base;
  }, [content]);

  const [stepIndex, setStepIndex] = useState(0);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [taskCorrect, setTaskCorrect] = useState<boolean | null>(null);
  const [miniSimScore, setMiniSimScore] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const step = steps[stepIndex];

  const requiresGate: Partial<Record<StepKey, boolean>> = {
    quiz: quizScore === null,
    task: taskCorrect === null,
    miniSimulation: miniSimScore === null,
  };
  const canAdvance = !requiresGate[step];

  function goNext() {
    if (stepIndex + 1 < steps.length) setStepIndex((i) => i + 1);
  }
  function goBack() {
    if (stepIndex > 0) setStepIndex((i) => i - 1);
  }

  function handleFinishLearning() {
    completeLearning(
      learning.id,
      {
        quizScore: quizScore ?? undefined,
        taskCorrect: taskCorrect ?? undefined,
        miniSimScore: miniSimScore ?? undefined,
      },
      learning.skillTags,
    );

    const isFirstLearning = Object.keys(learningProgress).length === 0;
    let xp = XP_REWARDS.learningComplete;
    if ((quizScore ?? 0) === 100) xp += XP_REWARDS.quizPerfect;
    addXp(xp, `Learning abgeschlossen: ${learning.title}`);

    if (isFirstLearning) {
      unlockAchievement(ACHIEVEMENTS.find((a) => a.id === "first-learning")!);
    }
    setCompleted(true);
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <Badge tone="primary">
            Learning {learning.order} / {LEARNINGS.length}
          </Badge>
          <span className="text-xs text-foreground-muted">
            Schritt {stepIndex + 1} / {steps.length}
          </span>
        </div>
        <ProgressBar value={stepIndex + 1} max={steps.length} size="sm" />
      </div>

      <div className="card p-6 md:p-8 min-h-[380px]">
        {step === "intro" && (
          <StepShell title="Einführung">
            <p className="text-lg text-foreground leading-relaxed">{content.intro}</p>
          </StepShell>
        )}

        {step === "explanation" && (
          <StepShell title="Erklärung">
            <div className="space-y-3">
              {content.explanation.map((paragraph, i) => (
                <p key={i} className="text-sm leading-relaxed text-foreground-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </StepShell>
        )}

        {step === "example" && (
          <StepShell title="Praxisbeispiel">
            <p className="text-sm leading-relaxed text-foreground-muted">{content.example}</p>
          </StepShell>
        )}

        {step === "visualization" && content.visualization && (
          <StepShell title="Visualisierung">
            <VisualizationBlock visualization={content.visualization} />
          </StepShell>
        )}

        {step === "keyTerms" && (
          <StepShell title="Wichtige Begriffe" icon={ListChecks}>
            <div className="grid gap-3 sm:grid-cols-2">
              {content.keyTerms.map((kt) => (
                <div key={kt.term} className="rounded-lg border border-border p-3">
                  <p className="text-sm font-semibold text-foreground">{kt.term}</p>
                  <p className="text-xs text-foreground-muted mt-1">{kt.definition}</p>
                </div>
              ))}
            </div>
          </StepShell>
        )}

        {step === "mistakes" && (
          <StepShell title="Typische Fehler" icon={Lightbulb}>
            <ul className="space-y-2">
              {content.mistakes.map((mistake, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground-muted">
                  <span className="text-danger font-semibold">✕</span> {mistake}
                </li>
              ))}
            </ul>
          </StepShell>
        )}

        {step === "quiz" && (
          <StepShell title="Mini Quiz">
            <QuizRunner questions={content.quiz} onComplete={setQuizScore} />
          </StepShell>
        )}

        {step === "task" && (
          <StepShell title="Praktische Aufgabe">
            <LearningTaskStep task={content.task} onComplete={setTaskCorrect} />
          </StepShell>
        )}

        {step === "miniSimulation" && (
          <StepShell title="Mini Simulation">
            <MiniSimulationStep simulation={content.miniSimulation} onComplete={setMiniSimScore} />
          </StepShell>
        )}

        {step === "summary" && (
          <StepShell title="Zusammenfassung">
            <ul className="space-y-2 mb-6">
              {content.summary.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground-muted">
                  <span className="text-success font-semibold">✓</span> {point}
                </li>
              ))}
            </ul>
            {!completed ? (
              <Button onClick={handleFinishLearning} size="lg">
                Learning abschließen
              </Button>
            ) : (
              <div className="space-y-3">
                <p className="text-sm font-medium text-success">
                  Learning abgeschlossen! XP wurde gutgeschrieben.
                </p>
                <Button onClick={() => router.push("/learnings")} size="lg">
                  Zurück zur Learning-Übersicht
                </Button>
              </div>
            )}
          </StepShell>
        )}
      </div>

      <div className="flex items-center justify-between mt-4">
        <Button variant="ghost" onClick={goBack} disabled={stepIndex === 0}>
          <ChevronLeft size={16} /> Zurück
        </Button>
        {step !== "summary" && (
          <Button onClick={goNext} disabled={!canAdvance}>
            Weiter <ChevronRight size={16} />
          </Button>
        )}
      </div>
    </div>
  );
}

function StepShell({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon?: typeof Lightbulb;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-5">
        {Icon && <Icon size={16} className="text-primary" />}
        <h2 className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}
