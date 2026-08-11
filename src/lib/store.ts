"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Achievement,
  ChallengeResult,
  LearningProgress,
  MarketingScoreBreakdown,
  OnboardingAnswers,
  SimulationSession,
  SkillKey,
  SkillScores,
  XpEvent,
} from "@/lib/types";
import { uid } from "@/lib/utils";

const DEFAULT_SKILL_SCORES: SkillScores = {
  strategy: 20,
  targeting: 20,
  branding: 20,
  copywriting: 20,
  content: 20,
  performance: 20,
  analytics: 20,
  cro: 20,
};

function ema(previous: number, incoming: number, weight = 0.3): number {
  return Math.round(previous * (1 - weight) + incoming * weight);
}

interface AppState {
  hasHydrated: boolean;
  onboardingComplete: boolean;
  onboarding: OnboardingAnswers | null;

  xpEvents: XpEvent[];
  xp: number;
  streakDays: number;
  lastActiveDate: string | null;
  dailyQuestionAnsweredDate: string | null;

  learningProgress: Record<string, LearningProgress>;
  simulationSessions: SimulationSession[];
  challengeResults: ChallengeResult[];
  unlockedAchievementIds: string[];
  skillScores: SkillScores;

  lastAchievementUnlocked: Achievement | null;
  lastXpGain: { amount: number; reason: string } | null;

  setHasHydrated: (v: boolean) => void;
  completeOnboarding: (answers: OnboardingAnswers) => void;
  addXp: (amount: number, reason: string) => void;
  touchActivity: () => void;
  answerDailyQuestion: (correct: boolean) => void;

  completeLearning: (
    learningId: string,
    result: { quizScore?: number; taskCorrect?: boolean; miniSimScore?: number },
    skillTags: SkillKey[],
  ) => void;

  saveSimulationSession: (session: SimulationSession) => void;
  applyMarketingScoreToSkills: (breakdown: MarketingScoreBreakdown) => void;

  saveChallengeResult: (result: ChallengeResult) => void;

  unlockAchievement: (achievement: Achievement) => void;
  clearAchievementToast: () => void;
  clearXpToast: () => void;

  resetProgress: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      hasHydrated: false,
      onboardingComplete: false,
      onboarding: null,

      xpEvents: [],
      xp: 0,
      streakDays: 0,
      lastActiveDate: null,
      dailyQuestionAnsweredDate: null,

      learningProgress: {},
      simulationSessions: [],
      challengeResults: [],
      unlockedAchievementIds: [],
      skillScores: DEFAULT_SKILL_SCORES,

      lastAchievementUnlocked: null,
      lastXpGain: null,

      setHasHydrated: (v) => set({ hasHydrated: v }),

      completeOnboarding: (answers) =>
        set({ onboarding: answers, onboardingComplete: true }),

      addXp: (amount, reason) =>
        set((state) => ({
          xp: state.xp + amount,
          xpEvents: [
            ...state.xpEvents,
            { id: uid("xp"), amount, reason, createdAt: new Date().toISOString() },
          ],
          lastXpGain: { amount, reason },
        })),

      touchActivity: () =>
        set((state) => {
          const today = new Date().toISOString().slice(0, 10);
          if (state.lastActiveDate === today) return {};
          const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          const continuesStreak = state.lastActiveDate === yesterday;
          return {
            lastActiveDate: today,
            streakDays: continuesStreak ? state.streakDays + 1 : 1,
          };
        }),

      answerDailyQuestion: (correct) => {
        const today = new Date().toISOString().slice(0, 10);
        if (get().dailyQuestionAnsweredDate === today) return;
        set({ dailyQuestionAnsweredDate: today });
        if (correct) get().addXp(10, "Daily Marketing Question");
      },

      completeLearning: (learningId, result, skillTags) =>
        set((state) => {
          const nextSkills = { ...state.skillScores };
          const performance =
            (result.quizScore ?? 70) * 0.5 +
            (result.taskCorrect ? 100 : 40) * 0.25 +
            (result.miniSimScore ?? 70) * 0.25;
          for (const tag of skillTags) {
            nextSkills[tag] = ema(nextSkills[tag], performance, 0.35);
          }
          return {
            learningProgress: {
              ...state.learningProgress,
              [learningId]: {
                learningId,
                completed: true,
                completedAt: new Date().toISOString(),
                ...result,
              },
            },
            skillScores: nextSkills,
          };
        }),

      saveSimulationSession: (session) =>
        set((state) => {
          const existingIndex = state.simulationSessions.findIndex((s) => s.id === session.id);
          const sessions = [...state.simulationSessions];
          if (existingIndex >= 0) sessions[existingIndex] = session;
          else sessions.push(session);
          return { simulationSessions: sessions };
        }),

      applyMarketingScoreToSkills: (breakdown) =>
        set((state) => {
          const s = { ...state.skillScores };
          s.strategy = ema(s.strategy, (breakdown.strategy + breakdown.positioning + breakdown.offer) / 3);
          s.targeting = ema(s.targeting, breakdown.targeting);
          s.branding = ema(s.branding, breakdown.creative);
          s.copywriting = ema(s.copywriting, breakdown.copywriting);
          s.performance = ema(s.performance, (breakdown.channelSelection + breakdown.budgetAllocation) / 2);
          s.analytics = ema(s.analytics, breakdown.analytics);
          s.cro = ema(s.cro, breakdown.conversionOptimization);
          return { skillScores: s };
        }),

      saveChallengeResult: (result) =>
        set((state) => ({ challengeResults: [...state.challengeResults, result] })),

      unlockAchievement: (achievement) =>
        set((state) => {
          if (state.unlockedAchievementIds.includes(achievement.id)) return {};
          return {
            unlockedAchievementIds: [...state.unlockedAchievementIds, achievement.id],
            lastAchievementUnlocked: achievement,
          };
        }),
      clearAchievementToast: () => set({ lastAchievementUnlocked: null }),
      clearXpToast: () => set({ lastXpGain: null }),

      resetProgress: () =>
        set({
          onboardingComplete: false,
          onboarding: null,
          xpEvents: [],
          xp: 0,
          streakDays: 0,
          lastActiveDate: null,
          dailyQuestionAnsweredDate: null,
          learningProgress: {},
          simulationSessions: [],
          challengeResults: [],
          unlockedAchievementIds: [],
          skillScores: DEFAULT_SKILL_SCORES,
          lastAchievementUnlocked: null,
          lastXpGain: null,
        }),
    }),
    {
      name: "marketing-lab-progress",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
