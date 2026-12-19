export type QuizSection = 'core-cs' | 'aptitude-lr' | 'verbal' | 'coding' | 'custom';

export type QuizCategory =
  | 'hcl-mock'
  | 'hcl-expected'
  | 'berribot'
  | 'sd-freshers'
  | 'cs-objective'
  | 'practice-set'
  | 'learning-set'
  | 'custom';

export type QuizKind = 'mock-test' | 'practice-set';

export type QuizMode = 'practice' | 'exam';

export type ThemeMode = 'dark' | 'light';

export interface TrickItem {
  title: string;
  formula?: string;
  rule: string;
  example: string;
}

export interface TrickGuide {
  headline: string;
  summary: string;
  goldenRules: string[];
  tricks: TrickItem[];
}

export interface ChartDatum {
  label: string;
  value: number;
  value2?: number;
  color?: string;
}

export interface ChartSpec {
  type: 'pie' | 'bar' | 'line' | 'table' | 'visual-sequence';
  title: string;
  subtitle?: string;
  unit?: string;
  data?: ChartDatum[];
  seriesLabels?: [string, string];
  columns?: string[];
  rows?: (string | number)[][];
  sequenceSteps?: string[];
}

export interface Question {
  id: string;
  question_number: number;
  topic: string;
  section: QuizSection;
  questionType?: 'mcq' | 'coding';
  question: string;
  code?: string;
  chart?: ChartSpec;
  options: string[];
  answer: string;
  explanation?: string;
  referenceSolution?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface QuizPack {
  id: string;
  title: string;
  subtitle: string;
  category: QuizCategory;
  kind?: QuizKind;
  badge: string;
  description: string;
  durationMinutes: number;
  sections: QuizSection[];
  questions: Question[];
  tricks?: TrickGuide;
  isCustom?: boolean;
  createdAt?: string;
}

export interface LearningPattern {
  patternName: string;
  conceptNote: string;
  shortcutFormula: string;
  questions: Question[];
}

export interface LearningTrack {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  section: QuizSection;
  description: string;
  patterns: LearningPattern[];
}

export interface LearnSet {
  id: string;
  setNumber: number; // 1 to 5
  title: string;
  directions: string;
  conceptNote: string;
  shortcutFormula: string;
  durationMinutes: number;
  questions: Question[]; // 10 to 20 questions
}

export interface LearnSubCategory {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  sets: LearnSet[]; // max 5 sets
}

export interface LearnCategory {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  iconName: 'calculator' | 'bar-chart' | 'book-open' | 'brain' | 'sparkles' | 'shapes' | 'cpu';
  accentColor: 'amber' | 'cyan' | 'emerald' | 'violet' | 'fuchsia' | 'rose' | 'indigo';
  section: QuizSection;
  subcategories: LearnSubCategory[];
}

export interface QuestionResponse {
  questionId: string;
  selectedOption: string | null;
  isCorrect: boolean;
  timeSpentSeconds: number;
  markedForReview: boolean;
  xpEarned: number;
  userCode?: string;
}

export interface TopicPerformance {
  topic: string;
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  accuracy: number;
  avgTimeSeconds: number;
  status: 'strength' | 'moderate' | 'needs-improvement';
  recommendation: string;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  category: QuizCategory;
  sectionFilter: QuizSection | 'all';
  mode: QuizMode;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  accuracy: number;
  totalXp: number;
  maxStreak: number;
  totalTimeSeconds: number;
  responses: QuestionResponse[];
  topicStats: TopicPerformance[];
}

export interface UserProfile {
  xp: number;
  level: number;
  bestStreak: number;
  currentDailyStreak: number;
  longestDailyStreak: number;
  lastActiveDate: string | null;
  activityDates: string[];
  quizzesCompleted: number;
  totalCorrect: number;
  totalAnswered: number;
  soundEnabled: boolean;
  theme: ThemeMode;
}
