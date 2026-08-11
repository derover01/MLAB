import type { Learning, LearningProgress } from "@/lib/types";

export function isLearningUnlocked(
  learning: Learning,
  allLearnings: Learning[],
  progress: Record<string, LearningProgress>,
): boolean {
  if (learning.order === 1) return true;
  const previous = allLearnings.find((l) => l.order === learning.order - 1);
  if (!previous) return true;
  return Boolean(progress[previous.id]?.completed);
}

export function learningProgressStats(
  allLearnings: Learning[],
  progress: Record<string, LearningProgress>,
) {
  const completed = allLearnings.filter((l) => progress[l.id]?.completed).length;
  const total = allLearnings.length;
  const pct = total ? Math.round((completed / total) * 100) : 0;
  return { completed, total, pct };
}

export function nextIncompleteLearning(
  allLearnings: Learning[],
  progress: Record<string, LearningProgress>,
): Learning | null {
  const sorted = [...allLearnings].sort((a, b) => a.order - b.order);
  return sorted.find((l) => !progress[l.id]?.completed) ?? null;
}
