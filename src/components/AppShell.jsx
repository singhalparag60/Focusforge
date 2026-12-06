import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Flame,
  Home,
  LayoutDashboard,
  Menu,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  Timer,
  Trophy,
  User,
  Users,
  X,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useFocusForge } from '../context/FocusForgeContext';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', sub: 'Overview & analytics', icon: LayoutDashboard, color: 'text-violet-300' },
  { id: 'rooms', label: 'Study Rooms', sub: 'Co-focus & timer', icon: Users, color: 'text-cyan-300' },
  { id: 'goals', label: 'Daily Goals', sub: 'Set & track tasks', icon: Target, color: 'text-emerald-300' },
  { id: 'leaderboard', label: 'Leaderboard', sub: 'Weekly XP rankings', icon: Trophy, color: 'text-amber-300' },
  { id: 'achievements', label: 'Achievements', sub: 'Badges & levels', icon: Award, color: 'text-fuchsia-300' },
  { id: 'profile', label: 'Profile', sub: 'Stats & settings', icon: User, color: 'text-blue-300' },
];

export function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function AppShell({ children }) {
  const {
    state,
    activePage,
    setActivePage,
    levelInfo,
    resetDemoData,
    isTimerRunning,
    secondsLeft,
    activeRoomId,
    toast,
  } = useFocusForge();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const initials = state.user.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0].toUpperCase())
    .join('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;
    if (q.includes('room') || q.includes('c++') || q.includes('web') || q.includes('gate')) {
      setActivePage('rooms');
    } else if (q.includes('goal') || q.includes('task') || q.includes('oop')) {
      setActivePage('goals');
    } else if (q.includes('rank') || q.includes('leader')) {
      setActivePage('leaderboard');
    } else if (q.includes('badge') || q.includes('xp') || q.includes('achiev')) {
      setActivePage('achievements');
    } else {
      setActivePage('rooms');
    }
    setSearchQuery('');
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between bg-[#090c1a] px-3.5 py-4">
      <div>
        <div className="mb-6 flex items-center justify-between px-1">
          <BrandLogo onClick={() => setActivePage('landing')} />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
          Navigation
        </div>

        <nav className="space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActivePage(item.id);
                  setMobileOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 text-white shadow-lg shadow-violet-600/25'
                    : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[#11162c]'
                  }`}
                >
                  <item.icon className={`h-4 w-4 ${isActive ? 'text-white' : item.color}`} />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{item.label}</div>
                  <div
                    className={`truncate text-[11px] ${
                      isActive ? 'text-violet-100/85' : 'text-slate-500'
                    }`}
                  >
                    {item.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Prototype Landing link */}
        <button
          type="button"
          onClick={() => {
            setActivePage('landing');
            setMobileOpen(false);
          }}
          className="mt-4 flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-xs font-medium text-slate-400 transition hover:bg-white/[0.06] hover:text-slate-200"
        >
          <Home className="h-3.5 w-3.5 text-slate-400" />
          <span>Back to Landing Page</span>
        </button>
      </div>

      {/* Bottom User Card */}
      <div className="space-y-2.5 pt-4">
        <div className="rounded-2xl border border-white/10 bg-[#0d1225] p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 text-xs font-bold text-white">
              {initials || 'PS'}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-white">{state.user.name}</div>
              <div className="truncate text-[11px] text-slate-400">
                Lvl {levelInfo.level} • {state.user.xp.toLocaleString()} XP
              </div>
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 text-[11px]">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Prototype Active
            </span>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1 text-slate-400 transition hover:text-cyan-300"
              title="Reset Demo Data"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#070913] text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-white/10 lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 h-full w-72 border-r border-white/10">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080b18]/85 px-4 py-3 backdrop-blur-xl sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              <form onSubmit={handleSearchSubmit} className="relative hidden sm:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Jump to rooms, goals, leaderboard..."
                  className="w-64 rounded-xl border border-white/10 bg-[#0d1225] py-2 pl-9 pr-3 text-xs text-slate-200 placeholder-slate-500 outline-none transition focus:w-72 focus:border-violet-500/60"
                />
              </form>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Live Timer Pill if running */}
              {isTimerRunning && (
                <button
                  type="button"
                  onClick={() => setActivePage(activeRoomId ? 'rooms' : 'dashboard')}
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 shadow-sm transition hover:bg-cyan-500/25"
                >
                  <Timer className="h-3.5 w-3.5 animate-pulse text-cyan-400" />
                  <span>{formatTime(secondsLeft)}</span>
                </button>
              )}

              {/* Streak Pill */}
              <div className="hidden items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-200 sm:inline-flex">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                <span>{state.user.streak}d Streak</span>
              </div>

              {/* XP Pill */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/15 px-3 py-1.5 text-xs font-semibold text-violet-200">
                <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                <span>{state.user.xp.toLocaleString()} XP</span>
              </div>

              {/* Reset Demo Button */}
              <button
                type="button"
                onClick={resetDemoData}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                title="Reset all XP, goals, and sessions to default demo state"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Reset Demo</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Global Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-violet-500/40 bg-[#11162e] px-4 py-3 text-sm font-medium text-white shadow-xl shadow-black/50">
          <CheckCircle2 className="h-4 w-4 text-cyan-400" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
