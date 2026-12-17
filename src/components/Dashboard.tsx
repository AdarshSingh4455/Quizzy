import React, { useState } from 'react';
import {
  Bot,
  Brain,
  Calculator,
  Clock,
  Code2,
  Cpu,
  FileJson,
  Flame,
  GraduationCap,
  Layers,
  Lightbulb,
  Play,
  Sparkles,
  Target,
  Trash2,
  Trophy,
  Upload,
} from 'lucide-react';
import { QuizMode, QuizPack, QuizSection, UserProfile } from '../types/quiz';

interface DashboardProps {
  mockQuizzes: QuizPack[];
  practiceQuizzes: QuizPack[];
  customQuizzes: QuizPack[];
  profile: UserProfile;
  onStartQuiz: (quiz: QuizPack, section: QuizSection | 'all', mode: QuizMode) => void;
  onOpenUpload: () => void;
  onDeleteCustomQuiz: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  mockQuizzes,
  practiceQuizzes,
  customQuizzes,
  profile,
  onStartQuiz,
  onOpenUpload,
  onDeleteCustomQuiz,
}) => {
  const [selectedMode, setSelectedMode] = useState<QuizMode>('practice');
  const [sectionSelections, setSectionSelections] = useState<Record<string, QuizSection | 'all'>>({
    'hcl-mock-test': 'core-cs',
    'hcl-expected-2026': 'all',
    'hcl-berribot-mock': 'all',
    'sd-freshers-mock': 'all',
    'cs-objective-mock': 'all',
  });

  const overallAccuracy =
    profile.totalAnswered > 0
      ? Math.round((profile.totalCorrect / profile.totalAnswered) * 100)
      : 0;

  const getCategoryTheme = (quiz: QuizPack) => {
    switch (quiz.category) {
      case 'hcl-mock':
        return {
          gradient: 'from-violet-600/20 via-fuchsia-600/10 to-slate-900',
          border: 'border-violet-500/35 hover:border-violet-400/70',
          badge: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
          button: 'from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 shadow-violet-600/25',
          icon: <Layers className="h-5 w-5 text-violet-400" />,
        };
      case 'hcl-expected':
        return {
          gradient: 'from-cyan-600/20 via-sky-600/10 to-slate-900',
          border: 'border-cyan-500/35 hover:border-cyan-400/70',
          badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
          button: 'from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-cyan-600/25',
          icon: <Target className="h-5 w-5 text-cyan-400" />,
        };
      case 'berribot':
        return {
          gradient: 'from-emerald-600/20 via-teal-600/10 to-slate-900',
          border: 'border-emerald-500/35 hover:border-emerald-400/70',
          badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
          button: 'from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-600/25',
          icon: <Bot className="h-5 w-5 text-emerald-400" />,
        };
      case 'sd-freshers':
        return {
          gradient: 'from-indigo-600/20 via-violet-600/10 to-slate-900',
          border: 'border-indigo-500/35 hover:border-indigo-400/70',
          badge: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
          button: 'from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-indigo-600/25',
          icon: <GraduationCap className="h-5 w-5 text-indigo-400" />,
        };
      case 'cs-objective':
        return {
          gradient: 'from-rose-600/20 via-pink-600/10 to-slate-900',
          border: 'border-rose-500/35 hover:border-rose-400/70',
          badge: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
          button: 'from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 shadow-rose-600/25',
          icon: <Cpu className="h-5 w-5 text-rose-400" />,
        };
      case 'practice-set':
        return {
          gradient: 'from-amber-500/15 via-cyan-600/10 to-slate-900',
          border: 'border-amber-500/30 hover:border-cyan-400/60',
          badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
          button: 'from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 shadow-amber-500/20',
          icon: <Lightbulb className="h-5 w-5 text-amber-400" />,
        };
      default:
        return {
          gradient: 'from-amber-600/20 via-orange-600/10 to-slate-900',
          border: 'border-amber-500/35 hover:border-amber-400/70',
          badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
          button: 'from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 shadow-amber-600/25',
          icon: <FileJson className="h-5 w-5 text-amber-400" />,
        };
    }
  };

  const countForSection = (quiz: QuizPack, sec: QuizSection | 'all') =>
    sec === 'all' ? quiz.questions.length : quiz.questions.filter((q) => q.section === sec).length;

  const sectionLabel = (sec: QuizSection) => {
    if (sec === 'core-cs') return 'Core CS Fundamentals';
    if (sec === 'aptitude-lr') return 'Aptitude, Quant & LR';
    if (sec === 'verbal') return 'Verbal Ability';
    if (sec === 'coding') return 'Coding / Subjective';
    return 'Custom';
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900/95 to-violet-950/40 p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Gamified Placement Mocks, Topic Trick Playbooks & Custom Studio</span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Master Assessments with{' '}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Tricks, Swipes & Live Analytics
              </span>
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Attempt full HCL, SD Freshers (MCQ + Subjective Coding), and CS Technical Mock Tests,
              learn speed shortcuts on dedicated Trick Pages before every Practice Set, or upload your
              own JSON/CSV resource.
            </p>
          </div>

          {/* Mini Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:w-96">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3.5 text-center">
              <Trophy className="mx-auto mb-1 h-5 w-5 text-amber-400" />
              <div className="font-display text-xl font-bold text-white">{profile.xp}</div>
              <div className="text-[11px] font-medium text-slate-400">Total XP</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3.5 text-center">
              <Target className="mx-auto mb-1 h-5 w-5 text-cyan-400" />
              <div className="font-display text-xl font-bold text-white">{overallAccuracy}%</div>
              <div className="text-[11px] font-medium text-slate-400">Accuracy</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3.5 text-center">
              <Flame className="mx-auto mb-1 h-5 w-5 text-rose-400" />
              <div className="font-display text-xl font-bold text-white">{profile.quizzesCompleted}</div>
              <div className="text-[11px] font-medium text-slate-400">Tests Done</div>
            </div>
          </div>
        </div>

        {/* Mode Selector Bar */}
        <div className="relative mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Quiz Mode:
            </span>
            <button
              type="button"
              onClick={() => setSelectedMode('practice')}
              className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                selectedMode === 'practice'
                  ? 'border-violet-500 bg-violet-500/20 text-violet-200 shadow-sm shadow-violet-500/20'
                  : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-white'
              }`}
            >
              <Brain className="h-3.5 w-3.5" />
              <span>Gamified Practice (Instant Feedback & XP)</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedMode('exam')}
              className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                selectedMode === 'exam'
                  ? 'border-cyan-500 bg-cyan-500/20 text-cyan-200 shadow-sm shadow-cyan-500/20'
                  : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-white'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>Timed Assessment (Submit at End)</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenUpload}
            className="flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/25"
          >
            <Upload className="h-4 w-4" />
            <span>Upload Your JSON / CSV Quiz</span>
          </button>
        </div>
      </section>

      {/* SECTION 1: MOCK TESTS */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              Mock Test Arena (HCL, SD Freshers Subjective & CS Objectives)
            </h2>
            <p className="text-xs text-slate-400 sm:text-sm">
              Full recruitment-style mock exams. Multi-section mocks let you target Core CS,
              Aptitude/LR, Verbal, Coding, or the complete test.
            </p>
          </div>
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-bold text-violet-300">
            {mockQuizzes.length} Mock Tests
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {mockQuizzes.map((quiz) => {
            const theme = getCategoryTheme(quiz);
            const activeSection = sectionSelections[quiz.id] ?? 'all';
            const selectedCount = countForSection(quiz, activeSection);

            return (
              <article
                key={quiz.id}
                className={`flex flex-col justify-between rounded-3xl border bg-gradient-to-b p-6 transition-all duration-300 ${theme.gradient} ${theme.border}`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-950/80">
                      {theme.icon}
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-bold tracking-wide ${theme.badge}`}
                    >
                      {quiz.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{quiz.title}</h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-400">{quiz.subtitle}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                      {quiz.description}
                    </p>
                  </div>

                  {/* Section Selector */}
                  {quiz.sections.length > 1 && (
                    <div className="space-y-2 rounded-2xl border border-slate-800/90 bg-slate-950/70 p-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Choose Assessment Track
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        {quiz.sections.map((sec) => {
                          const cnt = countForSection(quiz, sec);
                          if (cnt === 0) return null;
                          return (
                            <button
                              key={sec}
                              type="button"
                              onClick={() =>
                                setSectionSelections((prev) => ({ ...prev, [quiz.id]: sec }))
                              }
                              className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${
                                activeSection === sec
                                  ? 'bg-violet-600/25 text-violet-200 ring-1 ring-violet-500/50'
                                  : 'bg-slate-900/70 text-slate-400 hover:text-white'
                              }`}
                            >
                              <span className="flex items-center gap-1.5">
                                {sec === 'core-cs' || sec === 'coding' ? (
                                  <Code2 className="h-3.5 w-3.5" />
                                ) : (
                                  <Calculator className="h-3.5 w-3.5" />
                                )}
                                {sectionLabel(sec)}
                              </span>
                              <span className="font-mono text-[11px]">{cnt} Qs</span>
                            </button>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() =>
                            setSectionSelections((prev) => ({ ...prev, [quiz.id]: 'all' }))
                          }
                          className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${
                            activeSection === 'all'
                              ? 'bg-emerald-600/25 text-emerald-200 ring-1 ring-emerald-500/50'
                              : 'bg-slate-900/70 text-slate-400 hover:text-white'
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            <Layers className="h-3.5 w-3.5" />
                            Combined Full Mock
                          </span>
                          <span className="font-mono text-[11px]">{quiz.questions.length} Qs</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onStartQuiz(quiz, activeSection, selectedMode)}
                  className={`mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r px-4 py-3 text-sm font-bold text-white shadow-lg transition-all active:scale-[0.98] ${theme.button}`}
                >
                  <Play className="h-4 w-4" fill="currentColor" />
                  <span>
                    Start {selectedCount} Qs ({selectedMode === 'practice' ? 'Practice' : 'Exam'})
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: TOPIC PRACTICE SETS WITH TRICK PLAYBOOKS */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              Topic Practice Sets & Shortcut Trick Playbooks
            </h2>
            <p className="text-xs text-slate-400 sm:text-sm">
              Every practice set opens a dedicated Trick Page first so you review valid formulas &
              solving shortcuts before attempting the questions.
            </p>
          </div>
          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300">
            {practiceQuizzes.length} Practice Sets
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {practiceQuizzes.map((quiz) => {
            const theme = getCategoryTheme(quiz);
            return (
              <article
                key={quiz.id}
                className={`flex flex-col justify-between rounded-3xl border bg-gradient-to-b p-5 transition-all duration-300 ${theme.gradient} ${theme.border}`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-950/80">
                      {theme.icon}
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
                        TRICKS INCLUDED
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${theme.badge}`}
                      >
                        {quiz.badge}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{quiz.title}</h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-400">{quiz.subtitle}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {quiz.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onStartQuiz(quiz, 'all', selectedMode)}
                  className={`mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg transition-all active:scale-[0.98] ${theme.button}`}
                >
                  <Lightbulb className="h-4 w-4" />
                  <span>View Tricks & Practice ({quiz.questions.length} Qs)</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: CUSTOM UPLOADED QUIZZES */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              Your Uploaded Resource Quizzes
            </h2>
            <p className="text-xs text-slate-400">
              Upload any JSON or CSV question bank to generate instant gamified practice tests.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenUpload}
            className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-500/50 hover:text-cyan-300"
          >
            + New Upload
          </button>
        </div>

        {customQuizzes.length === 0 ? (
          <div
            onClick={onOpenUpload}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onOpenUpload()}
            className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-slate-700/80 bg-slate-900/40 px-6 py-10 text-center transition hover:border-cyan-500/50 hover:bg-slate-900/70"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
              <Upload className="h-6 w-6" />
            </div>
            <h3 className="font-display text-base font-semibold text-white">
              No Custom Quizzes Yet — Drop JSON or CSV Here
            </h3>
            <p className="mt-1 max-w-md text-xs text-slate-400">
              Supports standard MCQ JSON/CSV or even simple Question + Answer pairs (we auto-build
              plausible options if missing!).
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {customQuizzes.map((quiz) => {
              const theme = getCategoryTheme(quiz);
              return (
                <article
                  key={quiz.id}
                  className={`flex flex-col justify-between rounded-3xl border bg-gradient-to-b p-5 transition-all ${theme.gradient} ${theme.border}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${theme.badge}`}
                      >
                        {quiz.badge}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteCustomQuiz(quiz.id)}
                        title="Delete custom quiz"
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-rose-500/15 hover:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-white">{quiz.title}</h3>
                    <p className="mt-1 text-xs text-slate-400">{quiz.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartQuiz(quiz, 'all', selectedMode)}
                    className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r px-4 py-2.5 text-xs font-bold text-white shadow-lg transition active:scale-[0.98] ${theme.button}`}
                  >
                    <Play className="h-3.5 w-3.5" fill="currentColor" />
                    <span>Launch ({quiz.questions.length} Qs)</span>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
