import type { LevelDefinition } from "@/lib/types";

export const LEVELS: LevelDefinition[] = [
  { level: 1, title: "Marketing Rookie", minXp: 0 },
  { level: 2, title: "Marketing Beginner", minXp: 150 },
  { level: 3, title: "Junior Marketer", minXp: 400 },
  { level: 4, title: "Marketer", minXp: 800 },
  { level: 5, title: "Digital Marketer", minXp: 1400 },
  { level: 6, title: "Performance Marketer", minXp: 2200 },
  { level: 7, title: "Growth Marketer", minXp: 3200 },
  { level: 8, title: "Marketing Strategist", minXp: 4500 },
  { level: 9, title: "Marketing Director", minXp: 6200 },
  { level: 10, title: "CMO", minXp: 8500 },
];

export function getLevelForXp(xp: number): LevelDefinition {
  let current = LEVELS[0];
  for (const level of LEVELS) {
    if (xp >= level.minXp) current = level;
  }
  return current;
}

export function getNextLevel(xp: number): LevelDefinition | null {
  const current = getLevelForXp(xp);
  return LEVELS.find((l) => l.level === current.level + 1) ?? null;
}

export function getLevelProgress(xp: number): {
  current: LevelDefinition;
  next: LevelDefinition | null;
  progressPct: number;
  xpIntoLevel: number;
  xpToNext: number;
} {
  const current = getLevelForXp(xp);
  const next = getNextLevel(xp);
  if (!next) {
    return { current, next: null, progressPct: 100, xpIntoLevel: 0, xpToNext: 0 };
  }
  const span = next.minXp - current.minXp;
  const xpIntoLevel = xp - current.minXp;
  const progressPct = Math.min(100, (xpIntoLevel / span) * 100);
  return { current, next, progressPct, xpIntoLevel, xpToNext: next.minXp - xp };
}

export const XP_REWARDS = {
  quizCorrect: 10,
  quizPerfect: 20,
  learningComplete: 50,
  taskCorrect: 15,
  miniSimGood: 20,
  challengeComplete: 60,
  simulationPhase: 25,
  simulationComplete: 100,
  dailyQuestion: 10,
  streakBonus: 15,
  perfectDecision: 30,
};
