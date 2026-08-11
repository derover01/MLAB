import type { Achievement } from "@/lib/types";

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first-campaign", title: "First Campaign", description: "Deine erste Simulation abgeschlossen.", icon: "Rocket" },
  { id: "thousand-visitors", title: "1000 Visitors", description: "Über 1.000 Klicks in einer Simulation erzeugt.", icon: "Users" },
  { id: "first-profitable", title: "First Profitable Campaign", description: "Eine Simulation mit positivem Profit abgeschlossen.", icon: "TrendingUp" },
  { id: "roas-master", title: "ROAS Master", description: "Einen ROAS von über 4.0 erreicht.", icon: "Gauge" },
  { id: "conversion-optimizer", title: "Conversion Optimizer", description: "Conversion Rate deutlich über Benchmark erzielt.", icon: "MousePointerClick" },
  { id: "copywriter", title: "Copywriter", description: "Learning 12 (Copywriting) mit starkem Score abgeschlossen.", icon: "PenLine" },
  { id: "brand-builder", title: "Brand Builder", description: "Learning 10 (Branding) abgeschlossen.", icon: "Palette" },
  { id: "growth-hacker", title: "Growth Hacker", description: "Drei Simulationen in Folge verbessert.", icon: "Zap" },
  { id: "perfect-funnel", title: "Perfect Funnel", description: "Einen Marketing Score von 90+ erreicht.", icon: "Filter" },
  { id: "marketing-strategist", title: "Marketing Strategist", description: "Learning 27 abgeschlossen.", icon: "Compass" },
  { id: "quiz-streak", title: "Quiz Streak", description: "5 Quizfragen in Folge richtig beantwortet.", icon: "Flame" },
  { id: "first-learning", title: "Erste Schritte", description: "Dein erstes Learning abgeschlossen.", icon: "GraduationCap" },
  { id: "challenge-solver", title: "Problem Solver", description: "Deine erste Challenge erfolgreich gelöst.", icon: "Puzzle" },
  { id: "streak-7", title: "7-Tage-Streak", description: "7 Tage in Folge aktiv gelernt.", icon: "CalendarCheck" },
  { id: "perfect-decision", title: "Perfect Decision", description: "Eine nahezu optimale Entscheidung getroffen.", icon: "Star" },
];

export function getAchievement(id: string): Achievement | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id);
}
