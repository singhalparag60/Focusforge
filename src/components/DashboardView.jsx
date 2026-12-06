import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { useFocusForge } from '../context/FocusForgeContext';
import { STUDY_ROOMS } from '../data/demoData';
import { formatTime } from './AppShell';

export default function DashboardView() {
  const {
    state,
    levelInfo,
    achievements,
    currentUserRank,
    setActivePage,
    joinRoom,
    toggleGoal,
    // Timer
    timerPreset,
    selectTimerPreset,
    secondsLeft,
    isTimerRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    soundEnabled,
    setSoundEnabled,
  } = useFocusForge();

  const completedGoalsCount = state.goals.filter((g) => g.completed).length;
  const unlockedBadgesCount = achievements.filter((a) => a.unlocked).length;
  const dailyGoalPct = Math.min(
    100,
    Math.round((state.user.todayMinutes / state.user.dailyGoalMinutes) * 100)
  );
  const maxWeeklyMinutes = Math.max(...state.weeklyActivity.map((d) => d.minutes), 150);

  return (
    <div className="space-y-6">
      {/* Hero Banner inspired by reference UI */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 p-6 shadow-2xl shadow-violet-950/40 sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-cyan-200" />
              <span>{state.user.university} • {state.user.branch}</span>
            </div>
            <h1 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              Welcome back, {state.user.name.split(' ')[0]}!
            </h1>
            <p className="mt-1.5 text-sm text-violet-100/90 sm:text-base">
              Turn today&apos;s study blocks into XP. You&apos;re{' '}
              <span className="font-semibold text-white">{levelInfo.xpToNext} XP</span> away from
              Level {levelInfo.level + 1}.
            </p>

            {/* Pill Badges */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
                <Flame className="h-3.5 w-3.5 text-amber-300" />
                {state.user.streak} day streak
              </span>
              <button
                type="button"
                onClick={() => setActivePage('leaderboard')}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/25"
              >
                <Trophy className="h-3.5 w-3.5 text-yellow-300" />
                Rank #{currentUserRank} This Week
              </button>
              <button
                type="button"
                onClick={() => setActivePage('goals')}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/25"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-cyan-200" />
                {completedGoalsCount} / {state.goals.length} goals completed
              </button>
            </div>
          </div>

          {/* Embedded Quick Focus Timer Widget */}
          <div className="w-full rounded-2xl border border-white/20 bg-white/10 p-5 text-center backdrop-blur-md lg:w-72">
            <div className="flex items-center justify-between text-xs font-semibold text-violet-100">
              <span>Quick Focus Timer</span>
              <span className="rounded-md bg-white/15 px-2 py-0.5 text-[10px]">
                {timerPreset === '50' ? '+220 XP' : '+100 XP'}
              </span>
            </div>

            <div className="mt-2 font-display text-4xl font-bold tracking-wider text-white">
              {formatTime(secondsLeft)}
            </div>

            {/* Preset Switcher */}
            <div className="mt-3 flex justify-center gap-1.5">
              {[
                { id: '25', label: '25m' },
                { id: '50', label: '50m' },
                { id: 'demo', label: '5s Demo' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => selectTimerPreset(p.id)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                    timerPreset === p.id
                      ? 'bg-white text-violet-700 shadow'
                      : 'bg-white/10 text-white/85 hover:bg-white/20'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Controls */}
            <div className="mt-4 flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={isTimerRunning ? pauseTimer : startTimer}
                className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-white text-xs font-bold text-indigo-700 shadow-lg transition hover:bg-violet-50"
              >
                {isTimerRunning ? (
                  <>
                    <Pause className="h-4 w-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    <span>Start</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={resetTimer}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
                title="Reset Timer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
                title={soundEnabled ? 'Mute completion chime' : 'Enable completion chime'}
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Key Progress Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#0d1124] p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
              <Clock className="h-5 w-5" />
            </div>
            <span className="text-xs font-medium text-emerald-400">
              {dailyGoalPct}% of daily goal
            </span>
          </div>
          <div className="mt-4 text-xs font-medium text-slate-400">Daily Focus Goal</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-white">
              {state.user.todayMinutes}m
            </span>
            <span className="text-xs text-slate-500">/ {state.user.dailyGoalMinutes}m</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500"
              style={{ width: `${dailyGoalPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0d1124] p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
              <Zap className="h-5 w-5" />
            </div>
            <span className="text-xs font-medium text-violet-300">{levelInfo.title}</span>
          </div>
          <div className="mt-4 text-xs font-medium text-slate-400">Level &amp; XP Progress</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-white">
              Level {levelInfo.level}
            </span>
            <span className="text-xs text-slate-400">
              ({levelInfo.currentLevelXp}/{levelInfo.nextLevelXp} XP)
            </span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500"
              style={{ width: `${levelInfo.progressPercent}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0d1124] p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
              <Flame className="h-5 w-5" />
            </div>
            <span className="text-xs font-medium text-emerald-400">
              {state.user.totalSessions} sessions
            </span>
          </div>
          <div className="mt-4 text-xs font-medium text-slate-400">Total Focused Hours</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-white">
              {(state.user.totalMinutes / 60).toFixed(1)}h
            </span>
            <span className="text-xs text-slate-500">({state.user.totalMinutes} mins)</span>
          </div>
          <div className="mt-3 text-[11px] text-slate-400">
            Current streak: <strong className="text-amber-300">{state.user.streak} days</strong>
          </div>
        </div>

        <div
          onClick={() => setActivePage('achievements')}
          className="cursor-pointer rounded-2xl border border-white/10 bg-[#0d1124] p-5 transition hover:border-violet-500/40"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
              <Award className="h-5 w-5" />
            </div>
            <span className="text-xs font-medium text-cyan-300">View badges →</span>
          </div>
          <div className="mt-4 text-xs font-medium text-slate-400">Achievements Unlocked</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-white">
              {unlockedBadgesCount}
            </span>
            <span className="text-xs text-slate-500">/ {achievements.length} badges</span>
          </div>
          <div className="mt-3 text-[11px] text-slate-400">
            Weekly XP: <strong className="text-white">{state.user.weeklyXp.toLocaleString()}</strong>
          </div>
        </div>
      </section>

      {/* Middle Grid: Weekly Study Analytics + Quick Access Study Rooms */}
      <section className="grid gap-6 lg:grid-cols-5">
        {/* Weekly Focus Bar Chart */}
        <div className="rounded-2xl border border-white/10 bg-[#0d1124] p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-semibold text-white">
                Weekly Focus Activity
              </h2>
              <p className="text-xs text-slate-400">Minutes studied across this week</p>
            </div>
            <span className="rounded-lg bg-violet-500/15 px-2.5 py-1 text-xs font-semibold text-violet-300">
              {state.weeklyActivity.reduce((s, d) => s + d.minutes, 0)}m total
            </span>
          </div>

          <div className="mt-6 flex h-44 items-end justify-between gap-2">
            {state.weeklyActivity.map((item, idx) => {
              const heightPct = Math.max(12, Math.round((item.minutes / maxWeeklyMinutes) * 100));
              const isToday = idx === state.weeklyActivity.length - 1;
              return (
                <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-[10px] font-medium text-slate-400">{item.minutes}m</span>
                  <div className="flex h-28 w-full items-end justify-center rounded-lg bg-white/[0.03] p-1">
                    <div
                      className={`w-full rounded-md transition-all duration-500 ${
                        isToday
                          ? 'bg-gradient-to-t from-violet-500 to-cyan-400 shadow-lg shadow-cyan-500/20'
                          : 'bg-gradient-to-t from-indigo-600/70 to-blue-500/70'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span
                    className={`text-[11px] font-medium ${
                      isToday ? 'text-cyan-300' : 'text-slate-400'
                    }`}
                  >
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Access to Study Rooms */}
        <div className="rounded-2xl border border-white/10 bg-[#0d1124] p-5 lg:col-span-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-semibold text-white">
                Quick Access: Virtual Study Rooms
              </h2>
              <p className="text-xs text-slate-400">
                Join an active engineering room and start a shared focus timer
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePage('rooms')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
            >
              <span>All rooms</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {STUDY_ROOMS.slice(0, 3).map((room) => (
              <div
                key={room.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#090d1d] p-4 transition hover:border-violet-500/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-cyan-300">{room.category}</span>
                    <span className="flex items-center gap-1 text-[11px] text-emerald-400">
                      <Users className="h-3 w-3" />
                      {room.participants}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-sm font-semibold text-white">
                    {room.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">
                    {room.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => joinRoom(room.id)}
                  className="mt-4 w-full rounded-xl bg-gradient-to-r from-violet-600/90 to-blue-600/90 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                >
                  Join Room
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom: Today's Daily Goals Preview */}
      <section className="rounded-2xl border border-white/10 bg-[#0d1124] p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Target className="h-5 w-5 text-emerald-400" />
            <div>
              <h2 className="font-display text-base font-semibold text-white">
                Today&apos;s Learning Goals
              </h2>
              <p className="text-xs text-slate-400">
                Check off goals to earn +25 XP bonus per completed task
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActivePage('goals')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
          >
            <span>Manage Goals</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-4 grid gap-2.5 md:grid-cols-2">
          {state.goals.slice(0, 4).map((goal) => (
            <button
              key={goal.id}
              type="button"
              onClick={() => toggleGoal(goal.id)}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                goal.completed
                  ? 'border-emerald-500/25 bg-emerald-500/10'
                  : 'border-white/10 bg-[#090d1d] hover:border-violet-500/40'
              }`}
            >
              <div className="flex items-center gap-3">
                {goal.completed ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                ) : (
                  <Circle className="h-5 w-5 shrink-0 text-slate-500" />
                )}
                <span
                  className={`text-sm font-medium ${
                    goal.completed ? 'text-slate-400 line-through' : 'text-white'
                  }`}
                >
                  {goal.title}
                </span>
              </div>
              <span className="ml-2 shrink-0 rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-medium text-cyan-300">
                {goal.tag}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
