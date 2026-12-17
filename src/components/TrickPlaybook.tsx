import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { QuizMode, QuizPack } from '../types/quiz';

interface TrickPlaybookProps {
  quiz: QuizPack;
  mode: QuizMode;
  onStartNow: () => void;
  onBack: () => void;
}

export const TrickPlaybook: React.FC<TrickPlaybookProps> = ({
  quiz,
  mode,
  onStartNow,
  onBack,
}) => {
  const tricks = quiz.tricks;
  if (!tricks) return null;

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-300 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Arena</span>
        </button>

        <button
          type="button"
          onClick={onStartNow}
          className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-6 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-violet-600/25 transition hover:scale-[1.02] active:scale-[0.98]"
        >
          <Play className="h-4 w-4" fill="currentColor" />
          <span>
            Start {quiz.questions.length} Qs ({mode === 'practice' ? 'Practice' : 'Timed Exam'})
          </span>
        </button>
      </div>

      {/* Playbook Hero */}
      <section className="animate-pop-in relative overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950/45 p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="relative space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300">
            <Lightbulb className="h-3.5 w-3.5" />
            <span>Pre-Practice Trick Playbook • Read Before Solving</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {tricks.headline}
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-300">{tricks.summary}</p>
        </div>
      </section>

      {/* Golden Rules */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/85 p-6">
        <div className="mb-4 flex items-center gap-2">
          <Zap className="h-5 w-5 text-amber-400" fill="currentColor" />
          <h2 className="font-display text-lg font-bold text-white">
            4 Golden Rules for Speed & Accuracy
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {tricks.goldenRules.map((rule, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 rounded-2xl border border-slate-800 bg-slate-950/75 p-4 text-xs leading-relaxed text-slate-200 sm:text-sm"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Core Trick Cards */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-cyan-400" />
          <h2 className="font-display text-lg font-bold text-white">
            Must-Know Shortcut Patterns
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {tricks.tricks.map((item, idx) => (
            <article
              key={idx}
              className="flex flex-col justify-between rounded-3xl border border-cyan-500/25 bg-gradient-to-b from-slate-900 to-slate-950 p-5"
            >
              <div className="space-y-3">
                <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                {item.formula && (
                  <div className="rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-2 font-mono text-xs font-semibold text-violet-200">
                    {item.formula}
                  </div>
                )}
                <p className="text-xs leading-relaxed text-slate-300">{item.rule}</p>
              </div>
              <div className="mt-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs leading-relaxed text-emerald-200">
                <span className="font-bold text-emerald-300">Example: </span>
                {item.example}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Launch Bar */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-5 sm:flex-row">
        <div className="flex items-center gap-2.5 text-xs text-slate-300 sm:text-sm">
          <Sparkles className="h-4 w-4 text-cyan-400" />
          <span>
            Ready to test these tricks on <strong className="text-white">{quiz.title}</strong> (
            {quiz.questions.length} questions)?
          </span>
        </div>
        <button
          type="button"
          onClick={onStartNow}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-7 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:from-emerald-400 hover:to-cyan-400 sm:w-auto"
        >
          <Play className="h-4 w-4" fill="currentColor" />
          <span>Got the Tricks — Launch Quiz!</span>
        </button>
      </div>
    </div>
  );
};
