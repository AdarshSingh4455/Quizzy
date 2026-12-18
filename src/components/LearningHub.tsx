import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { LEARNING_TRACKS } from '../data/learningSets';
import { LearningTrack, QuizMode, QuizPack, QuizSection } from '../types/quiz';
import { sfx } from '../utils/sound';

interface LearningHubProps {
  soundEnabled: boolean;
  onStartAsQuiz: (quiz: QuizPack, section: QuizSection | 'all', mode: QuizMode) => void;
  onGoToPracticeSets: () => void;
}

export const LearningHub: React.FC<LearningHubProps> = ({
  soundEnabled,
  onStartAsQuiz,
  onGoToPracticeSets,
}) => {
  const [activeTrackId, setActiveTrackId] = useState<string>(LEARNING_TRACKS[0].id);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  const activeTrack: LearningTrack = useMemo(
    () => LEARNING_TRACKS.find((t) => t.id === activeTrackId) ?? LEARNING_TRACKS[0],
    [activeTrackId]
  );

  const allTrackQuestions = useMemo(
    () =>
      activeTrack.patterns.flatMap((p) => p.questions).map((q, idx) => ({
        ...q,
        question_number: idx + 1,
      })),
    [activeTrack]
  );

  const trackStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of allTrackQuestions) {
      const sel = selectedAnswers[q.id];
      if (sel !== undefined) {
        answered++;
        if (sel === q.answer) correct++;
      }
    }
    return { answered, correct, total: allTrackQuestions.length };
  }, [allTrackQuestions, selectedAnswers]);

  const handleSelectWarmup = (qId: string, option: string, correctAns: string) => {
    if (selectedAnswers[qId] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: option }));
    if (option === correctAns) {
      sfx.correct(soundEnabled, 2);
    } else {
      sfx.wrong(soundEnabled);
    }
  };

  const resetTrackProgress = () => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      for (const q of allTrackQuestions) {
        delete next[q.id];
      }
      return next;
    });
  };

  const launchTrackSwipeMode = () => {
    const pack: QuizPack = {
      id: activeTrack.id,
      title: activeTrack.title,
      subtitle: activeTrack.subtitle,
      category: 'learning-set',
      badge: activeTrack.badge,
      description: activeTrack.description,
      durationMinutes: 15,
      sections: [activeTrack.section],
      questions: allTrackQuestions,
    };
    onStartAsQuiz(pack, 'all', 'practice');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/35 p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-300">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Guided Pattern Learning Studio • 2 Qs per Pattern (10–12 Qs/Set)</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Learn Every Pattern Before You Practice
            </h1>
            <p className="text-sm leading-relaxed text-slate-300">
              Pick a subject below. Each Learning Set breaks down every exam pattern with its
              shortcut formula and gives you 2 guided warm-up questions per pattern with instant
              explanations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={launchTrackSwipeMode}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-cyan-500/20 transition hover:from-cyan-400 hover:to-violet-500 sm:text-sm"
            >
              <Play className="h-4 w-4" fill="currentColor" />
              <span>Play in Swipe Mode ({allTrackQuestions.length} Qs)</span>
            </button>
            <button
              type="button"
              onClick={onGoToPracticeSets}
              className="flex items-center gap-1.5 rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-xs font-semibold text-slate-200 transition hover:border-violet-500/50 hover:text-white"
            >
              <span>Go to Practice Sets</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Track Switcher Tabs */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {LEARNING_TRACKS.map((track) => {
          const isActive = track.id === activeTrack.id;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => setActiveTrackId(track.id)}
              className={`rounded-2xl border p-4 text-left transition-all ${
                isActive
                  ? 'border-cyan-400 bg-cyan-500/15 shadow-lg shadow-cyan-500/10'
                  : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
              }`}
            >
              <span className="rounded-full border border-violet-500/30 bg-violet-500/15 px-2.5 py-0.5 text-[10px] font-bold text-violet-300">
                {track.badge}
              </span>
              <div className="mt-2 font-display text-base font-bold text-white">{track.title}</div>
              <div className="mt-1 text-xs text-slate-400">{track.subtitle}</div>
            </button>
          );
        })}
      </div>

      {/* Track Progress Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 px-5 py-3.5">
        <div className="flex items-center gap-3 text-xs sm:text-sm">
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span className="text-slate-300">
            Warm-up Progress:{' '}
            <strong className="text-white">
              {trackStats.answered}/{trackStats.total}
            </strong>{' '}
            attempted •{' '}
            <strong className="text-emerald-400">{trackStats.correct} correct</strong>
          </span>
        </div>

        {trackStats.answered > 0 && (
          <button
            type="button"
            onClick={resetTrackProgress}
            className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Warm-Up</span>
          </button>
        )}
      </div>

      {/* Pattern Modules */}
      <div className="space-y-5">
        {activeTrack.patterns.map((pattern, pIdx) => (
          <section
            key={pIdx}
            className="rounded-3xl border border-slate-800 bg-slate-900/85 p-5 sm:p-6"
          >
            <div className="flex flex-col justify-between gap-3 border-b border-slate-800 pb-4 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <Lightbulb className="h-4 w-4" />
                  <span>{pattern.patternName}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {pattern.conceptNote}
                </p>
              </div>
              <div className="shrink-0 rounded-xl border border-violet-500/35 bg-violet-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-violet-200">
                {pattern.shortcutFormula}
              </div>
            </div>

            {/* 2 Guided Questions per Pattern */}
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {pattern.questions.map((q, qIdx) => {
                const chosen = selectedAnswers[q.id];
                const revealed = chosen !== undefined;

                return (
                  <div
                    key={q.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/75 p-4"
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between text-[11px] font-bold text-cyan-400">
                        <span>Example {qIdx + 1} of 2</span>
                        <span className="uppercase text-slate-400">{q.topic}</span>
                      </div>
                      <p className="whitespace-pre-line text-sm font-semibold text-white">
                        {q.question}
                      </p>

                      {q.code && (
                        <pre className="mt-2.5 overflow-x-auto rounded-xl border border-slate-800 bg-slate-900 p-3 font-mono text-xs text-cyan-200">
                          <code>{q.code}</code>
                        </pre>
                      )}

                      <div className="mt-3 grid gap-2">
                        {q.options.map((opt, oIdx) => {
                          const isSelected = chosen === opt;
                          const isRight = opt === q.answer;
                          let cls =
                            'border-slate-800 bg-slate-900/70 text-slate-200 hover:border-cyan-500/50';
                          if (revealed) {
                            if (isRight) {
                              cls =
                                'border-emerald-500 bg-emerald-500/15 text-emerald-200 animate-correct';
                            } else if (isSelected && !isRight) {
                              cls =
                                'border-rose-500 bg-rose-500/15 text-rose-200 animate-wrong';
                            } else {
                              cls = 'border-slate-800/50 bg-slate-900/30 text-slate-500';
                            }
                          }
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => handleSelectWarmup(q.id, opt, q.answer)}
                              className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${cls}`}
                            >
                              <span>{opt}</span>
                              {revealed && isRight && (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                              )}
                              {revealed && isSelected && !isRight && (
                                <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {revealed && q.explanation && (
                      <div className="mt-3 animate-pop-in rounded-xl border border-slate-800 bg-slate-900/90 p-3 text-xs leading-relaxed text-slate-300">
                        <strong className="text-cyan-400">Solution: </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
