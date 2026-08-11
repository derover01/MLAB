"use client";

import { useAppStore } from "@/lib/store";
import { ACHIEVEMENTS } from "@/data/achievements";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import * as Icons from "lucide-react";
import { Lock } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export default function AchievementsPage() {
  const unlocked = useAppStore((s) => s.unlockedAchievementIds);
  const hasHydrated = useAppStore((s) => s.hasHydrated);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Achievements</h1>
        <p className="text-sm text-foreground-muted mt-1">
          {hasHydrated ? unlocked.length : 0} / {ACHIEVEMENTS.length} freigeschaltet
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((achievement) => {
          const isUnlocked = hasHydrated && unlocked.includes(achievement.id);
          const Icon = (Icons[achievement.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Award;
          return (
            <Card
              key={achievement.id}
              className={cn("flex items-start gap-3", !isUnlocked && "opacity-50")}
            >
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                  isUnlocked ? "bg-perfect-soft text-perfect" : "bg-surface-muted text-foreground-muted",
                )}
              >
                {isUnlocked ? <Icon size={18} /> : <Lock size={16} />}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{achievement.title}</p>
                <p className="text-xs text-foreground-muted mt-0.5">{achievement.description}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
