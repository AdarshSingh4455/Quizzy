import {
  Question,
  QuestionResponse,
  QuizAttempt,
  QuizMode,
  QuizPack,
  QuizSection,
  TopicPerformance,
} from '../types/quiz';

export function xpForLevel(level: number): number {
  return level * 500;
}

export function calculateLevelFromXp(xp: number): {
  level: number;
  rankTitle: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
} {
  let level = 1;
  let remaining = xp;
  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level++;
  }
  const nextReq = xpForLevel(level);
  const progressPercent = Math.min(100, Math.round((remaining / nextReq) * 100));

  let rankTitle = 'Code Cadet';
  if (level >= 10) rankTitle = 'HCL Grandmaster';
  else if (level >= 7) rankTitle = 'Berribot Ace';
  else if (level >= 5) rankTitle = 'Logic Strategist';
  else if (level >= 3) rankTitle = 'Syntax Striker';
  else if (level >= 2) rankTitle = 'Quiz Challenger';

  return {
    level,
    rankTitle,
    currentLevelXp: remaining,
    nextLevelXp: nextReq,
    progressPercent,
  };
}

export function calculateQuestionXp(
  isCorrect: boolean,
  streakCount: number,
  timeSpentSeconds: number
): number {
  if (!isCorrect) return 10; // Small effort XP for attempting
  const base = 100;
  const comboBonus = Math.min(streakCount - 1, 5) * 25;
  const speedBonus = timeSpentSeconds <= 20 ? 30 : timeSpentSeconds <= 40 ? 15 : 0;
  return base + comboBonus + speedBonus;
}

function buildTopicRecommendation(
  topic: string,
  accuracy: number,
  avgTime: number,
  wrongCount: number
): string {
  if (accuracy >= 75) {
    return avgTime > 45
      ? `Strong accuracy in ${topic}! Work on speed (avg ${avgTime}s/Q) using timed rapid-fire drills.`
      : `Solid mastery in ${topic}. Keep this sharp as a quick-scoring buffer in the real exam.`;
  }
  if (accuracy >= 50) {
    return `Moderate grip on ${topic} (${wrongCount} mistake${wrongCount > 1 ? 's' : ''}). Review edge cases and practice 10–15 targeted problems.`;
  }
  return `High-priority gap in ${topic}. Revisit core fundamentals & solved examples, then run the "Practice Weak Topics" drill immediately.`;
}

export function buildQuizAttempt(params: {
  quiz: QuizPack;
  questions: Question[];
  responses: QuestionResponse[];
  sectionFilter: QuizSection | 'all';
  mode: QuizMode;
  maxStreak: number;
  totalTimeSeconds: number;
}): QuizAttempt {
  const { quiz, questions, responses, sectionFilter, mode, maxStreak, totalTimeSeconds } = params;

  const responseMap = new Map(responses.map((r) => [r.questionId, r]));
  let correctCount = 0;
  let wrongCount = 0;
  let skippedCount = 0;
  let totalXp = 0;

  const topicBuckets = new Map<
    string,
    { total: number; correct: number; wrong: number; skipped: number; totalTime: number }
  >();

  for (const q of questions) {
    const resp = responseMap.get(q.id);
    const bucket = topicBuckets.get(q.topic) ?? {
      total: 0,
      correct: 0,
      wrong: 0,
      skipped: 0,
      totalTime: 0,
    };

    bucket.total++;
    bucket.totalTime += resp?.timeSpentSeconds ?? 0;

    if (!resp || resp.selectedOption === null) {
      skippedCount++;
      bucket.skipped++;
    } else if (resp.isCorrect) {
      correctCount++;
      bucket.correct++;
      totalXp += resp.xpEarned;
    } else {
      wrongCount++;
      bucket.wrong++;
      totalXp += resp.xpEarned;
    }

    topicBuckets.set(q.topic, bucket);
  }

  // Bonus XP for completion & accuracy
  const accuracy = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
  if (accuracy >= 80) totalXp += 200;
  else if (accuracy >= 60) totalXp += 100;

  const topicStats: TopicPerformance[] = Array.from(topicBuckets.entries())
    .map(([topic, b]) => {
      const acc = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
      const avgTime = b.total > 0 ? Math.round(b.totalTime / b.total) : 0;
      const status: TopicPerformance['status'] =
        acc >= 75 ? 'strength' : acc >= 50 ? 'moderate' : 'needs-improvement';
      return {
        topic,
        total: b.total,
        correct: b.correct,
        wrong: b.wrong,
        skipped: b.skipped,
        accuracy: acc,
        avgTimeSeconds: avgTime,
        status,
        recommendation: buildTopicRecommendation(topic, acc, avgTime, b.wrong + b.skipped),
      };
    })
    .sort((a, b) => a.accuracy - b.accuracy); // Weakest topics surface first

  return {
    id: `attempt-${Date.now()}`,
    quizId: quiz.id,
    quizTitle: quiz.title,
    category: quiz.category,
    sectionFilter,
    mode,
    completedAt: new Date().toISOString(),
    totalQuestions: questions.length,
    correctCount,
    wrongCount,
    skippedCount,
    accuracy,
    totalXp,
    maxStreak,
    totalTimeSeconds,
    responses,
    topicStats,
  };
}

export function getReadinessVerdict(accuracy: number): {
  label: string;
  colorClass: string;
  summary: string;
} {
  if (accuracy >= 85) {
    return {
      label: 'HCL Selection Ready',
      colorClass: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
      summary: 'Outstanding command across concepts and speed. Focus on polishing any minor edge cases.',
    };
  }
  if (accuracy >= 65) {
    return {
      label: 'Strong Contender',
      colorClass: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/30',
      summary: 'You are above the typical screening threshold. Closing 1–2 weak topics will push you into the top bracket.',
    };
  }
  if (accuracy >= 45) {
    return {
      label: 'Building Momentum',
      colorClass: 'text-amber-400 bg-amber-500/15 border-amber-500/30',
      summary: 'Good foundation, but sectional accuracy needs lifting. Use the Weak Topic Drill below to turn red bars green.',
    };
  }
  return {
    label: 'Needs Core Revision',
    colorClass: 'text-rose-400 bg-rose-500/15 border-rose-500/30',
    summary: 'Switch to Practice Mode on your weak topics first to absorb explanations before attempting timed mocks.',
  };
}
