"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import type { OnboardingAnswers } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";
import { FlaskConical } from "lucide-react";

const EXPERIENCE_OPTIONS: { id: OnboardingAnswers["experience"]; label: string }[] = [
  { id: "none", label: "Keine" },
  { id: "basics", label: "Grundkenntnisse" },
  { id: "advanced", label: "Fortgeschritten" },
  { id: "professional", label: "Professional" },
];

const GOAL_OPTIONS = ["Social Media", "Ads", "Branding", "Analytics", "Marketing Strategy", "Alles"];

const MOTIVATION_OPTIONS = ["Eigenes Unternehmen", "Karriere", "Schule/Studium", "Agentur", "Interesse"];

export default function OnboardingPage() {
  const router = useRouter();
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);

  const [step, setStep] = useState(0);
  const [experience, setExperience] = useState<OnboardingAnswers["experience"] | null>(null);
  const [goals, setGoals] = useState<string[]>([]);
  const [motivation, setMotivation] = useState<string | null>(null);

  const steps = ["Erfahrung", "Ziele", "Motivation"];
  const canAdvance = [experience !== null, goals.length > 0, motivation !== null][step];

  function toggleGoal(goal: string) {
    setGoals((prev) => (prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]));
  }

  function finish() {
    completeOnboarding({ experience: experience!, goals, motivation: motivation! });
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-lg">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <FlaskConical size={18} />
          </div>
          <span className="font-semibold text-lg">Marketing Lab</span>
        </div>

        <div className="card p-6 md:p-8">
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs text-foreground-muted mb-2">
              <span>{steps[step]}</span>
              <span>{step + 1} / {steps.length}</span>
            </div>
            <ProgressBar value={step + 1} max={steps.length} size="sm" />
          </div>

          {step === 0 && (
            <div>
              <h1 className="text-lg font-semibold text-foreground mb-4">
                Wie viel Marketing-Erfahrung hast du?
              </h1>
              <div className="space-y-2">
                {EXPERIENCE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setExperience(opt.id)}
                    className={cn(
                      "w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors",
                      experience === opt.id ? "border-primary bg-primary-soft text-primary" : "border-border hover:bg-surface-muted",
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h1 className="text-lg font-semibold text-foreground mb-1">Was möchtest du lernen?</h1>
              <p className="text-xs text-foreground-muted mb-4">Mehrfachauswahl möglich.</p>
              <div className="grid grid-cols-2 gap-2">
                {GOAL_OPTIONS.map((goal) => (
                  <button
                    key={goal}
                    onClick={() => toggleGoal(goal)}
                    className={cn(
                      "text-left rounded-lg border px-4 py-3 text-sm transition-colors",
                      goals.includes(goal) ? "border-primary bg-primary-soft text-primary" : "border-border hover:bg-surface-muted",
                    )}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h1 className="text-lg font-semibold text-foreground mb-4">Warum lernst du Marketing?</h1>
              <div className="space-y-2">
                {MOTIVATION_OPTIONS.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMotivation(m)}
                    className={cn(
                      "w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors",
                      motivation === m ? "border-primary bg-primary-soft text-primary" : "border-border hover:bg-surface-muted",
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between mt-6">
            <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              Zurück
            </Button>
            {step < steps.length - 1 ? (
              <Button onClick={() => setStep((s) => s + 1)} disabled={!canAdvance}>
                Weiter
              </Button>
            ) : (
              <Button onClick={finish} disabled={!canAdvance}>
                Los geht&apos;s
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
