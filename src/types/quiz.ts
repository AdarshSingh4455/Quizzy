export type QuizSection = 'core-cs' | 'aptitude-lr' | 'custom';

export type QuizCategory = 'hcl-mock' | 'hcl-expected' | 'berribot' | 'custom';

export type QuizMode = 'practice' | 'exam';

export interface Question {
  id: string;
  question_number: number;
  topic: string;
  section: QuizSection;
  question: string;
  code?: string;
  options: string[];
  answer: string;
  explanation?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface QuizPack {
  id: string;
  title: string;
  subtitle: string;
  category: QuizCategory;
  badge: string;
  description: string;
  durationMinutes: number;
  sections: QuizSection[];
  questions: Question[];
  isCustom?: boolean;
  createdAt?: string;
}

export interface QuestionResponse {
  questionId: string;
  selectedOption: string | null;
  isCorrect: boolean;
  timeSpentSeconds: number;
  markedForReview: boolean;
  xpEarned: number;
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
  quizzesCompleted: number;
  totalCorrect: number;
  totalAnswered: number;
  soundEnabled: boolean;
}
