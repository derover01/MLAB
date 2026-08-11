"use client";

import Link from "next/link";
import { Check, Lock, ChevronRight } from "lucide-react";
import type { Learning, LearningProgress } from "@/lib/types";
import { isLearningUnlocked } from "@/lib/progression";
import { cn } from "@/lib/utils";

interface GroupStat {
  group: string;
  learnings: Learning[];
  completed: number;
  total: number;
  unlocked: boolean;
  done: boolean;
}

export function SkillTreeView({
  groups,
  allLearnings,
  progress,
}: {
  groups: string[];
  allLearnings: Learning[];
  progress: Record<string, LearningProgress>;
}) {
  const stats: GroupStat[] = groups.map((group) => {
    const learnings = allLearnings
      .filter((l) => l.moduleGroup === group)
      .sort((a, b) => a.order - b.order);
    const completed = learnings.filter((l) => progress[l.id]?.completed).length;
    const unlocked = learnings.length
      ? isLearningUnlocked(learnings[0], allLearnings, progress)
      : false;
    return {
      group,
      learnings,
      completed,
      total: learnings.length,
      unlocked,
      done: completed === learnings.length && learnings.length > 0,
    };
  });

  return (
    <div className="relative max-w-2xl mx-auto py-2">
      <div
        className="absolute left-[19px] top-3 bottom-3 w-px bg-border"
        aria-hidden="true"
      />
      <div className="space-y-3">
        {stats.map((stat, i) => (
          <SkillNode key={stat.group} stat={stat} index={i} progress={progress} />
        ))}
      </div>
    </div>
  );
}

function SkillNode({
  stat,
  index,
  progress,
}: {
  stat: GroupStat;
  index: number;
  progress: Record<string, LearningProgress>;
}) {
  const firstOpenLearning = stat.learnings.find((l) => !progress[l.id]?.completed);
  const target = firstOpenLearning ?? stat.learnings[0];
  const clickable = stat.unlocked && target?.content;

  const nodeContent = (
    <div
      className={cn(
        "relative flex gap-4 rounded-xl border p-4 transition-colors",
        stat.done && "border-success/30 bg-success-soft/40",
        !stat.done && stat.unlocked && "border-primary/30 bg-primary-soft/40",
        !stat.unlocked && "border-border bg-surface-muted/40 opacity-60",
        clickable && "hover:shadow-md cursor-pointer",
      )}
    >
      <div
        className={cn(
          "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 font-semibold text-sm",
          stat.done && "bg-success border-success text-white",
          !stat.done && stat.unlocked && "bg-primary border-primary text-primary-foreground",
          !stat.unlocked && "bg-surface border-border text-foreground-muted",
        )}
      >
        {stat.done ? <Check size={16} /> : !stat.unlocked ? <Lock size={14} /> : index + 1}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-foreground">{stat.group}</h3>
          {stat.total > 0 && (
            <span className="text-xs text-foreground-muted shrink-0">
              {stat.completed}/{stat.total}
            </span>
          )}
        </div>
        <p className="text-xs text-foreground-muted mt-1">
          {stat.learnings.map((l) => l.title).join(" · ")}
        </p>
      </div>
      {clickable && (
        <ChevronRight size={16} className="self-center text-foreground-muted shrink-0" />
      )}
    </div>
  );

  if (!clickable) return nodeContent;
  return <Link href={`/learnings/${target.id}`}>{nodeContent}</Link>;
}
