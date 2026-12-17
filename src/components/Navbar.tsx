import React from 'react';
import { Flame, History, Sparkles, Trophy, Upload, Volume2, VolumeX, Zap } from 'lucide-react';
import { UserProfile } from '../types/quiz';
import { calculateLevelFromXp } from '../utils/analytics';

export type ActiveTab = 'arena' | 'upload' | 'history';

interface NavbarProps {
  profile: UserProfile;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onToggleSound: () => void;
  isQuizActive: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  activeTab,
  onTabChange,
  onToggleSound,
  isQuizActive,
}) => {
  const levelInfo = calculateLevelFromXp(profile.xp);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => !isQuizActive && onTabChange('arena')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 shadow-lg shadow-violet-500/25 transition-transform group-hover:scale-105">
            <Zap className="h-5 w-5 text-white" fill="currentColor" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-lg font-bold tracking-tight text-white">
                Quizzy
              </span>
              <span className="rounded-full border border-violet-500/30 bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                HCL Arena
              </span>
            </div>
            <p className="hidden text-xs text-slate-400 sm:block">
              Swipe • Practice • Level Up
            </p>
          </div>
        </button>

        {/* Nav Pills */}
        {!isQuizActive && (
          <nav className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1">
            <button
              type="button"
              onClick={() => onTabChange('arena')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                activeTab === 'arena'
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              <span>Arena</span>
            </button>
            <button
              type="button"
              onClick={() => onTabChange('upload')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                activeTab === 'upload'
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Upload className="h-4 w-4" />
              <span className="hidden sm:inline">Upload JSON/CSV</span>
              <span className="sm:hidden">Upload</span>
            </button>
            <button
              type="button"
              onClick={() => onTabChange('history')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                activeTab === 'history'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <History className="h-4 w-4" />
              <span className="hidden sm:inline">Results & History</span>
              <span className="sm:hidden">Results</span>
            </button>
          </nav>
        )}

        {/* Gamified HUD */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden items-center gap-1.5 rounded-lg border border-amber-500/25 bg-amber-500/10 px-2.5 py-1.5 text-xs font-semibold text-amber-300 md:flex">
            <Flame className="h-3.5 w-3.5 text-amber-400" fill="currentColor" />
            <span>Best: {profile.bestStreak}x</span>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-xs font-extrabold text-slate-950">
              L{levelInfo.level}
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-slate-200">{levelInfo.rankTitle}</span>
                <span className="font-mono text-violet-300">{profile.xp} XP</span>
              </div>
              <div className="mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-slate-800">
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

          <button
            type="button"
            onClick={onToggleSound}
            title={profile.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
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
  );
};
