import { QuizAttempt, QuizPack, UserProfile } from '../types/quiz';
import { calculateLevelFromXp } from './analytics';

const STORAGE_KEYS = {
  PROFILE: 'quizzy_profile_v1',
  ATTEMPTS: 'quizzy_attempts_v1',
  CUSTOM_QUIZZES: 'quizzy_custom_quizzes_v1',
};

const DEFAULT_PROFILE: UserProfile = {
  xp: 0,
  level: 1,
  bestStreak: 0,
  quizzesCompleted: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  soundEnabled: true,
};

export function loadProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function recordAttemptToProfile(profile: UserProfile, attempt: QuizAttempt): UserProfile {
  const nextXp = profile.xp + attempt.totalXp;
  const { level } = calculateLevelFromXp(nextXp);
  const updated: UserProfile = {
    ...profile,
    xp: nextXp,
    level,
    bestStreak: Math.max(profile.bestStreak, attempt.maxStreak),
    quizzesCompleted: profile.quizzesCompleted + 1,
    totalCorrect: profile.totalCorrect + attempt.correctCount,
    totalAnswered: profile.totalAnswered + attempt.correctCount + attempt.wrongCount,
  };
  saveProfile(updated);
  return updated;
}

export function loadAttempts(): QuizAttempt[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ATTEMPTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAttempt(attempt: QuizAttempt): QuizAttempt[] {
  const existing = loadAttempts();
  const next = [attempt, ...existing].slice(0, 30);
  try {
    localStorage.setItem(STORAGE_KEYS.ATTEMPTS, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function loadCustomQuizzes(): QuizPack[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_QUIZZES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomQuiz(quiz: QuizPack): QuizPack[] {
  const existing = loadCustomQuizzes();
  const next = [quiz, ...existing];
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_QUIZZES, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function deleteCustomQuiz(quizId: string): QuizPack[] {
  const existing = loadCustomQuizzes();
  const next = existing.filter((q) => q.id !== quizId);
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_QUIZZES, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}
