import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  Users,
  Volume2,
  Zap,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useFocusForge } from '../context/FocusForgeContext';
import { STUDY_ROOMS } from '../data/demoData';

const FEATURES = [
  {
    icon: Users,
    title: 'Virtual Study Rooms',
    description:
      'Join focused peer rooms like C++ Beginners, Web Development, and GATE Preparation to study alongside fellow engineers.',
    gradient: 'from-violet-500 to-indigo-500',
  },
  {
    icon: Clock,
    title: '25 / 50m Focus Timers',
    description:
      'Structured Pomodoro and Deep Work sprints with automatic XP payouts, chimes, and instant session logging.',
    gradient: 'from-blue-500 to-cyan-400',
  },
  {
    icon: Trophy,
    title: 'XP, Badges & Leaderboards',
    description:
      'Level up your engineering rank, maintain daily focus streaks, unlock badges, and climb the weekly campus leaderboard.',
    gradient: 'from-fuchsia-500 to-violet-500',
  },
  {
    icon: Target,
    title: 'Daily Learning Goals',
    description:
      'Break down syllabus chapters, DSA sheets, and project milestones into trackable daily goals with bonus XP.',
    gradient: 'from-cyan-400 to-emerald-400',
  },
];

export default function LandingPage() {
  const { enterAppAsDemo, openAuthModal, state, levelInfo, achievements, currentUserRank } =
    useFocusForge();
  const unlockedBadgesCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="min-h-screen bg-[#070913] text-slate-100">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute top-1/3 right-1/5 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]" />
      </div>

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070913]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <BrandLogo />

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#preview" className="transition hover:text-white">
              Dashboard Preview
            </a>
            <a href="#rooms-preview" className="transition hover:text-white">
              Study Rooms
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10 sm:text-sm"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => openAuthModal('signup')}
              className="hidden rounded-xl border border-violet-400/30 bg-violet-500/15 px-3.5 py-2 text-xs font-medium text-violet-200 transition hover:bg-violet-500/25 sm:inline-flex sm:text-sm"
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => enterAppAsDemo('dashboard')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110 sm:text-sm"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10">
        <section className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-200">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>Built for Engineering Students • JECRC University EDP Showcase</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Turn Your Focus Into{' '}
              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Progress.
              </span>
            </h1>

            <p className="mt-3 font-display text-base font-medium text-cyan-300 sm:text-lg">
              Study Together. Level Up Together.
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              FocusForge is a gamified productivity and peer-learning workspace where engineering
              students stay consistent through virtual study rooms, 25/50-minute focus sprints,
              XP rewards, achievement badges, daily goals, and weekly leaderboards.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => enterAppAsDemo('dashboard')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-600/30 transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => enterAppAsDemo('rooms')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0e1326] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-[#131934]"
              >
                <Users className="h-4 w-4 text-cyan-400" />
                <span>Explore Rooms</span>
              </button>
            </div>
          </div>

          {/* Interactive Dashboard Preview Card */}
          <div id="preview" className="mt-14">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b0f20]/95 shadow-2xl shadow-violet-950/40">
              {/* Mock Browser Window Bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#080b18] px-5 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-3 rounded-md bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-400">
                    focusforge.app/dashboard
                  </span>
                </div>
                <span className="text-[11px] font-medium text-cyan-300">
                  Interactive Prototype Preview
                </span>
              </div>

              {/* Preview Body inspired by reference layout */}
              <div className="grid gap-5 p-5 lg:grid-cols-[220px_1fr] lg:p-6">
                {/* Preview Sidebar */}
                <div className="hidden rounded-2xl border border-white/10 bg-[#090c1a] p-3.5 lg:flex lg:flex-col lg:justify-between">
                  <div className="space-y-1.5">
                    <div className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                      Navigation
                    </div>
                    {[
                      { label: 'Dashboard', active: true },
                      { label: 'Study Rooms', active: false },
                      { label: 'Daily Goals', active: false },
                      { label: 'Leaderboard', active: false },
                      { label: 'Achievements', active: false },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium ${
                          item.active
                            ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow'
                            : 'text-slate-400'
                        }`}
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                    <div className="text-xs font-semibold text-white">{state.user.name}</div>
                    <div className="text-[11px] text-emerald-400">● Online • Lvl {levelInfo.level}</div>
                  </div>
                </div>

                {/* Preview Main Content */}
                <div className="space-y-4">
                  {/* Vivid Purple-Blue Welcome Banner */}
                  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                      <div>
                        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                          Welcome back, {state.user.name.split(' ')[0]}!
                        </h2>
                        <p className="mt-1 text-sm text-violet-100/90">
                          Level {levelInfo.level} {levelInfo.title} • {levelInfo.xpToNext} XP to next level
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                            <Flame className="h-3.5 w-3.5 text-amber-300" />
                            {state.user.streak} day streak
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                            <Trophy className="h-3.5 w-3.5 text-yellow-300" />
                            Rank #{currentUserRank} This Week
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-200" />
                            {state.goals.filter((g) => g.completed).length} goals completed
                          </span>
                        </div>
                      </div>

                      {/* Embedded Quick Focus Widget */}
                      <div className="w-full rounded-2xl border border-white/20 bg-white/10 p-4 text-center backdrop-blur-md md:w-52">
                        <div className="text-xs font-semibold text-violet-100">Quick Focus Timer</div>
                        <div className="mt-1 font-display text-3xl font-bold tracking-wider text-white">
                          25:00
                        </div>
                        <div className="mt-3 flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => enterAppAsDemo('dashboard')}
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 text-white transition hover:bg-white/30"
                            title="Open live timer"
                          >
                            <Play className="h-3.5 w-3.5" />
                          </button>
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white/80">
                            <RotateCcw className="h-3.5 w-3.5" />
                          </div>
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white/80">
                            <Volume2 className="h-3.5 w-3.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4 Metric Cards */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      {
                        label: "Today's Focus",
                        value: `${(state.user.todayMinutes / 60).toFixed(1)}h`,
                        delta: '+25m sprint',
                        icon: Clock,
                        color: 'text-cyan-400',
                      },
                      {
                        label: 'Total XP',
                        value: `${state.user.xp.toLocaleString()}`,
                        delta: `Level ${levelInfo.level}`,
                        icon: Zap,
                        color: 'text-violet-400',
                      },
                      {
                        label: 'Study Hours',
                        value: `${(state.user.totalMinutes / 60).toFixed(1)}h`,
                        delta: `${state.user.totalSessions} sessions`,
                        icon: Flame,
                        color: 'text-blue-400',
                      },
                      {
                        label: 'Achievements',
                        value: `${unlockedBadgesCount} / ${achievements.length}`,
                        delta: 'Badges earned',
                        icon: Award,
                        color: 'text-amber-400',
                      },
                    ].map((card) => (
                      <div
                        key={card.label}
                        className="rounded-2xl border border-white/10 bg-[#090d1c] p-3.5"
                      >
                        <div className="flex items-center justify-between">
                          <card.icon className={`h-4 w-4 ${card.color}`} />
                          <span className="text-[11px] font-medium text-emerald-400">
                            {card.delta}
                          </span>
                        </div>
                        <div className="mt-2.5 text-xs text-slate-400">{card.label}</div>
                        <div className="mt-0.5 font-display text-xl font-bold text-white">
                          {card.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section id="features" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Engineered for Student Consistency
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              Everything you need to turn late-night cramming into measurable daily progress.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="group rounded-2xl border border-white/10 bg-[#0c1022]/90 p-5 transition duration-200 hover:-translate-y-1 hover:border-violet-500/40"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${feat.gradient} shadow-lg`}
                >
                  <feat.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-display text-base font-semibold text-white">{feat.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Study Rooms Snapshot */}
        <section id="rooms-preview" className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Popular Virtual Study Rooms
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Jump straight into a topic-focused sprint with fellow engineering peers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => enterAppAsDemo('rooms')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
            >
              <span>View all rooms</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {STUDY_ROOMS.slice(0, 3).map((room) => (
              <div
                key={room.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c1022] p-5 transition hover:border-blue-500/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${room.badgeColor}`}
                    >
                      {room.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      {room.participants} studying
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {room.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {room.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => enterAppAsDemo('rooms')}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-2.5 text-xs font-semibold text-white transition hover:border-violet-500/50 hover:bg-violet-600/20"
                >
                  <span>Join Room</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-[#060811] py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
            <div className="text-xs text-slate-400">
              <strong className="text-slate-200">FocusForge</strong> — Study Together. Level Up Together. • JECRC University EDP Final Evaluation Prototype
            </div>
            <div className="text-[11px] text-slate-500">
              Interactive frontend MVP with simulated multiplayer rooms &amp; localStorage persistence.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
