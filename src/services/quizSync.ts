import { getOrCreateDeviceId, isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  LearnCategory,
  LearnSet,
  LearnSubCategory,
  Question,
  QuizAttempt,
  QuizPack,
  UserProfile,
} from '../types/quiz';

export async function syncProfileToSupabase(profile: UserProfile): Promise<void> {
  if (!supabase || !isSupabaseConfigured) return;
  const deviceId = getOrCreateDeviceId();
  await supabase.from('user_profiles').upsert(
    {
      device_id: deviceId,
      xp: profile.xp,
      level: profile.level,
      best_streak: profile.bestStreak,
      current_daily_streak: profile.currentDailyStreak,
      longest_daily_streak: profile.longestDailyStreak,
      last_active_date: profile.lastActiveDate,
      activity_dates: profile.activityDates,
      quizzes_completed: profile.quizzesCompleted,
      total_correct: profile.totalCorrect,
      total_answered: profile.totalAnswered,
      sound_enabled: profile.soundEnabled,
      theme: profile.theme,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'device_id' }
  );
}

export async function fetchProfileFromSupabase(): Promise<UserProfile | null> {
  if (!supabase || !isSupabaseConfigured) return null;
  const deviceId = getOrCreateDeviceId();
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('device_id', deviceId)
    .maybeSingle();

  if (error || !data) return null;
  return {
    xp: data.xp ?? 0,
    level: data.level ?? 1,
    bestStreak: data.best_streak ?? 0,
    currentDailyStreak: data.current_daily_streak ?? 0,
    longestDailyStreak: data.longest_daily_streak ?? 0,
    lastActiveDate: data.last_active_date ?? null,
    activityDates: Array.isArray(data.activity_dates) ? data.activity_dates : [],
    quizzesCompleted: data.quizzes_completed ?? 0,
    totalCorrect: data.total_correct ?? 0,
    totalAnswered: data.total_answered ?? 0,
    soundEnabled: data.sound_enabled ?? true,
    theme: data.theme === 'light' ? 'light' : 'dark',
  };
}

export async function syncAttemptToSupabase(attempt: QuizAttempt): Promise<void> {
  if (!supabase || !isSupabaseConfigured) return;
  const deviceId = getOrCreateDeviceId();
  await supabase.from('quiz_attempts').upsert(
    {
      id: attempt.id,
      device_id: deviceId,
      quiz_id: attempt.quizId,
      quiz_title: attempt.quizTitle,
      category: attempt.category,
      section_filter: attempt.sectionFilter,
      mode: attempt.mode,
      completed_at: attempt.completedAt,
      total_questions: attempt.totalQuestions,
      correct_count: attempt.correctCount,
      wrong_count: attempt.wrongCount,
      skipped_count: attempt.skippedCount,
      accuracy: attempt.accuracy,
      total_xp: attempt.totalXp,
      max_streak: attempt.maxStreak,
      total_time_seconds: attempt.totalTimeSeconds,
      responses: attempt.responses,
      topic_stats: attempt.topicStats,
    },
    { onConflict: 'id' }
  );
}

export async function fetchAttemptsFromSupabase(): Promise<QuizAttempt[] | null> {
  if (!supabase || !isSupabaseConfigured) return null;
  const deviceId = getOrCreateDeviceId();
  const { data, error } = await supabase
    .from('quiz_attempts')
    .select('*')
    .eq('device_id', deviceId)
    .order('completed_at', { ascending: false })
    .limit(50);

  if (error || !data) return null;
  return data.map((row) => ({
    id: row.id,
    quizId: row.quiz_id,
    quizTitle: row.quiz_title,
    category: row.category,
    sectionFilter: row.section_filter,
    mode: row.mode,
    completedAt: row.completed_at,
    totalQuestions: row.total_questions,
    correctCount: row.correct_count,
    wrongCount: row.wrong_count,
    skippedCount: row.skipped_count,
    accuracy: row.accuracy,
    totalXp: row.total_xp,
    maxStreak: row.max_streak,
    totalTimeSeconds: row.total_time_seconds,
    responses: row.responses ?? [],
    topicStats: row.topic_stats ?? [],
  }));
}

export async function syncCustomQuizToSupabase(quiz: QuizPack): Promise<void> {
  if (!supabase || !isSupabaseConfigured) return;
  const deviceId = getOrCreateDeviceId();
  await supabase.from('custom_quizzes').upsert(
    {
      id: quiz.id,
      device_id: deviceId,
      title: quiz.title,
      subtitle: quiz.subtitle,
      category: quiz.category,
      kind: quiz.kind ?? 'practice-set',
      badge: quiz.badge,
      description: quiz.description,
      duration_minutes: quiz.durationMinutes,
      sections: quiz.sections,
      questions: quiz.questions,
      tricks: quiz.tricks ?? null,
      created_at: quiz.createdAt ?? new Date().toISOString(),
    },
    { onConflict: 'id' }
  );
}

export async function deleteCustomQuizFromSupabase(quizId: string): Promise<void> {
  if (!supabase || !isSupabaseConfigured) return;
  const deviceId = getOrCreateDeviceId();
  await supabase
    .from('custom_quizzes')
    .delete()
    .eq('id', quizId)
    .eq('device_id', deviceId);
}

export async function fetchCustomQuizzesFromSupabase(): Promise<QuizPack[] | null> {
  if (!supabase || !isSupabaseConfigured) return null;
  const deviceId = getOrCreateDeviceId();
  const { data, error } = await supabase
    .from('custom_quizzes')
    .select('*')
    .eq('device_id', deviceId)
    .order('created_at', { ascending: false });

  if (error || !data) return null;
  return data.map((row) => ({
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    category: row.category,
    kind: row.kind,
    badge: row.badge,
    description: row.description,
    durationMinutes: row.duration_minutes,
    sections: row.sections ?? ['custom'],
    questions: row.questions ?? [],
    tricks: row.tricks ?? undefined,
    isCustom: true,
    createdAt: row.created_at,
  }));
}

export async function syncLearnAnswerToSupabase(
  setId: string,
  questionId: string,
  selectedOption: string,
  isCorrect: boolean
): Promise<void> {
  if (!supabase || !isSupabaseConfigured) return;
  const deviceId = getOrCreateDeviceId();
  await supabase.from('learn_progress').upsert(
    {
      device_id: deviceId,
      set_id: setId,
      question_id: questionId,
      selected_option: selectedOption,
      is_correct: isCorrect,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'device_id,set_id,question_id' }
  );
}

export async function fetchRemoteLearnCatalog(): Promise<LearnCategory[] | null> {
  if (!supabase || !isSupabaseConfigured) return null;
  const [catRes, subRes, setRes, qRes] = await Promise.all([
    supabase.from('learn_categories').select('*').order('sort_order'),
    supabase.from('learn_subcategories').select('*').order('sort_order'),
    supabase.from('learn_sets').select('*').order('set_number'),
    supabase.from('learn_questions').select('*').order('question_number'),
  ]);

  if (catRes.error || subRes.error || setRes.error || qRes.error) return null;
  if (!catRes.data?.length || !qRes.data?.length) return null;

  const questionsBySet = new Map<string, Question[]>();
  for (const row of qRes.data) {
    const list = questionsBySet.get(row.set_id) ?? [];
    list.push({
      id: row.id,
      question_number: row.question_number,
      topic: row.topic,
      section: row.section,
      questionType: row.question_type,
      question: row.question,
      code: row.code ?? undefined,
      chart: row.chart ?? undefined,
      options: row.options ?? [],
      answer: row.answer,
      explanation: row.explanation ?? undefined,
      difficulty: row.difficulty ?? 'medium',
    });
    questionsBySet.set(row.set_id, list);
  }

  const setsBySub = new Map<string, LearnSet[]>();
  for (const row of setRes.data) {
    const qs = questionsBySet.get(row.id) ?? [];
    if (qs.length === 0) continue;
    const list = setsBySub.get(row.subcategory_id) ?? [];
    if (list.length < 5) {
      list.push({
        id: row.id,
        setNumber: row.set_number,
        title: row.title,
        directions: row.directions,
        conceptNote: row.concept_note,
        shortcutFormula: row.shortcut_formula,
        durationMinutes: row.duration_minutes ?? 15,
        questions: qs.slice(0, 20),
      });
    }
    setsBySub.set(row.subcategory_id, list);
  }

  const subsByCat = new Map<string, LearnSubCategory[]>();
  for (const row of subRes.data) {
    const list = subsByCat.get(row.category_id) ?? [];
    list.push({
      id: row.id,
      categoryId: row.category_id,
      title: row.title,
      description: row.description,
      sets: setsBySub.get(row.id) ?? [],
    });
    subsByCat.set(row.category_id, list);
  }

  return catRes.data.map((row) => ({
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    badge: row.badge,
    description: row.description,
    iconName: row.icon_name,
    accentColor: row.accent_color,
    section: row.id === 'verbal-ability' ? 'verbal' : row.id === 'core-cs' ? 'core-cs' : 'aptitude-lr',
    subcategories: subsByCat.get(row.id) ?? [],
  }));
}
