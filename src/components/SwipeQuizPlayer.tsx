import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Code2,
  Flame,
  Grid,
  HelpCircle,
  Lightbulb,
  SkipForward,
  Sparkles,
  Volume2,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  Question,
  QuestionResponse,
  QuizAttempt,
  QuizMode,
  QuizPack,
  QuizSection,
} from '../types/quiz';
import { buildQuizAttempt, calculateQuestionXp } from '../utils/analytics';
import { sfx } from '../utils/sound';
import { DiagramRenderer } from './DiagramRenderer';

interface SwipeQuizPlayerProps {
  quiz: QuizPack;
  questions: Question[];
  sectionFilter: QuizSection | 'all';
  mode: QuizMode;
  soundEnabled: boolean;
  onComplete: (attempt: QuizAttempt) => void;
  onExit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const SwipeQuizPlayer: React.FC<SwipeQuizPlayerProps> = ({
  quiz,
  questions,
  sectionFilter,
  mode,
  soundEnabled,
  onComplete,
  onExit,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<'right' | 'left'>('right');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [markedReview, setMarkedReview] = useState<Record<string, boolean>>({});
  const [timePerQuestion, setTimePerQuestion] = useState<Record<string, number>>({});
  const [xpMap, setXpMap] = useState<Record<string, number>>({});
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [floatingXp, setFloatingXp] = useState<{ key: number; label: string; positive: boolean } | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [tricksOpen, setTricksOpen] = useState(false);
  const [userCodes, setUserCodes] = useState<Record<string, string>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});

  // Swipe gesture state
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  // Timers
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const totalBudgetSeconds = useMemo(
    () => Math.max(300, Math.round((questions.length / Math.max(1, quiz.questions.length)) * quiz.durationMinutes * 60)),
    [questions.length, quiz.durationMinutes, quiz.questions.length]
  );

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (currentQuestion) {
        setTimePerQuestion((prev) => ({
          ...prev,
          [currentQuestion.id]: (prev[currentQuestion.id] ?? 0) + 1,
        }));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [currentQuestion]);

  const finishQuiz = useCallback(() => {
    const responses: QuestionResponse[] = questions.map((q) => {
      const selected = answers[q.id] ?? null;
      const isCorrect = selected !== null && selected === q.answer;
      return {
        questionId: q.id,
        selectedOption: selected,
        isCorrect,
        timeSpentSeconds: timePerQuestion[q.id] ?? 0,
        markedForReview: Boolean(markedReview[q.id]),
        xpEarned: xpMap[q.id] ?? 0,
        userCode: userCodes[q.id],
      };
    });

    const attempt = buildQuizAttempt({
      quiz,
      questions,
      responses,
      sectionFilter,
      mode,
      maxStreak,
      totalTimeSeconds: elapsedSeconds,
    });

    sfx.victory(soundEnabled);
    if (attempt.accuracy >= 70) {
      confetti({ particleCount: 95, spread: 75, origin: { y: 0.6 } });
    }
    onComplete(attempt);
  }, [
    answers,
    elapsedSeconds,
    markedReview,
    maxStreak,
    mode,
    onComplete,
    questions,
    quiz,
    sectionFilter,
    soundEnabled,
    timePerQuestion,
    xpMap,
  ]);

  // Auto-submit in exam mode when timer runs out
  useEffect(() => {
    if (mode === 'exam' && elapsedSeconds >= totalBudgetSeconds) {
      finishQuiz();
    }
  }, [elapsedSeconds, finishQuiz, mode, totalBudgetSeconds]);

  const goToIndex = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= questions.length) return;
      setSlideDir(nextIdx >= currentIndex ? 'right' : 'left');
      setCurrentIndex(nextIdx);
      setDragX(0);
      sfx.swipe(soundEnabled);
    },
    [currentIndex, questions.length, soundEnabled]
  );

  const handleSelectOption = useCallback(
    (option: string) => {
      if (!currentQuestion) return;
      const alreadyAnswered = answers[currentQuestion.id] !== undefined;
      if (mode === 'practice' && alreadyAnswered) return; // Lock in practice mode after marking

      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: option }));

      const isCorrect = option === currentQuestion.answer;
      const spent = timePerQuestion[currentQuestion.id] ?? 5;

      if (mode === 'practice') {
        const nextStreak = isCorrect ? streak + 1 : 0;
        const nextMaxStreak = Math.max(maxStreak, nextStreak);
        const earned = calculateQuestionXp(isCorrect, nextStreak, spent);

        setStreak(nextStreak);
        setMaxStreak(nextMaxStreak);
        setSessionXp((prev) => prev + earned);
        setXpMap((prev) => ({ ...prev, [currentQuestion.id]: earned }));

        if (isCorrect) {
          sfx.correct(soundEnabled, nextStreak);
          setFloatingXp({
            key: Date.now(),
            label: nextStreak >= 3 ? `+${earned} XP 🔥 ${nextStreak}x` : `+${earned} XP`,
            positive: true,
          });
          if (nextStreak >= 3 && nextStreak % 3 === 0) {
            confetti({ particleCount: 45, spread: 55, origin: { y: 0.7 } });
          }
        } else {
          sfx.wrong(soundEnabled);
          setFloatingXp({
            key: Date.now(),
            label: '+10 XP • Keep Going!',
            positive: false,
          });
        }
      } else {
        sfx.select(soundEnabled);
        const earned = calculateQuestionXp(isCorrect, 1, spent);
        setXpMap((prev) => ({ ...prev, [currentQuestion.id]: earned }));
      }
    },
    [answers, currentQuestion, maxStreak, mode, soundEnabled, streak, timePerQuestion]
  );

  // Keyboard shortcuts: 1-4 options, left/right arrows, M to bookmark
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!currentQuestion) return;
      const activeTag = (document.activeElement?.tagName || '').toLowerCase();
      if (activeTag === 'textarea' || activeTag === 'input') return;
      if (e.key === 'ArrowRight') {
        if (currentIndex < questions.length - 1) goToIndex(currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) goToIndex(currentIndex - 1);
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (currentQuestion.options[idx]) {
          handleSelectOption(currentQuestion.options[idx]);
        }
      } else if (e.key.toLowerCase() === 'm') {
        setMarkedReview((prev) => ({ ...prev, [currentQuestion.id]: !prev[currentQuestion.id] }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, currentQuestion, goToIndex, handleSelectOption, questions.length]);

  const speakQuestion = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !currentQuestion) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `Question ${currentIndex + 1}, ${currentQuestion.topic}. ${currentQuestion.question}`
    );
    utterance.rate = 1.02;
    window.speechSynthesis.speak(utterance);
  };

  // Pointer drag-to-swipe handlers (avoid capturing button/code/textarea clicks)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('pre') || target.closest('textarea')) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy) * 0.8) {
      setDragX(dx);
    }
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragX < -90 && currentIndex < questions.length - 1) {
      goToIndex(currentIndex + 1);
    } else if (dragX > 90 && currentIndex > 0) {
      goToIndex(currentIndex - 1);
    } else {
      setDragX(0);
    }
    dragStartRef.current = null;
  };

  if (!currentQuestion) return null;

  const selectedOption = answers[currentQuestion.id] ?? null;
  const isPracticeRevealed = mode === 'practice' && selectedOption !== null;
  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);
  const displaySeconds = mode === 'exam' ? Math.max(0, totalBudgetSeconds - elapsedSeconds) : elapsedSeconds;
  const mins = String(Math.floor(displaySeconds / 60)).padStart(2, '0');
  const secs = String(displaySeconds % 60).padStart(2, '0');

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-6 sm:px-6">
      {/* Top Arena HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/85 px-4 py-3 backdrop-blur">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-rose-500/40 hover:text-rose-300"
          >
            Exit
          </button>
          <div>
            <div className="text-xs font-bold text-white">{quiz.title}</div>
            <div className="text-[11px] text-slate-400">
              {sectionFilter === 'core-cs'
                ? 'Core CS Fundamentals'
                : sectionFilter === 'aptitude-lr'
                ? 'Aptitude, Quant & LR'
                : sectionFilter === 'verbal'
                ? 'Verbal Ability'
                : sectionFilter === 'coding'
                ? 'Coding & Implementation'
                : 'Full Assessment'}{' '}
              • {mode === 'practice' ? 'Practice' : 'Timed Exam'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {mode === 'practice' && (
            <>
              <div className="flex items-center gap-1 rounded-xl border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-bold text-amber-300">
                <Flame className="h-3.5 w-3.5 text-amber-400" fill="currentColor" />
                <span>{streak}x</span>
              </div>
              <div className="flex items-center gap-1 rounded-xl border border-violet-500/30 bg-violet-500/15 px-2.5 py-1 text-xs font-bold text-violet-200">
                <Zap className="h-3.5 w-3.5 text-violet-400" fill="currentColor" />
                <span>{sessionXp} XP</span>
              </div>
            </>
          )}

          <div
            className={`flex items-center gap-1.5 rounded-xl border px-3 py-1 font-mono text-xs font-bold ${
              mode === 'exam' && displaySeconds < 120
                ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                : 'border-slate-700 bg-slate-950 text-cyan-300'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>
              {mins}:{secs}
            </span>
          </div>

          {quiz.tricks && (
            <button
              type="button"
              onClick={() => setTricksOpen((t) => !t)}
              className={`flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
                tricksOpen
                  ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                  : 'border-amber-500/35 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Tricks</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setPaletteOpen((p) => !p)}
            className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white"
          >
            <Grid className="h-3.5 w-3.5" />
            <span>
              {answeredCount}/{questions.length}
            </span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>
            Question <strong className="text-white">{currentIndex + 1}</strong> of {questions.length}
          </span>
          <span className="hidden text-[11px] text-slate-500 sm:inline">
            Tip: Swipe card left/right or use ← / → & keys 1–4
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Tricks Quick-Peek Drawer */}
      {tricksOpen && quiz.tricks && (
        <div className="animate-pop-in space-y-3 rounded-2xl border border-amber-500/35 bg-slate-900/95 p-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Lightbulb className="h-4 w-4" />
              {quiz.tricks.headline}
            </span>
            <button
              type="button"
              onClick={() => setTricksOpen(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {quiz.tricks.goldenRules.map((rule, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-800 bg-slate-950/80 p-2.5 text-xs text-slate-300"
              >
                {rule}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Question Palette Drawer */}
      {paletteOpen && (
        <div className="animate-pop-in rounded-2xl border border-slate-800 bg-slate-900/95 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Question Navigator
            </span>
            <button
              type="button"
              onClick={() => setPaletteOpen(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10 md:grid-cols-12">
            {questions.map((q, idx) => {
              const ans = answers[q.id];
              const isCurrent = idx === currentIndex;
              const isFlagged = markedReview[q.id];
              let cls = 'border-slate-700 bg-slate-950 text-slate-400';
              if (mode === 'practice' && ans !== undefined) {
                cls =
                  ans === q.answer
                    ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300'
                    : 'border-rose-500/50 bg-rose-500/20 text-rose-300';
              } else if (ans !== undefined) {
                cls = 'border-violet-500/50 bg-violet-500/25 text-violet-200';
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    goToIndex(idx);
                    setPaletteOpen(false);
                  }}
                  className={`relative rounded-lg border py-1.5 text-xs font-bold transition ${cls} ${
                    isCurrent ? 'ring-2 ring-cyan-400' : ''
                  }`}
                >
                  {idx + 1}
                  {isFlagged && (
                    <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-400" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Swipeable Question Card */}
      <div className="relative">
        {floatingXp && (
          <div
            key={floatingXp.key}
            className={`pointer-events-none absolute right-6 top-2 z-20 animate-float-xp rounded-full border px-3 py-1 text-xs font-extrabold shadow-lg ${
              floatingXp.positive
                ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                : 'border-amber-400/40 bg-amber-500/20 text-amber-300'
            }`}
          >
            {floatingXp.label}
          </div>
        )}

        {/* Swipe indicator overlays */}
        {Math.abs(dragX) > 35 && (
          <div
            className={`pointer-events-none absolute top-1/2 z-10 -translate-y-1/2 rounded-full border px-4 py-1.5 text-xs font-extrabold tracking-wider shadow-xl ${
              dragX < 0
                ? 'right-4 border-cyan-400/60 bg-cyan-500/20 text-cyan-200'
                : 'left-4 border-violet-400/60 bg-violet-500/20 text-violet-200'
            }`}
          >
            {dragX < 0 ? 'NEXT →' : '← PREV'}
          </div>
        )}

        <div
          key={currentQuestion.id}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{
            transform: `translateX(${dragX}px) rotate(${dragX * 0.025}deg)`,
            transition: isDragging ? 'none' : 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={`touch-pan-y select-none rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl shadow-black/40 sm:p-7 ${
            slideDir === 'right' ? 'animate-slide-right' : 'animate-slide-left'
          }`}
        >
          {/* Card Header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-cyan-500/30 bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-300">
                {currentQuestion.topic}
              </span>
              <span className="rounded-full border border-slate-700 bg-slate-950 px-2.5 py-1 text-[11px] font-semibold uppercase text-slate-400">
                {currentQuestion.section === 'core-cs'
                  ? 'Core CS'
                  : currentQuestion.section === 'aptitude-lr'
                  ? 'Aptitude & LR'
                  : currentQuestion.section === 'verbal'
                  ? 'Verbal'
                  : currentQuestion.section === 'coding'
                  ? 'Subjective Coding'
                  : 'Custom'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={speakQuestion}
                title="Read question aloud (Berribot Voice)"
                className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-300"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Speak</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setMarkedReview((prev) => ({
                    ...prev,
                    [currentQuestion.id]: !prev[currentQuestion.id],
                  }))
                }
                className={`flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
                  markedReview[currentQuestion.id]
                    ? 'border-amber-500/50 bg-amber-500/20 text-amber-300'
                    : 'border-slate-700 bg-slate-950 text-slate-400 hover:text-white'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {markedReview[currentQuestion.id] ? 'Flagged' : 'Flag'}
                </span>
              </button>
            </div>
          </div>

          {/* Question Text */}
          <h2 className="whitespace-pre-line text-base font-semibold leading-relaxed text-white sm:text-lg">
            {currentQuestion.question}
          </h2>

          {/* Interactive SVG Chart / Visual Pattern */}
          {currentQuestion.chart && (
            <div className="mt-4">
              <DiagramRenderer chart={currentQuestion.chart} />
            </div>
          )}

          {/* Code Block */}
          {currentQuestion.code && (
            <pre className="mt-4 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-cyan-200 sm:text-sm">
              <code>{currentQuestion.code}</code>
            </pre>
          )}

          {/* Subjective Coding Workspace */}
          {currentQuestion.questionType === 'coding' && (
            <div className="mt-4 space-y-3 rounded-2xl border border-indigo-500/30 bg-slate-950/85 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-indigo-300">
                  <Code2 className="h-4 w-4" />
                  Your Solution Scratchpad (Python / Pseudocode)
                </span>
                {currentQuestion.referenceSolution && (
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedSolutions((prev) => ({
                        ...prev,
                        [currentQuestion.id]: !prev[currentQuestion.id],
                      }))
                    }
                    className="rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-1 text-[11px] font-semibold text-cyan-300 transition hover:bg-cyan-500/25"
                  >
                    {revealedSolutions[currentQuestion.id]
                      ? 'Hide Reference Solution'
                      : 'Show Reference Solution'}
                  </button>
                )}
              </div>

              <textarea
                rows={7}
                value={userCodes[currentQuestion.id] ?? currentQuestion.code ?? ''}
                onChange={(e) =>
                  setUserCodes((prev) => ({
                    ...prev,
                    [currentQuestion.id]: e.target.value,
                  }))
                }
                placeholder="Write your implementation here, then verify against the reference solution and mark your readiness below..."
                className="w-full rounded-xl border border-slate-800 bg-slate-900 p-3 font-mono text-xs leading-relaxed text-emerald-200 placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
              />

              {revealedSolutions[currentQuestion.id] && currentQuestion.referenceSolution && (
                <div className="animate-pop-in space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    Optimal Reference Implementation
                  </div>
                  <pre className="overflow-x-auto rounded-xl border border-emerald-500/30 bg-slate-900 p-3 font-mono text-xs text-emerald-200">
                    <code>{currentQuestion.referenceSolution}</code>
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* Options with Marking Animations */}
          <div className="mt-6 grid gap-3">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === opt;
              const isCorrectOption = opt === currentQuestion.answer;

              let cardCls =
                'border-slate-800 bg-slate-950/75 text-slate-200 hover:border-violet-500/50 hover:bg-slate-900';
              let badgeCls = 'border-slate-700 bg-slate-900 text-slate-400';
              let animCls = '';

              if (isPracticeRevealed) {
                if (isCorrectOption) {
                  cardCls =
                    'border-emerald-500 bg-emerald-500/15 text-emerald-100 shadow-lg shadow-emerald-500/15';
                  badgeCls = 'border-emerald-400 bg-emerald-500 text-slate-950';
                  if (isSelected) animCls = 'animate-correct';
                } else if (isSelected && !isCorrectOption) {
                  cardCls =
                    'border-rose-500 bg-rose-500/15 text-rose-100 shadow-lg shadow-rose-500/15';
                  badgeCls = 'border-rose-400 bg-rose-500 text-white';
                  animCls = 'animate-wrong';
                } else {
                  cardCls = 'border-slate-800/60 bg-slate-950/40 text-slate-500';
                }
              } else if (isSelected) {
                cardCls =
                  'border-violet-500 bg-violet-500/20 text-white shadow-lg shadow-violet-500/20';
                badgeCls = 'border-violet-400 bg-violet-500 text-white';
                animCls = 'animate-mark-pulse';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(opt)}
                  className={`group flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 active:scale-[0.99] sm:p-4 ${cardCls} ${animCls}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-extrabold transition-colors ${badgeCls}`}
                    >
                      {OPTION_LETTERS[idx] ?? idx + 1}
                    </span>
                    <span className="text-sm font-medium leading-snug sm:text-[15px]">{opt}</span>
                  </div>

                  {isPracticeRevealed && isCorrectOption && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 animate-check-draw text-emerald-400" />
                  )}
                  {isPracticeRevealed && isSelected && !isCorrectOption && (
                    <XCircle className="h-5 w-5 shrink-0 animate-check-draw text-rose-400" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Practice Mode Instant Explanation */}
          {isPracticeRevealed && (
            <div className="mt-5 animate-pop-in rounded-2xl border border-slate-700/80 bg-slate-950/90 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
                <HelpCircle className="h-4 w-4" />
                <span>Explanation</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {currentQuestion.explanation ||
                  `The correct answer is "${currentQuestion.answer}".`}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => goToIndex(currentIndex - 1)}
          className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-slate-700 hover:text-white disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Previous</span>
        </button>

        <div className="flex items-center gap-2.5">
          {currentIndex < questions.length - 1 ? (
            <>
              <button
                type="button"
                onClick={() => goToIndex(currentIndex + 1)}
                className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:text-white"
              >
                <SkipForward className="h-3.5 w-3.5" />
                <span>{selectedOption ? 'Next Card' : 'Skip'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={finishQuiz}
                className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25"
              >
                Finish Early
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={finishQuiz}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:from-emerald-400 hover:to-cyan-400"
            >
              <Sparkles className="h-4 w-4" />
              <span>Submit & View Results</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
