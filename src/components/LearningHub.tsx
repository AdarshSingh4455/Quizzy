import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Brain,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Folder,
  FolderOpen,
  Lightbulb,
  Play,
  RotateCcw,
  Search,
  Shapes,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { LEARN_CATEGORIES } from '../data/learningSets';
import { fetchRemoteLearnCatalog, syncLearnAnswerToSupabase } from '../services/quizSync';
import {
  LearnCategory,
  LearnSet,
  LearnSubCategory,
  QuizMode,
  QuizPack,
  QuizSection,
} from '../types/quiz';
import { sfx } from '../utils/sound';
import { DiagramRenderer } from './DiagramRenderer';

interface LearningHubProps {
  soundEnabled: boolean;
  onStartAsQuiz: (quiz: QuizPack, section: QuizSection | 'all', mode: QuizMode) => void;
  onGoToPracticeSets: () => void;
}

const ACCENT_STYLES: Record<
  LearnCategory['accentColor'],
  { border: string; bg: string; badge: string; icon: string }
> = {
  amber: {
    border: 'border-amber-500/35 hover:border-amber-400/70',
    bg: 'from-amber-500/15 via-slate-900 to-slate-900',
    badge: 'border-amber-500/35 bg-amber-500/15 text-amber-300',
    icon: 'text-amber-400',
  },
  cyan: {
    border: 'border-cyan-500/35 hover:border-cyan-400/70',
    bg: 'from-cyan-500/15 via-slate-900 to-slate-900',
    badge: 'border-cyan-500/35 bg-cyan-500/15 text-cyan-300',
    icon: 'text-cyan-400',
  },
  emerald: {
    border: 'border-emerald-500/35 hover:border-emerald-400/70',
    bg: 'from-emerald-500/15 via-slate-900 to-slate-900',
    badge: 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300',
    icon: 'text-emerald-400',
  },
  violet: {
    border: 'border-violet-500/35 hover:border-violet-400/70',
    bg: 'from-violet-500/15 via-slate-900 to-slate-900',
    badge: 'border-violet-500/35 bg-violet-500/15 text-violet-300',
    icon: 'text-violet-400',
  },
  fuchsia: {
    border: 'border-fuchsia-500/35 hover:border-fuchsia-400/70',
    bg: 'from-fuchsia-500/15 via-slate-900 to-slate-900',
    badge: 'border-fuchsia-500/35 bg-fuchsia-500/15 text-fuchsia-300',
    icon: 'text-fuchsia-400',
  },
  rose: {
    border: 'border-rose-500/35 hover:border-rose-400/70',
    bg: 'from-rose-500/15 via-slate-900 to-slate-900',
    badge: 'border-rose-500/35 bg-rose-500/15 text-rose-300',
    icon: 'text-rose-400',
  },
  indigo: {
    border: 'border-indigo-500/35 hover:border-indigo-400/70',
    bg: 'from-indigo-500/15 via-slate-900 to-slate-900',
    badge: 'border-indigo-500/35 bg-indigo-500/15 text-indigo-300',
    icon: 'text-indigo-400',
  },
};

function renderCategoryIcon(iconName: LearnCategory['iconName'], className: string) {
  switch (iconName) {
    case 'calculator':
      return <Calculator className={className} />;
    case 'bar-chart':
      return <BarChart3 className={className} />;
    case 'book-open':
      return <BookOpen className={className} />;
    case 'brain':
      return <Brain className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'shapes':
      return <Shapes className={className} />;
    default:
      return <Cpu className={className} />;
  }
}

export const LearningHub: React.FC<LearningHubProps> = ({
  soundEnabled,
  onStartAsQuiz,
  onGoToPracticeSets,
}) => {
  const [categories, setCategories] = useState<LearnCategory[]>(LEARN_CATEGORIES);
  const [selectedCatId, setSelectedCatId] = useState<string | null>(null);
  const [selectedSubId, setSelectedSubId] = useState<string | null>(null);
  const [selectedSetIndex, setSelectedSetIndex] = useState<number>(0);
  const [topicFilter, setTopicFilter] = useState<string>('');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    let active = true;
    fetchRemoteLearnCatalog()
      .then((remote) => {
        if (active && remote && remote.length > 0) {
          setCategories(remote);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const activeCategory: LearnCategory | null = useMemo(
    () => categories.find((c) => c.id === selectedCatId) ?? null,
    [categories, selectedCatId]
  );

  const activeSubCategory: LearnSubCategory | null = useMemo(
    () => activeCategory?.subcategories.find((s) => s.id === selectedSubId) ?? null,
    [activeCategory, selectedSubId]
  );

  const activeSet: LearnSet | null = useMemo(() => {
    if (!activeSubCategory || activeSubCategory.sets.length === 0) return null;
    return activeSubCategory.sets[selectedSetIndex] ?? activeSubCategory.sets[0];
  }, [activeSubCategory, selectedSetIndex]);

  const filteredSubCategories = useMemo(() => {
    if (!activeCategory) return [];
    const query = topicFilter.trim().toLowerCase();
    if (!query) return activeCategory.subcategories;
    return activeCategory.subcategories.filter(
      (s) =>
        s.title.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query)
    );
  }, [activeCategory, topicFilter]);

  const setStats = useMemo(() => {
    if (!activeSet) return { answered: 0, correct: 0, total: 0 };
    let answered = 0;
    let correct = 0;
    for (const q of activeSet.questions) {
      const sel = selectedAnswers[q.id];
      if (sel !== undefined) {
        answered++;
        if (sel === q.answer) correct++;
      }
    }
    return { answered, correct, total: activeSet.questions.length };
  }, [activeSet, selectedAnswers]);

  const handleSelectOption = (qId: string, option: string, correctAns: string) => {
    if (selectedAnswers[qId] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: option }));
    const isCorrect = option === correctAns;
    if (isCorrect) {
      sfx.correct(soundEnabled, 2);
    } else {
      sfx.wrong(soundEnabled);
    }
    if (activeSet) {
      syncLearnAnswerToSupabase(activeSet.id, qId, option, isCorrect).catch(() => {});
    }
  };

  const resetSetProgress = () => {
    if (!activeSet) return;
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      for (const q of activeSet.questions) {
        delete next[q.id];
      }
      return next;
    });
  };

  const launchSetSwipeMode = () => {
    if (!activeCategory || !activeSubCategory || !activeSet) return;
    const pack: QuizPack = {
      id: activeSet.id,
      title: activeSet.title,
      subtitle: `${activeCategory.title} • ${activeSubCategory.title}`,
      category: 'learning-set',
      badge: `LEARN • ${activeSet.questions.length} Qs`,
      description: activeSet.directions,
      durationMinutes: activeSet.durationMinutes,
      sections: [activeCategory.section],
      questions: activeSet.questions.map((q, idx) => ({ ...q, question_number: idx + 1 })),
      tricks: {
        headline: `${activeSubCategory.title} — Quick Playbook`,
        summary: activeSet.conceptNote,
        goldenRules: [activeSet.directions],
        tricks: [
          {
            title: 'Core Shortcut',
            formula: activeSet.shortcutFormula,
            rule: activeSet.conceptNote,
            example: activeSet.questions[0]?.explanation ?? '',
          },
        ],
      },
    };
    onStartAsQuiz(pack, 'all', 'practice');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Top Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/35 p-6 sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-300">
              <FolderOpen className="h-3.5 w-3.5" />
              <span>Structured Topic Folders • Up to 5 Sets × 10–20 Qs</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Learn by Category & Topic Folders
            </h1>
            <p className="text-sm leading-relaxed text-slate-300">
              Pick a category folder below, open any sub-topic, study the shortcut formula, and
              solve guided sets (distinct from mixed Practice Sets).
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToPracticeSets}
            className="flex items-center gap-2 self-start rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-violet-500/50 hover:text-white lg:self-center"
          >
            <span>Go to Mixed Practice Tab</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Breadcrumb Navigation */}
      <nav className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-300">
        <button
          type="button"
          onClick={() => {
            setSelectedCatId(null);
            setSelectedSubId(null);
            setSelectedSetIndex(0);
            setTopicFilter('');
          }}
          className={`transition hover:text-white ${!activeCategory ? 'text-cyan-300' : 'text-slate-400'}`}
        >
          Learn Categories
        </button>

        {activeCategory && (
          <>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
            <button
              type="button"
              onClick={() => {
                setSelectedSubId(null);
                setSelectedSetIndex(0);
              }}
              className={`transition hover:text-white ${
                !activeSubCategory ? 'text-cyan-300' : 'text-slate-400'
              }`}
            >
              {activeCategory.title}
            </button>
          </>
        )}

        {activeSubCategory && (
          <>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
            <span className="text-cyan-300">{activeSubCategory.title}</span>
          </>
        )}

        {activeSet && (
          <>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
            <span className="text-emerald-300">Set {activeSet.setNumber}</span>
          </>
        )}
      </nav>

      {/* LEVEL 1: Category Folder Cards */}
      {!activeCategory && (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const theme = ACCENT_STYLES[cat.accentColor];
            const totalSets = cat.subcategories.reduce((acc, s) => acc + s.sets.length, 0);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCatId(cat.id);
                  setSelectedSubId(null);
                  setSelectedSetIndex(0);
                  setTopicFilter('');
                }}
                className={`group flex flex-col justify-between rounded-3xl border bg-gradient-to-br p-5 text-left transition-all hover:-translate-y-0.5 ${theme.border} ${theme.bg}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-950/70">
                      {renderCategoryIcon(cat.iconName, `h-5 w-5 ${theme.icon}`)}
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${theme.badge}`}
                    >
                      {cat.badge}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-lg font-bold text-white group-hover:text-cyan-200">
                    {cat.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs font-semibold text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Folder className="h-3.5 w-3.5 text-amber-400" />
                    {cat.subcategories.length} Topics • {totalSets} Sets
                  </span>
                  <span className="flex items-center gap-1 text-cyan-300 group-hover:translate-x-0.5 transition-transform">
                    Open <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </section>
      )}

      {/* LEVEL 2: Sub-Category Topic Folders inside Selected Category */}
      {activeCategory && !activeSubCategory && (
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setSelectedCatId(null)}
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Categories
            </button>

            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                placeholder={`Filter ${activeCategory.title} topics...`}
                className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-cyan-500/60 focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSubCategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  setSelectedSubId(sub.id);
                  setSelectedSetIndex(0);
                }}
                className="group flex items-start gap-3.5 rounded-2xl border border-slate-800 bg-slate-900/85 p-4 text-left transition-all hover:border-cyan-500/50 hover:bg-slate-900"
              >
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                  <Folder className="h-5 w-5" fill="currentColor" fillOpacity={0.2} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate font-display text-sm font-bold text-white group-hover:text-cyan-300">
                      {sub.title}
                    </h3>
                    <span className="shrink-0 rounded-full border border-slate-700 bg-slate-950 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
                      {sub.sets.length} {sub.sets.length === 1 ? 'Set' : 'Sets'}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">{sub.description}</p>
                </div>
              </button>
            ))}
          </div>

          {filteredSubCategories.length === 0 && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-sm text-slate-400">
              No sub-categories match "{topicFilter}".
            </div>
          )}
        </section>
      )}

      {/* LEVEL 3: Learning Sets (Max 5) + Questions (10–20 Qs) */}
      {activeCategory && activeSubCategory && activeSet && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedSubId(null);
                setSelectedSetIndex(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to {activeCategory.title} Topics
            </button>

            <button
              type="button"
              onClick={launchSetSwipeMode}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-cyan-500/20 transition hover:from-cyan-400 hover:to-violet-500 sm:text-sm"
            >
              <Play className="h-4 w-4" fill="currentColor" />
              <span>Play Set {activeSet.setNumber} in Swipe Mode ({activeSet.questions.length} Qs)</span>
            </button>
          </div>

          {/* Set Switcher (Max 5 Sets) */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-4">
            <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              Learning Sets in {activeSubCategory.title} ({activeSubCategory.sets.length}/5)
            </div>
            <div className="flex flex-wrap gap-2">
              {activeSubCategory.sets.map((s, idx) => {
                const isSelected = idx === selectedSetIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedSetIndex(idx)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                      isSelected
                        ? 'border-emerald-400/70 bg-emerald-500/15 text-emerald-300'
                        : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    Set {s.setNumber}: {s.title.split('—')[1]?.trim() || s.title} ({s.questions.length} Qs)
                  </button>
                );
              })}
            </div>
          </div>

          {/* Directions to Solve + Shortcut Formula */}
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  <Lightbulb className="h-4 w-4" />
                  <span>Directions to Solve • {activeSet.title}</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {activeSet.directions}
                </p>
              </div>
              <div className="shrink-0 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-amber-300">
                {activeSet.shortcutFormula}
              </div>
            </div>
          </div>

          {/* Set Progress Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 px-5 py-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span className="text-slate-300">
                Set Progress:{' '}
                <strong className="text-white">
                  {setStats.answered}/{setStats.total}
                </strong>{' '}
                attempted • <strong className="text-emerald-400">{setStats.correct} correct</strong>
              </span>
            </div>
            {setStats.answered > 0 && (
              <button
                type="button"
                onClick={resetSetProgress}
                className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Set</span>
              </button>
            )}
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            {activeSet.questions.map((qItem, idx) => {
              const picked = selectedAnswers[qItem.id];
              const isAnswered = picked !== undefined;
              return (
                <div
                  key={qItem.id}
                  className="rounded-3xl border border-slate-800 bg-slate-900/85 p-5 sm:p-6"
                >
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/15 px-2.5 py-0.5 font-bold text-cyan-300">
                      Question {idx + 1} of {activeSet.questions.length}
                    </span>
                    <span className="uppercase text-slate-500">{qItem.difficulty ?? 'easy'}</span>
                  </div>

                  {qItem.chart && <DiagramRenderer chart={qItem.chart} />}

                  <p className="text-sm font-semibold leading-relaxed text-white sm:text-base">
                    {qItem.question}
                  </p>

                  {qItem.code && (
                    <pre className="mt-3 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs text-cyan-200">
                      <code>{qItem.code}</code>
                    </pre>
                  )}

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {qItem.options.map((opt, oIdx) => {
                      const isPicked = picked === opt;
                      const isRight = opt === qItem.answer;
                      let cls =
                        'border-slate-800 bg-slate-950/70 text-slate-200 hover:border-cyan-500/50';
                      if (isAnswered) {
                        if (isRight) {
                          cls = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                        } else if (isPicked) {
                          cls = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                        } else {
                          cls = 'border-slate-800/60 bg-slate-950/40 text-slate-500';
                        }
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(qItem.id, opt, qItem.answer)}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition sm:text-sm ${cls}`}
                        >
                          <span>
                            <strong className="mr-2 text-slate-400">
                              {String.fromCharCode(65 + oIdx)}.
                            </strong>
                            {opt}
                          </span>
                          {isAnswered && isRight && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                          )}
                          {isAnswered && isPicked && !isRight && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && qItem.explanation && (
                    <div className="mt-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs leading-relaxed text-emerald-100">
                      <strong className="text-emerald-300">Explanation: </strong>
                      {qItem.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
