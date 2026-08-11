"use client";

import Link from "next/link";
import { CHALLENGES } from "@/data/challenges";
import { useAppStore } from "@/lib/store";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2 } from "lucide-react";

const DIFFICULTY_TONE = {
  beginner: "success",
  intermediate: "info",
  advanced: "warning",
  expert: "danger",
} as const;

export default function ChallengesPage() {
  const results = useAppStore((s) => s.challengeResults);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Challenges</h1>
        <p className="text-sm text-foreground-muted mt-1">
          Problemorientierte Mini-Cases: Diagnostiziere reale Marketingprobleme und triff die richtige Entscheidung.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CHALLENGES.map((challenge) => {
          const solved = results.some((r) => r.challengeId === challenge.id);
          return (
            <Link key={challenge.id} href={`/challenges/${challenge.id}`}>
              <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <Badge tone={DIFFICULTY_TONE[challenge.difficulty]}>{challenge.difficulty}</Badge>
                  {solved && <CheckCircle2 size={16} className="text-success" />}
                </div>
                <h3 className="text-sm font-semibold text-foreground">{challenge.title}</h3>
                <p className="text-xs text-foreground-muted mt-1">{challenge.scenario}</p>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
