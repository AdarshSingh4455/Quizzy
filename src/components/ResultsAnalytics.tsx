import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flame,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { Question, QuizAttempt } from '../types/quiz';
import { getReadinessVerdict } from '../utils/analytics';

interface ResultsAnalyticsProps {
  attempt: QuizAttempt;
  questions: Question[];
  onBackToArena: () => void;
  onRetryWeakQuestions: (weakQuestions: Question[]) => void;
  onRetakeAll: () => void;
}

type ReviewFilter = 'all' | 'wrong' | 'skipped' | 'correct' | 'flagged';

export const ResultsAnalytics: React.FC<ResultsAnalyticsProps> = ({
  attempt,
  questions,
  onBackToArena,
  onRetryWeakQuestions,
  onRetakeAll,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const verdict = getReadinessVerdict(attempt.accuracy);
  const responseMap = useMemo(
    () => new Map(attempt.responses.map((r) => [r.questionId, r])),
    [attempt.responses]
  );

  const weakQuestions = useMemo(() => {
    return questions.filter((q) => {
      const resp = responseMap.get(q.id);
      return !resp || !resp.isCorrect;
    });
  }, [questions, responseMap]);

  const weakTopics = attempt.topicStats.filter((t) => t.status === 'needs-improvement');
  const moderateTopics = attempt.topicStats.filter((t) => t.status === 'moderate');
  const strongTopics = attempt.topicStats.filter((t) => t.status === 'strength');

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const r = responseMap.get(q.id);
      if (filter === 'wrong') return r && r.selectedOption !== null && !r.isCorrect;
      if (filter === 'skipped') return !r || r.selectedOption === null;
      if (filter === 'correct') return r && r.isCorrect;
      if (filter === 'flagged') return r && r.markedForReview;
      return true;
    });
  }, [filter, questions, responseMap]);

  const avgTimePerQ =
    attempt.totalQuestions > 0 ? Math.round(attempt.totalTimeSeconds / attempt.totalQuestions) : 0;

  return (
    <div className="mx-auto max-w-6xl space-y-7 px-4 py-8 sm:px-6">
      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToArena}
          className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-300 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Arena</span>
        </button>

        <div className="flex flex-wrap gap-2.5">
          {weakQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => onRetryWeakQuestions(weakQuestions)}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-rose-500/20 transition hover:from-rose-400 hover:to-orange-400"
            >
              <Target className="h-4 w-4" />
              <span>Practice {weakQuestions.length} Missed / Weak Qs</span>
            </button>
          )}
          <button
            type="button"
            onClick={onRetakeAll}
            className="flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-4 py-2 text-xs font-bold text-cyan-300 transition hover:bg-cyan-500/25"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Retake Full Quiz</span>
          </button>
        </div>
      </div>

      {/* Hero Verdict Banner */}
      <section className="animate-pop-in rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950/40 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-3 py-1 text-xs font-bold ${verdict.colorClass}`}
              >
                {verdict.label}
              </span>
              <span className="text-xs text-slate-400">{attempt.quizTitle}</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
              You scored {attempt.correctCount} / {attempt.totalQuestions} ({attempt.accuracy}%)
            </h1>
            <p className="max-w-2xl text-sm text-slate-300">{verdict.summary}</p>
          </div>

          {/* KPI Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-[440px]">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 text-center">
              <Zap className="mx-auto mb-1 h-5 w-5 text-violet-400" fill="currentColor" />
              <div className="font-display text-xl font-bold text-white">+{attempt.totalXp}</div>
              <div className="text-[11px] text-slate-400">XP Earned</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 text-center">
              <Flame className="mx-auto mb-1 h-5 w-5 text-amber-400" fill="currentColor" />
              <div className="font-display text-xl font-bold text-white">{attempt.maxStreak}x</div>
              <div className="text-[11px] text-slate-400">Best Streak</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 text-center">
              <Clock className="mx-auto mb-1 h-5 w-5 text-cyan-400" />
              <div className="font-display text-xl font-bold text-white">{avgTimePerQ}s</div>
              <div className="text-[11px] text-slate-400">Avg / Question</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 text-center">
              <Trophy className="mx-auto mb-1 h-5 w-5 text-emerald-400" />
              <div className="font-display text-xl font-bold text-white">
                {attempt.wrongCount}/{attempt.skippedCount}
              </div>
              <div className="text-[11px] text-slate-400">Wrong / Skip</div>
            </div>
          </div>
        </div>
      </section>

      {/* Where to Improve & Topic Breakdown */}
      <section className="grid gap-6 lg:grid-cols-5">
        {/* Improvement Action Plan */}
        <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 lg:col-span-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-rose-400" />
            <h2 className="font-display text-lg font-bold text-white">Where to Improve</h2>
          </div>

          {weakTopics.length === 0 && moderateTopics.length === 0 ? (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-200">
              <div className="flex items-center gap-2 font-bold text-emerald-300">
                <Sparkles className="h-4 w-4" />
                <span>Clean Sweep Across Topics!</span>
              </div>
              <p className="mt-1.5">
                Every tested topic scored 75% or above. Try Timed Exam Mode next or test yourself on
                the HCL Berribot AI Mock to sharpen speed under pressure.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {weakTopics.map((t) => (
                <div
                  key={t.topic}
                  className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3.5"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-rose-300">
                    <span>Priority Focus: {t.topic}</span>
                    <span>{t.accuracy}%</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{t.recommendation}</p>
                </div>
              ))}
              {moderateTopics.map((t) => (
                <div
                  key={t.topic}
                  className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                    <span>Polish Next: {t.topic}</span>
                    <span>{t.accuracy}%</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{t.recommendation}</p>
                </div>
              ))}
            </div>
          )}

          {strongTopics.length > 0 && (
            <div className="pt-2">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                Your Strongholds ({strongTopics.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {strongTopics.map((t) => (
                  <span
                    key={t.topic}
                    className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300"
                  >
                    {t.topic} ({t.accuracy}%)
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Topic Accuracy Bars */}
        <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">Topic-Wise Performance</h2>
            <span className="text-xs text-slate-400">Sorted weakest → strongest</span>
          </div>

          <div className="max-h-96 space-y-3.5 overflow-y-auto pr-1">
            {attempt.topicStats.map((stat) => {
              const barColor =
                stat.status === 'strength'
                  ? 'from-emerald-500 to-cyan-400'
                  : stat.status === 'moderate'
                  ? 'from-amber-500 to-yellow-400'
                  : 'from-rose-500 to-orange-500';
              return (
                <div key={stat.topic} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">{stat.topic}</span>
                    <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
                      <span>{stat.avgTimeSeconds}s/Q</span>
                      <span className="font-bold text-white">
                        {stat.correct}/{stat.total} ({stat.accuracy}%)
                      </span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-700`}
                      style={{ width: `${Math.max(4, stat.accuracy)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Answer Review */}
      <section className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-white">Question-by-Question Review</h2>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', `All (${questions.length})`],
                ['wrong', `Wrong (${attempt.wrongCount})`],
                ['skipped', `Skipped (${attempt.skippedCount})`],
                ['correct', `Correct (${attempt.correctCount})`],
                ['flagged', 'Flagged'],
              ] as [ReviewFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  filter === key
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-950 text-slate-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredQuestions.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 text-center text-xs text-slate-400">
              No questions match this filter.
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const resp = responseMap.get(q.id);
              const isCorrect = resp?.isCorrect ?? false;
              const isSkipped = !resp || resp.selectedOption === null;

              return (
                <article
                  key={q.id}
                  className={`rounded-2xl border p-4 sm:p-5 ${
                    isSkipped
                      ? 'border-slate-700/80 bg-slate-950/60'
                      : isCorrect
                      ? 'border-emerald-500/30 bg-emerald-500/5'
                      : 'border-rose-500/30 bg-rose-500/5'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {isSkipped ? (
                        <AlertCircle className="h-4 w-4 text-slate-400" />
                      ) : isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-400" />
                      )}
                      <span className="text-xs font-bold text-white">
                        Q{q.question_number} • {q.topic}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      {resp?.timeSpentSeconds ?? 0}s spent
                    </span>
                  </div>

                  <p className="mt-2 whitespace-pre-line text-sm font-medium text-slate-100">
                    {q.question}
                  </p>

                  {q.code && (
                    <pre className="mt-2.5 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-cyan-200">
                      <code>{q.code}</code>
                    </pre>
                  )}

                  <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-2.5">
                      <span className="text-slate-400">Your Answer: </span>
                      <span
                        className={`font-semibold ${
                          isSkipped
                            ? 'text-slate-400'
                            : isCorrect
                            ? 'text-emerald-300'
                            : 'text-rose-300'
                        }`}
                      >
                        {resp?.selectedOption ?? 'Skipped'}
                      </span>
                    </div>
                    <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-2.5">
                      <span className="text-emerald-300/80">Correct Answer: </span>
                      <span className="font-semibold text-emerald-200">{q.answer}</span>
                    </div>
                  </div>

                  {q.explanation && (
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                      <strong className="text-cyan-300">Why: </strong>
                      {q.explanation}
                    </p>
                  )}
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};
