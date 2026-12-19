import React, { useMemo } from 'react';
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  Clock,
  Flame,
  History,
  PieChart,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Upload,
  Zap,
} from 'lucide-react';
import { QuizAttempt, UserProfile } from '../types/quiz';
import { calculateLevelFromXp } from '../utils/analytics';
import { getEffectiveDailyStreak, toLocalDateKey } from '../utils/storage';

interface AnalyticsDashboardProps {
  profile: UserProfile;
  attempts: QuizAttempt[];
  onInspectAttempt: (attempt: QuizAttempt) => void;
  onGoToArena: () => void;
  onNavigate?: (tab: 'mock' | 'practice' | 'learn' | 'upload' | 'history') => void;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  profile,
  attempts,
  onInspectAttempt,
  onGoToArena,
  onNavigate,
}) => {
  const levelInfo = calculateLevelFromXp(profile.xp);
  const dailyStreak = getEffectiveDailyStreak(profile);
  const overallAccuracy =
    profile.totalAnswered > 0
      ? Math.round((profile.totalCorrect / profile.totalAnswered) * 100)
      : 0;

  const chronologicalAttempts = useMemo(() => [...attempts].reverse().slice(-12), [attempts]);

  const avgSecondsPerQ = useMemo(() => {
    const totalQ = attempts.reduce((acc, a) => acc + a.totalQuestions, 0);
    const totalT = attempts.reduce((acc, a) => acc + a.totalTimeSeconds, 0);
    return totalQ > 0 ? Math.round(totalT / totalQ) : 0;
  }, [attempts]);

  // Aggregate topic stats across ALL attempts
  const aggregatedTopics = useMemo(() => {
    const map = new Map<string, { correct: number; total: number; time: number }>();
    for (const att of attempts) {
      for (const ts of att.topicStats) {
        const cur = map.get(ts.topic) ?? { correct: 0, total: 0, time: 0 };
        cur.correct += ts.correct;
        cur.total += ts.total;
        cur.time += ts.avgTimeSeconds * ts.total;
        map.set(ts.topic, cur);
      }
    }
    return Array.from(map.entries())
      .map(([topic, v]) => ({
        topic,
        total: v.total,
        correct: v.correct,
        accuracy: v.total > 0 ? Math.round((v.correct / v.total) * 100) : 0,
        avgTime: v.total > 0 ? Math.round(v.time / v.total) : 0,
      }))
      .sort((a, b) => b.accuracy - a.accuracy);
  }, [attempts]);

  // Category counts for Donut Chart
  const categoryBreakdown = useMemo(() => {
    let mocks = 0;
    let practice = 0;
    let learning = 0;
    let custom = 0;
    for (const a of attempts) {
      if (a.category === 'practice-set') practice++;
      else if (a.category === 'learning-set') learning++;
      else if (a.category === 'custom') custom++;
      else mocks++;
    }
    const items = [
      { label: 'Mock Tests', count: mocks, color: '#8b5cf6' },
      { label: 'Practice Sets', count: practice, color: '#06b6d4' },
      { label: 'Learning Sets', count: learning, color: '#10b981' },
      { label: 'Custom Uploads', count: custom, color: '#f59e0b' },
    ];
    const total = Math.max(1, attempts.length);
    return { items, total };
  }, [attempts]);

  // 14-day Daily Streak Activity Matrix
  const last14Days = useMemo(() => {
    const activeSet = new Set(profile.activityDates);
    const countsByDay = new Map<string, number>();
    for (const a of attempts) {
      const key = toLocalDateKey(new Date(a.completedAt));
      countsByDay.set(key, (countsByDay.get(key) ?? 0) + 1);
    }

    const days: { key: string; label: string; active: boolean; count: number }[] = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = toLocalDateKey(d);
      const count = countsByDay.get(key) ?? 0;
      days.push({
        key,
        label: d.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2),
        active: activeSet.has(key) || count > 0,
        count: Math.max(count, activeSet.has(key) ? 1 : 0),
      });
    }
    return days;
  }, [attempts, profile.activityDates]);

  // SVG Line Chart geometry
  const lineChart = useMemo(() => {
    const w = 520;
    const h = 190;
    const padX = 36;
    const padY = 22;
    const plotW = w - padX * 2;
    const plotH = h - padY * 2;

    if (chronologicalAttempts.length === 0) {
      return { w, h, padX, padY, plotW, plotH, points: [], pathD: '', areaD: '' };
    }

    const points = chronologicalAttempts.map((a, idx) => {
      const x =
        chronologicalAttempts.length === 1
          ? padX + plotW / 2
          : padX + (idx / (chronologicalAttempts.length - 1)) * plotW;
      const y = padY + plotH - (a.accuracy / 100) * plotH;
      return { x, y, accuracy: a.accuracy, title: a.quizTitle, xp: a.totalXp };
    });

    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const areaD = `${pathD} L ${points[points.length - 1].x} ${padY + plotH} L ${points[0].x} ${padY + plotH} Z`;
    return { w, h, padX, padY, plotW, plotH, points, pathD, areaD };
  }, [chronologicalAttempts]);

  // Donut SVG arcs
  const donutSegments = useMemo(() => {
    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    let cumulative = 0;
    return categoryBreakdown.items
      .filter((i) => i.count > 0)
      .map((item) => {
        const fraction = item.count / categoryBreakdown.total;
        const dash = fraction * circumference;
        const offset = -cumulative * circumference;
        cumulative += fraction;
        return { ...item, dash, offset, circumference, radius };
      });
  }, [categoryBreakdown]);

  return (
    <div className="mx-auto max-w-7xl space-y-7 px-4 py-8 sm:px-6">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-bold text-violet-300">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Performance Analytics & Streak Telemetry</span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Your Readiness Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Live KPIs, accuracy trend graphs, topic mastery bars, category split, and speed vs
            accuracy scatter plot across all sessions.
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToArena}
          className="flex items-center gap-2 self-start rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg sm:self-auto"
        >
          <Sparkles className="h-4 w-4" />
          <span>Start New Session</span>
        </button>
      </section>

      {/* Quick Launch Hub */}
      {onNavigate && (
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <button
            type="button"
            onClick={() => onNavigate('mock')}
            className="flex items-center gap-3 rounded-2xl border border-violet-500/35 bg-violet-500/10 p-3.5 text-left transition hover:border-violet-400"
          >
            <Target className="h-5 w-5 shrink-0 text-violet-400" />
            <div>
              <div className="text-xs font-bold text-white">Mock Tests</div>
              <div className="text-[11px] text-slate-400">HCL & CS Full Mocks</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('practice')}
            className="flex items-center gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-left transition hover:border-amber-400"
          >
            <Sparkles className="h-5 w-5 shrink-0 text-amber-400" />
            <div>
              <div className="text-xs font-bold text-white">Practice Sets</div>
              <div className="text-[11px] text-slate-400">Mixed Topic Drills</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('learn')}
            className="flex items-center gap-3 rounded-2xl border border-cyan-500/35 bg-cyan-500/10 p-3.5 text-left transition hover:border-cyan-400"
          >
            <BookOpen className="h-5 w-5 shrink-0 text-cyan-400" />
            <div>
              <div className="text-xs font-bold text-white">Learn Folders</div>
              <div className="text-[11px] text-slate-400">7 Categories • 100+ Topics</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('upload')}
            className="flex items-center gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-left transition hover:border-emerald-400"
          >
            <Upload className="h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <div className="text-xs font-bold text-white">Upload Studio</div>
              <div className="text-[11px] text-slate-400">JSON / CSV / Text</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="col-span-2 flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900/80 p-3.5 text-left transition hover:border-slate-500 sm:col-span-1"
          >
            <History className="h-5 w-5 shrink-0 text-slate-300" />
            <div>
              <div className="text-xs font-bold text-white">Past History</div>
              <div className="text-[11px] text-slate-400">{attempts.length} Attempts</div>
            </div>
          </button>
        </section>
      )}

      {/* 6 KPI Cards */}
      <section className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400">Total XP</span>
            <Zap className="h-4 w-4 text-violet-400" fill="currentColor" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-white">{profile.xp}</div>
          <div className="mt-0.5 text-[11px] font-semibold text-violet-300">
            L{levelInfo.level} • {levelInfo.rankTitle}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400">Overall Accuracy</span>
            <Target className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-white">{overallAccuracy}%</div>
          <div className="mt-0.5 text-[11px] text-slate-400">
            {profile.totalCorrect}/{profile.totalAnswered} right
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400">Daily Streak</span>
            <Flame className="h-4 w-4 text-orange-400" fill="currentColor" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-white">{dailyStreak} days</div>
          <div className="mt-0.5 text-[11px] text-amber-300">
            Best: {profile.longestDailyStreak} days
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400">Best Combo</span>
            <Award className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-white">
            {profile.bestStreak}x
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400">Max Qs in a row</div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400">Tests Completed</span>
            <Trophy className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-white">
            {profile.quizzesCompleted}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400">{attempts.length} logged</div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400">Avg Pace</span>
            <Clock className="h-4 w-4 text-rose-400" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-white">{avgSecondsPerQ}s</div>
          <div className="mt-0.5 text-[11px] text-slate-400">Per question</div>
        </div>
      </section>

      {/* Row 1: Accuracy Trend Line Graph + 14-Day Daily Streak Plot */}
      <section className="grid gap-6 lg:grid-cols-5">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/85 p-6 lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-cyan-400" />
              <h2 className="font-display text-lg font-bold text-white">
                Accuracy Progression Graph
              </h2>
            </div>
            <span className="text-xs text-slate-400">Last {chronologicalAttempts.length} tests</span>
          </div>

          {chronologicalAttempts.length === 0 ? (
            <div className="flex h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 text-center text-xs text-slate-400">
              Complete your first quiz or practice set to plot your accuracy curve!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <svg
                viewBox={`0 0 ${lineChart.w} ${lineChart.h}`}
                className="h-48 w-full min-w-[320px]"
              >
                <defs>
                  <linearGradient id="accAreaGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines (0%, 50%, 70% target, 100%) */}
                {[0, 50, 70, 100].map((pct) => {
                  const y = lineChart.padY + lineChart.plotH - (pct / 100) * lineChart.plotH;
                  return (
                    <g key={pct}>
                      <line
                        x1={lineChart.padX}
                        x2={lineChart.w - lineChart.padX}
                        y1={y}
                        y2={y}
                        stroke={pct === 70 ? '#10b981' : '#334155'}
                        strokeDasharray={pct === 70 ? '5 4' : '2 4'}
                        strokeWidth={pct === 70 ? 1.3 : 1}
                        opacity={0.65}
                      />
                      <text
                        x={6}
                        y={y + 4}
                        fill={pct === 70 ? '#10b981' : '#94a3b8'}
                        fontSize="10"
                        fontWeight="600"
                      >
                        {pct}%
                      </text>
                    </g>
                  );
                })}

                <path d={lineChart.areaD} fill="url(#accAreaGrad)" />
                <path
                  d={lineChart.pathD}
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {lineChart.points.map((pt, idx) => (
                  <g key={idx}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="5"
                      fill="#8b5cf6"
                      stroke="#ffffff"
                      strokeWidth="2"
                    >
                      <title>{`${pt.title}: ${pt.accuracy}% (+${pt.xp} XP)`}</title>
                    </circle>
                    <text
                      x={pt.x}
                      y={pt.y - 10}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="10"
                      fontWeight="700"
                    >
                      {pt.accuracy}%
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          )}
        </div>

        {/* 14-Day Daily Streak Activity Plot */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900/85 p-6 lg:col-span-2">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-orange-400" fill="currentColor" />
                <h2 className="font-display text-lg font-bold text-white">14-Day Streak Plot</h2>
              </div>
              <span className="rounded-full border border-orange-500/30 bg-orange-500/15 px-2.5 py-0.5 text-xs font-bold text-orange-300">
                {dailyStreak}d Active
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Complete at least 1 test or practice set daily to grow your flame streak.
            </p>
          </div>

          <div className="my-5 grid grid-cols-7 gap-2">
            {last14Days.map((day) => (
              <div
                key={day.key}
                title={`${day.key}: ${day.count} session(s)`}
                className="flex flex-col items-center gap-1"
              >
                <div
                  className={`flex h-9 w-full items-center justify-center rounded-xl border text-xs font-bold transition ${
                    day.active
                      ? 'border-orange-400/60 bg-gradient-to-br from-orange-500 to-amber-500 text-slate-950 shadow-md shadow-orange-500/20'
                      : 'border-slate-800 bg-slate-950/70 text-slate-500'
                  }`}
                >
                  {day.active ? day.count : '·'}
                </div>
                <span className="text-[10px] font-medium text-slate-400">{day.label}</span>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-3 text-xs text-slate-300">
            Longest Streak:{' '}
            <strong className="text-orange-300">{profile.longestDailyStreak} day(s)</strong> • Active
            Days Logged: <strong className="text-white">{profile.activityDates.length}</strong>
          </div>
        </div>
      </section>

      {/* Row 2: Topic Mastery Bar Chart + Donut + Speed vs Accuracy Scatter Plot */}
      <section className="grid gap-6 lg:grid-cols-3">
        {/* Topic Mastery Horizontal Bar Chart */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/85 p-6">
          <div className="mb-4 flex items-center gap-2">
            <Activity className="h-5 w-5 text-emerald-400" />
            <h2 className="font-display text-lg font-bold text-white">Topic Mastery Bars</h2>
          </div>

          {aggregatedTopics.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-700 p-6 text-center text-xs text-slate-400">
              Topic mastery bars appear after your first completed quiz.
            </div>
          ) : (
            <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
              {aggregatedTopics.slice(0, 12).map((t) => {
                const grad =
                  t.accuracy >= 75
                    ? 'from-emerald-500 to-cyan-400'
                    : t.accuracy >= 50
                    ? 'from-amber-500 to-yellow-400'
                    : 'from-rose-500 to-orange-500';
                return (
                  <div key={t.topic} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="truncate font-semibold text-slate-200">{t.topic}</span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {t.correct}/{t.total} ({t.accuracy}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${grad}`}
                        style={{ width: `${Math.max(5, t.accuracy)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Category Donut Chart */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/85 p-6">
          <div className="mb-4 flex items-center gap-2">
            <PieChart className="h-5 w-5 text-violet-400" />
            <h2 className="font-display text-lg font-bold text-white">Assessment Mix Donut</h2>
          </div>

          {attempts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-700 p-6 text-center text-xs text-slate-400">
              Mock vs Practice vs Learning mix will appear here.
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="relative flex items-center justify-center">
                <svg width="140" height="140" viewBox="0 0 140 140">
                  <circle
                    cx="70"
                    cy="70"
                    r="52"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="16"
                  />
                  {donutSegments.map((seg) => (
                    <circle
                      key={seg.label}
                      cx="70"
                      cy="70"
                      r={seg.radius}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="16"
                      strokeDasharray={`${seg.dash} ${seg.circumference}`}
                      strokeDashoffset={seg.offset}
                      transform="rotate(-90 70 70)"
                    />
                  ))}
                </svg>
                <div className="absolute text-center">
                  <div className="font-display text-2xl font-bold text-white">
                    {attempts.length}
                  </div>
                  <div className="text-[10px] font-semibold uppercase text-slate-400">Sessions</div>
                </div>
              </div>

              <div className="grid w-full grid-cols-2 gap-2 text-xs">
                {categoryBreakdown.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2"
                  >
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.label}
                    </span>
                    <strong className="text-white">{item.count}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Speed vs Accuracy Scatter Plot */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/85 p-6">
          <div className="mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-amber-400" />
            <h2 className="font-display text-lg font-bold text-white">
              Speed vs Accuracy Scatter
            </h2>
          </div>

          {chronologicalAttempts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-700 p-6 text-center text-xs text-slate-400">
              Each completed test plots your speed (s/Q) vs accuracy (%).
            </div>
          ) : (
            <div className="space-y-2">
              <svg viewBox="0 0 280 185" className="h-48 w-full">
                {/* Axes */}
                <line x1="34" y1="15" x2="34" y2="155" stroke="#475569" strokeWidth="1" />
                <line x1="34" y1="155" x2="265" y2="155" stroke="#475569" strokeWidth="1" />
                {/* 70% reference line */}
                <line
                  x1="34"
                  y1={155 - 0.7 * 130}
                  x2="265"
                  y2={155 - 0.7 * 130}
                  stroke="#10b981"
                  strokeDasharray="4 3"
                  strokeWidth="1"
                  opacity="0.6"
                />
                <text x="6" y="22" fill="#94a3b8" fontSize="9">
                  100%
                </text>
                <text x="10" y="155" fill="#94a3b8" fontSize="9">
                  0%
                </text>
                <text x="145" y="176" textAnchor="middle" fill="#94a3b8" fontSize="9">
                  Avg Speed (sec/Q → slower)
                </text>

                {chronologicalAttempts.map((a) => {
                  const avgT =
                    a.totalQuestions > 0 ? Math.min(90, a.totalTimeSeconds / a.totalQuestions) : 0;
                  const cx = 38 + (avgT / 90) * 220;
                  const cy = 155 - (a.accuracy / 100) * 130;
                  const color =
                    a.accuracy >= 75 ? '#10b981' : a.accuracy >= 50 ? '#f59e0b' : '#f43f5e';
                  return (
                    <circle
                      key={a.id}
                      cx={cx}
                      cy={cy}
                      r="6"
                      fill={color}
                      opacity="0.88"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    >
                      <title>{`${a.quizTitle}: ${a.accuracy}% at ${Math.round(avgT)}s/Q`}</title>
                    </circle>
                  );
                })}
              </svg>
              <div className="flex items-center justify-center gap-4 text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" /> ≥75%
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-amber-500" /> 50–74%
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-rose-500" /> &lt;50%
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Recent Assessment Records */}
      {attempts.length > 0 && (
        <section className="rounded-3xl border border-slate-800 bg-slate-900/85 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">Recent Assessment Records</h2>
            <span className="text-xs text-slate-400">Click any row to open full audit</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-[11px] uppercase text-slate-400">
                  <th className="pb-2.5 pr-4">Quiz / Set</th>
                  <th className="pb-2.5 pr-4">Mode</th>
                  <th className="pb-2.5 pr-4">Score</th>
                  <th className="pb-2.5 pr-4">Accuracy</th>
                  <th className="pb-2.5 pr-4">XP</th>
                  <th className="pb-2.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {attempts.slice(0, 8).map((a) => (
                  <tr
                    key={a.id}
                    onClick={() => onInspectAttempt(a)}
                    className="cursor-pointer transition hover:bg-slate-800/35"
                  >
                    <td className="py-3 pr-4 font-semibold text-white">{a.quizTitle}</td>
                    <td className="py-3 pr-4 uppercase text-slate-400">{a.mode}</td>
                    <td className="py-3 pr-4 font-mono text-slate-200">
                      {a.correctCount}/{a.totalQuestions}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          a.accuracy >= 75
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : a.accuracy >= 50
                            ? 'bg-amber-500/15 text-amber-400'
                            : 'bg-rose-500/15 text-rose-400'
                        }`}
                      >
                        {a.accuracy}%
                      </span>
                    </td>
                    <td className="py-3 pr-4 font-mono text-violet-300">+{a.totalXp}</td>
                    <td className="py-3 text-slate-400">
                      {new Date(a.completedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
