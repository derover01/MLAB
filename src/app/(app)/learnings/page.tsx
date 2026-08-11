"use client";

import { useState } from "react";
import Link from "next/link";
import { LEARNINGS, SKILL_TREE_GROUPS } from "@/data/learnings";
import { useAppStore } from "@/lib/store";
import { isLearningUnlocked, learningProgressStats } from "@/lib/progression";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SkillTreeView } from "@/components/learning/SkillTreeView";
import { Lock, CheckCircle2, Clock, ArrowRight, List, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";

type ViewMode = "list" | "tree";

export default function LearningsPage() {
  const progress = useAppStore((s) => s.learningProgress);
  const hasHydrated = useAppStore((s) => s.hasHydrated);
  const stats = learningProgressStats(LEARNINGS, progress);
  const [view, setView] = useState<ViewMode>("list");

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Learnings</h1>
          <p className="text-sm text-foreground-muted mt-1">
            {LEARNINGS.length} Learnings von Marketing-Grundlagen bis zu fortgeschrittenen Themen.
          </p>
        </div>
        <div className="flex items-center rounded-lg border border-border bg-surface-muted p-1">
          <button
            type="button"
            onClick={() => setView("list")}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              view === "list" ? "bg-surface shadow-sm text-foreground" : "text-foreground-muted",
            )}
          >
            <List size={13} /> Liste
          </button>
          <button
            type="button"
            onClick={() => setView("tree")}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              view === "tree" ? "bg-surface shadow-sm text-foreground" : "text-foreground-muted",
            )}
          >
            <GitBranch size={13} /> Skill Tree
          </button>
        </div>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Gesamtfortschritt</span>
          <span className="text-sm font-semibold text-primary">
            {hasHydrated ? `${stats.completed} / ${stats.total} (${stats.pct} %)` : "…"}
          </span>
        </div>
        <ProgressBar value={stats.completed} max={stats.total} />
      </Card>

      {view === "tree" ? (
        <SkillTreeView groups={SKILL_TREE_GROUPS} allLearnings={LEARNINGS} progress={progress} />
      ) : (
        SKILL_TREE_GROUPS.map((group) => {
        const groupLearnings = LEARNINGS.filter((l) => l.moduleGroup === group).sort(
          (a, b) => a.order - b.order,
        );
        return (
          <div key={group}>
            <h2 className="text-sm font-semibold text-foreground-muted uppercase tracking-wide mb-3">
              {group}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {groupLearnings.map((learning) => {
                const unlocked = hasHydrated && isLearningUnlocked(learning, LEARNINGS, progress);
                const done = Boolean(progress[learning.id]?.completed);
                const hasContent = Boolean(learning.content);
                const clickable = unlocked && hasContent;

                const card = (
                  <Card
                    className={cn(
                      "h-full transition-shadow",
                      clickable && "hover:shadow-md cursor-pointer",
                      !unlocked && "opacity-60",
                    )}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xs font-semibold text-foreground-muted">
                        #{learning.order}
                      </span>
                      {done ? (
                        <CheckCircle2 size={16} className="text-success" />
                      ) : !unlocked ? (
                        <Lock size={14} className="text-foreground-muted" />
                      ) : null}
                    </div>
                    <h3 className="text-sm font-semibold text-foreground">{learning.title}</h3>
                    <p className="text-xs text-foreground-muted mt-1">{learning.subtitle}</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="flex items-center gap-1 text-[11px] text-foreground-muted">
                        <Clock size={12} /> {learning.estimatedMinutes} Min
                      </span>
                      {!hasContent && unlocked ? (
                        <Badge tone="neutral">Bald verfügbar</Badge>
                      ) : clickable ? (
                        <span className="flex items-center gap-1 text-xs font-medium text-primary">
                          {done ? "Wiederholen" : "Starten"} <ArrowRight size={12} />
                        </span>
                      ) : null}
                    </div>
                  </Card>
                );

                return clickable ? (
                  <Link key={learning.id} href={`/learnings/${learning.id}`}>
                    {card}
                  </Link>
                ) : (
                  <div key={learning.id}>{card}</div>
                );
              })}
            </div>
          </div>
        );
        })
      )}
    </div>
  );
}
