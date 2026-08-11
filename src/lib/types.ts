// Core data model for Marketing Lab.
// In Phase 1 (demo mode) this is persisted to localStorage instead of Postgres,
// but the shape mirrors the eventual `users / learnings / simulations / ...` schema
// so migrating to Supabase later is a storage-layer swap, not a rewrite.

export type SkillKey =
  | "strategy"
  | "targeting"
  | "branding"
  | "copywriting"
  | "content"
  | "performance"
  | "analytics"
  | "cro";

export const SKILL_LABELS: Record<SkillKey, string> = {
  strategy: "Strategy",
  targeting: "Targeting",
  branding: "Branding",
  copywriting: "Copywriting",
  content: "Content",
  performance: "Performance Marketing",
  analytics: "Analytics",
  cro: "CRO",
};

export type SkillScores = Record<SkillKey, number>;

// ---------- Levels & XP ----------

export interface LevelDefinition {
  level: number;
  title: string;
  minXp: number;
}

export interface XpEvent {
  id: string;
  amount: number;
  reason: string;
  createdAt: string;
}

// ---------- Learnings ----------

export type LearningSectionType =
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

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  type: "single" | "multi" | "boolean";
  options: QuizOption[];
  correctOptionIds: string[];
  explanationCorrect: string;
  explanationIncorrect: string;
}

export interface LearningTaskOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface LearningTask {
  prompt: string;
  options: LearningTaskOption[];
  multiSelect?: boolean;
}

export interface MiniSimulationOption {
  id: string;
  label: string;
  description?: string;
  scoreDelta: number; // effect on a 0-100 outcome meter
  feedback: string;
}

export interface MiniSimulation {
  scenario: string;
  baseScore: number;
  options: MiniSimulationOption[];
  outcomeLabel: string;
}

export interface LearningContent {
  intro: string;
  explanation: string[];
  example: string;
  visualization?: {
    kind: "comparison" | "funnel" | "bar" | "formula";
    data: Record<string, unknown>;
  };
  keyTerms: KeyTerm[];
  mistakes: string[];
  quiz: QuizQuestion[];
  task: LearningTask;
  miniSimulation: MiniSimulation;
  summary: string[];
}

export interface Learning {
  id: string; // e.g. "learning-01"
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  skillTags: SkillKey[];
  moduleGroup: string; // skill tree group
  content?: LearningContent; // undefined for stubbed/locked-content learnings in Phase 1
}

export interface LearningProgress {
  learningId: string;
  completed: boolean;
  completedAt?: string;
  quizScore?: number; // 0-100
  taskCorrect?: boolean;
  miniSimScore?: number;
}

// ---------- Glossary ----------

export interface GlossaryTerm {
  id: string;
  term: string;
  category: string;
  definition: string;
  example?: string;
  formula?: string;
  whyItMatters: string;
}

// ---------- Achievements ----------

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
}

// ---------- Simulation ----------

export type ChannelId =
  | "google"
  | "meta"
  | "tiktok"
  | "influencer"
  | "seo"
  | "localPartnerships"
  | "content"
  | "instagram"
  | "marketplace"
  | "email"
  | "linkedin";

export interface ChannelParameters {
  id: ChannelId;
  label: string;
  avgCpm: number;
  avgCpc: number;
  expectedCtr: number; // %
  intentLevel: number; // 0-100, how close to purchase intent
  fitByAudience: Record<string, number>; // audience id -> fit score 0-100
}

export interface AudienceOption {
  id: string;
  label: string;
  description: string;
  fitScore: number; // 0-100 fit for this business case in general
  priceSensitivity: number; // 0-100
}

export interface OfferOption {
  id: string;
  label: string;
  description: string;
  score: number; // 0-100 offer strength
}

export interface PositioningOption {
  id: string;
  label: string;
  description: string;
  score: number;
}

export interface CopyOption {
  id: string;
  label: string;
  description: string;
  score: number;
}

export interface LandingPageOption {
  id: string;
  label: string;
  description: string;
  score: number;
}

export interface SimulationCase {
  id: string;
  title: string;
  industry: string;
  location: string;
  currency: string;
  budget: number;
  durationDays: number;
  goal: string;
  situation: string;
  marketSize: number; // potential reach pool
  price: number; // price per unit/membership
  margin: number; // 0-1
  leadToCustomerRate?: number; // base % of leads that become customers; defaults to 35 (fitness/local-service baseline)
  audiences: AudienceOption[];
  channels: ChannelParameters[];
  offers: OfferOption[];
  positioning: PositioningOption[];
  copyOptions: CopyOption[];
  landingPages: LandingPageOption[];
  benchmarks: {
    ctr: [number, number];
    conversionRate: [number, number];
    roas: [number, number];
  };
}

export interface BudgetAllocation {
  channelId: ChannelId;
  amount: number;
}

export interface MarketingDecisions {
  audienceId: string;
  positioningId: string;
  offerId: string;
  copyId: string;
  landingPageId: string;
  budgetAllocations: BudgetAllocation[];
}

export interface PhaseResult {
  day: number;
  channelId: ChannelId;
  spend: number;
  impressions: number;
  clicks: number;
  ctr: number;
  cpc: number;
  cpm: number;
  leads: number;
  conversionRate: number;
  customers: number;
  cpa: number;
  revenue: number;
  roas: number;
}

export interface SimulationTotals {
  spend: number;
  impressions: number;
  clicks: number;
  ctr: number;
  cpc: number;
  cpm: number;
  leads: number;
  conversionRate: number;
  customers: number;
  cpa: number;
  revenue: number;
  profit: number;
  roas: number;
  cac: number;
  aov: number;
}

export interface SimulationSession {
  id: string;
  caseId: string;
  startedAt: string;
  completedAt?: string;
  decisions: MarketingDecisions;
  phaseResults: PhaseResult[];
  currentDayIndex: number; // index into PHASE_DAYS
  totals: SimulationTotals;
  marketingScore?: MarketingScoreBreakdown;
}

export interface MarketingScoreBreakdown {
  strategy: number;
  targeting: number;
  positioning: number;
  offer: number;
  creative: number;
  copywriting: number;
  channelSelection: number;
  budgetAllocation: number;
  conversionOptimization: number;
  analytics: number;
  overall: number;
}

// ---------- Challenges ----------

export interface ChallengeDataPoint {
  label: string;
  value: string;
}

export interface ChallengeDiagnosisOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

export interface ChallengeDecisionOption {
  id: string;
  label: string;
  score: number; // 0-100 how good this decision is
  feedback: string;
}

export interface Challenge {
  id: string;
  title: string;
  difficulty: "beginner" | "intermediate" | "advanced" | "expert";
  scenario: string;
  data: ChallengeDataPoint[];
  diagnosisQuestion: string;
  diagnosisOptions: ChallengeDiagnosisOption[];
  diagnosisExplanation: string;
  hint1: string;
  hint2: string;
  decisionQuestion: string;
  decisionOptions: ChallengeDecisionOption[];
}

export interface ChallengeResult {
  challengeId: string;
  diagnosisScore: number;
  decisionScore: number;
  reasoningScore: number;
  resultScore: number;
  completedAt: string;
}

// ---------- Feedback system ----------

export type FeedbackTier =
  | "critical"
  | "warning"
  | "info"
  | "success"
  | "perfect";

export interface FeedbackItem {
  id: string;
  tier: FeedbackTier;
  title: string;
  body: string;
}

// ---------- Accounts (Supabase-backed) ----------

export interface Profile {
  id: string;
  username: string;
  email: string;
  role: "user" | "admin";
  createdAt: string;
}

// ---------- Onboarding ----------

export interface OnboardingAnswers {
  experience: "none" | "basics" | "advanced" | "professional";
  goals: string[];
  motivation: string;
}
