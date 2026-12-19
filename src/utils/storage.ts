import { QuizAttempt, QuizPack, UserProfile } from '../types/quiz';
import {
  deleteCustomQuizFromSupabase,
  syncAttemptToSupabase,
  syncCustomQuizToSupabase,
  syncProfileToSupabase,
} from '../services/quizSync';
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
  currentDailyStreak: 0,
  longestDailyStreak: 0,
  lastActiveDate: null,
  activityDates: [],
  quizzesCompleted: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  soundEnabled: true,
  theme: 'dark',
};

export function toLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayDateKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return toLocalDateKey(d);
}

export function getEffectiveDailyStreak(profile: UserProfile): number {
  if (!profile.lastActiveDate || profile.currentDailyStreak <= 0) return 0;
  const today = toLocalDateKey();
  const yesterday = getYesterdayDateKey();
  if (profile.lastActiveDate === today || profile.lastActiveDate === yesterday) {
    return profile.currentDailyStreak;
  }
  return 0;
}

export function loadProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      activityDates: Array.isArray(parsed?.activityDates) ? parsed.activityDates : [],
      theme: parsed?.theme === 'light' ? 'light' : 'dark',
    };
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
  syncProfileToSupabase(profile).catch(() => {});
}

export function recordAttemptToProfile(profile: UserProfile, attempt: QuizAttempt): UserProfile {
  const nextXp = profile.xp + attempt.totalXp;
  const { level } = calculateLevelFromXp(nextXp);

  const today = toLocalDateKey();
  const yesterday = getYesterdayDateKey();
  let nextDailyStreak = profile.currentDailyStreak;

  if (profile.lastActiveDate === today) {
    nextDailyStreak = Math.max(1, profile.currentDailyStreak);
  } else if (profile.lastActiveDate === yesterday) {
    nextDailyStreak = profile.currentDailyStreak + 1;
  } else {
    nextDailyStreak = 1;
  }

  const nextActivityDates = Array.from(new Set([...profile.activityDates, today])).slice(-60);

  const updated: UserProfile = {
    ...profile,
    xp: nextXp,
    level,
    bestStreak: Math.max(profile.bestStreak, attempt.maxStreak),
    currentDailyStreak: nextDailyStreak,
    longestDailyStreak: Math.max(profile.longestDailyStreak, nextDailyStreak),
    lastActiveDate: today,
    activityDates: nextActivityDates,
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
  const next = [attempt, ...existing].slice(0, 50);
  try {
    localStorage.setItem(STORAGE_KEYS.ATTEMPTS, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  syncAttemptToSupabase(attempt).catch(() => {});
  return next;
}

export function cacheAttemptsLocally(attempts: QuizAttempt[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ATTEMPTS, JSON.stringify(attempts.slice(0, 50)));
  } catch {
    // Ignore storage quota errors
  }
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
  syncCustomQuizToSupabase(quiz).catch(() => {});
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
  deleteCustomQuizFromSupabase(quizId).catch(() => {});
  return next;
}

export function cacheCustomQuizzesLocally(quizzes: QuizPack[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_QUIZZES, JSON.stringify(quizzes));
  } catch {
    // Ignore storage quota errors
  }
}
