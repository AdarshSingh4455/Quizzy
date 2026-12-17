import React from 'react';
import { Calendar, ChevronRight, Clock, Flame, History, Trophy } from 'lucide-react';
import { QuizAttempt } from '../types/quiz';

interface HistoryViewProps {
  attempts: QuizAttempt[];
  onInspectAttempt: (attempt: QuizAttempt) => void;
  onGoToArena: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  attempts,
  onInspectAttempt,
  onGoToArena,
}) => {
  if (attempts.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-slate-400">
          <History className="h-7 w-7" />
        </div>
        <h2 className="font-display text-2xl font-bold text-white">No Quiz Attempts Yet</h2>
        <p className="mt-2 text-sm text-slate-400">
          Complete any HCL-Mock, Expected Assessment, Berribot Simulation, or Custom Quiz to unlock
          topic-level diagnostics and improvement tracking.
        </p>
        <button
          type="button"
          onClick={onGoToArena}
          className="mt-6 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-600 px-6 py-3 text-sm font-bold text-white shadow-lg"
        >
          Go to Quiz Arena
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Assessment History & Progress
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Click any completed session to inspect weak topics, explanations, and retry missed questions.
        </p>
      </div>

      <div className="space-y-3">
        {attempts.map((a) => {
          const weakTopics = a.topicStats.filter((t) => t.status === 'needs-improvement');
          const dateLabel = new Date(a.completedAt).toLocaleString(undefined, {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <button
              key={a.id}
              type="button"
              onClick={() => onInspectAttempt(a)}
              className="flex w-full flex-col justify-between gap-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-5 text-left transition hover:border-violet-500/50 hover:bg-slate-900 sm:flex-row sm:items-center"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-lg font-bold text-white">{a.quizTitle}</span>
                  <span className="rounded-full border border-slate-700 bg-slate-950 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-slate-300">
                    {a.sectionFilter === 'all' ? 'Full' : a.sectionFilter} • {a.mode}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {dateLabel}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {Math.round(a.totalTimeSeconds / 60)}m {a.totalTimeSeconds % 60}s
                  </span>
                  <span className="flex items-center gap-1 text-amber-300">
                    <Flame className="h-3.5 w-3.5" />
                    {a.maxStreak}x streak
                  </span>
                </div>

                {weakTopics.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[11px] font-semibold text-rose-400">Focus:</span>
                    {weakTopics.slice(0, 3).map((wt) => (
                      <span
                        key={wt.topic}
                        className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[11px] text-rose-300"
                      >
                        {wt.topic} ({wt.accuracy}%)
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 self-end sm:self-center">
                <div className="text-right">
                  <div className="font-display text-2xl font-extrabold text-white">
                    {a.accuracy}%
                  </div>
                  <div className="flex items-center justify-end gap-1 text-xs font-semibold text-violet-300">
                    <Trophy className="h-3.5 w-3.5 text-amber-400" />
                    +{a.totalXp} XP
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-500" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
