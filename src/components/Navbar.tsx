import React from 'react';
import {
  BarChart3,
  BookOpen,
  Flame,
  History,
  Moon,
  Sparkles,
  Sun,
  Trophy,
  Upload,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { UserProfile } from '../types/quiz';
import { calculateLevelFromXp } from '../utils/analytics';
import { getEffectiveDailyStreak } from '../utils/storage';

export type ActiveTab = 'arena' | 'dashboard' | 'learn' | 'upload' | 'history';

interface NavbarProps {
  profile: UserProfile;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onToggleSound: () => void;
  onToggleTheme: () => void;
  isQuizActive: boolean;
}

const NAV_ITEMS: { id: ActiveTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'arena', label: 'Arena', shortLabel: 'Arena', icon: <Sparkles className="h-4 w-4" /> },
  { id: 'dashboard', label: 'Dashboard', shortLabel: 'Stats', icon: <BarChart3 className="h-4 w-4" /> },
  { id: 'learn', label: 'Learn', shortLabel: 'Learn', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'upload', label: 'Upload', shortLabel: 'Upload', icon: <Upload className="h-4 w-4" /> },
  { id: 'history', label: 'History', shortLabel: 'History', icon: <History className="h-4 w-4" /> },
];

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  activeTab,
  onTabChange,
  onToggleSound,
  onToggleTheme,
  isQuizActive,
}) => {
  const levelInfo = calculateLevelFromXp(profile.xp);
  const dailyStreak = getEffectiveDailyStreak(profile);
  const isLight = profile.theme === 'light';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => !isQuizActive && onTabChange('arena')}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 shadow-lg shadow-violet-500/25 transition-transform group-hover:scale-105 sm:h-10 sm:w-10">
              <Zap className="h-4 w-4 text-white sm:h-5 sm:w-5" fill="currentColor" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                  Quizzy
                </span>
                <span className="hidden rounded-full border border-violet-500/30 bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-300 sm:inline-block">
                  HCL Arena
                </span>
              </div>
              <p className="hidden text-xs text-slate-400 lg:block">
                Learn • Swipe • Track Progress
              </p>
            </div>
          </button>

          {/* Desktop Nav Pills */}
          {!isQuizActive && (
            <nav className="hidden items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1 md:flex">
              {NAV_ITEMS.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onTabChange(item.id)}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all lg:text-sm ${
                      active
                        ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          )}

          {/* Gamified HUD + Theme + Sound */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Daily Streak Badge */}
            <div
              title={`Current Daily Streak: ${dailyStreak} day(s) | Longest: ${profile.longestDailyStreak} day(s)`}
              className={`flex items-center gap-1 rounded-xl border px-2 py-1.5 text-xs font-bold sm:px-2.5 ${
                dailyStreak > 0
                  ? 'border-orange-500/35 bg-orange-500/15 text-orange-400'
                  : 'border-slate-800 bg-slate-900 text-slate-400'
              }`}
            >
              <Flame
                className={`h-3.5 w-3.5 ${dailyStreak > 0 ? 'text-orange-400' : 'text-slate-500'}`}
                fill={dailyStreak > 0 ? 'currentColor' : 'none'}
              />
              <span>{dailyStreak}d</span>
            </div>

            {/* Level & XP */}
            <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-2.5 py-1.5 sm:px-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-[11px] font-extrabold text-slate-950 sm:h-7 sm:w-7 sm:text-xs">
                L{levelInfo.level}
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-slate-200">{levelInfo.rankTitle}</span>
                  <span className="font-mono text-violet-300">{profile.xp} XP</span>
                </div>
                <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500"
                    style={{ width: `${levelInfo.progressPercent}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-violet-300 sm:hidden">
                <Trophy className="h-3.5 w-3.5 text-amber-400" />
                <span>{profile.xp}</span>
              </div>
            </div>

            {/* Light / Dark Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              aria-label="Toggle Light or Dark theme"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-violet-500/50 hover:text-white"
            >
              {isLight ? (
                <Moon className="h-4 w-4 text-violet-600" />
              ) : (
                <Sun className="h-4 w-4 text-amber-400" />
              )}
            </button>

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={onToggleSound}
              title={profile.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              aria-label="Toggle sound effects"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              {profile.soundEnabled ? (
                <Volume2 className="h-4 w-4 text-cyan-400" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-500" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Android APK Bottom Navigation */}
      {!isQuizActive && (
        <nav className="apk-bottom-nav fixed inset-x-0 bottom-0 z-40 border-t border-slate-800/90 bg-slate-950/95 backdrop-blur-xl md:hidden">
          <div className="mx-auto grid max-w-lg grid-cols-5 gap-1 px-2 pt-1.5">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold transition ${
                    active ? 'bg-violet-600/20 text-violet-300' : 'text-slate-400'
                  }`}
                >
                  {item.icon}
                  <span>{item.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
};
