import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Info,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { STUDY_ROOMS } from '../data/demoData';
import { useFocusForge } from '../context/FocusForgeContext';
import { formatTime } from './AppShell';

export default function StudyRoomsView() {
  const {
    state,
    activeRoomId,
    joinRoom,
    leaveRoom,
    timerPreset,
    selectTimerPreset,
    secondsLeft,
    totalPresetSeconds,
    isTimerRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    soundEnabled,
    setSoundEnabled,
  } = useFocusForge();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Programming', 'Full-Stack', 'Competitive', 'Algorithms', 'Academics'];

  const filteredRooms = useMemo(() => {
    return STUDY_ROOMS.filter((room) => {
      const matchesCategory = selectedCategory === 'All' || room.category === selectedCategory;
      const matchesSearch =
        room.name.toLowerCase().includes(search.toLowerCase()) ||
        room.description.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const activeRoom = STUDY_ROOMS.find((r) => r.id === activeRoomId);

  // Shared Focus Session Interface when inside a room
  if (activeRoom) {
    const progressPct =
      totalPresetSeconds > 0
        ? Math.min(100, Math.max(0, ((totalPresetSeconds - secondsLeft) / totalPresetSeconds) * 100))
        : 0;
    const radius = 104;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progressPct / 100) * circumference;

    return (
      <div className="space-y-6">
        {/* Room Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={leaveRoom}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0d1124] px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Rooms</span>
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {activeRoom.name}
                </h1>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${activeRoom.badgeColor}`}
                >
                  {activeRoom.category}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Hosted by {activeRoom.host} • {activeRoom.participants + 1} participants in session
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-cyan-500/25 bg-cyan-500/10 px-3 py-1.5 text-xs text-cyan-200">
            <Info className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
            <span>Prototype Room: Peer statuses are simulated locally</span>
          </div>
        </div>

        {/* Main Split: Shared Focus Timer + Peer Roster */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Focus Timer Card */}
          <div className="flex flex-col items-center justify-between rounded-3xl border border-white/10 bg-[#0d1124] p-6 sm:p-8 lg:col-span-2">
            <div className="flex w-full flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                  Shared Focus Session
                </span>
                <p className="mt-0.5 text-xs text-slate-400">
                  Complete a session to earn XP and update your weekly rank.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Chime On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-slate-500" />
                    <span>Muted</span>
                  </>
                )}
              </button>
            </div>

            {/* Preset Tabs */}
            <div className="mt-6 flex flex-wrap justify-center gap-2 rounded-2xl border border-white/10 bg-[#080b18] p-1.5">
              {[
                { id: '25', label: '25 Min Pomodoro', xp: '+100 XP' },
                { id: '50', label: '50 Min Deep Work', xp: '+220 XP' },
                { id: 'demo', label: 'Demo 5s (Eval)', xp: '+100 XP' },
              ].map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => selectTimerPreset(preset.id)}
                  className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    timerPreset === preset.id
                      ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>{preset.label}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                      timerPreset === preset.id
                        ? 'bg-white/20 text-white'
                        : 'bg-white/5 text-cyan-300'
                    }`}
                  >
                    {preset.xp}
                  </span>
                </button>
              ))}
            </div>

            {/* Circular Timer Ring */}
            <div className="relative my-8 flex h-64 w-64 items-center justify-center">
              <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 240 240">
                <circle
                  cx="120"
                  cy="120"
                  r={radius}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="12"
                  fill="transparent"
                />
                <defs>
                  <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
                <circle
                  cx="120"
                  cy="120"
                  r={radius}
                  stroke="url(#timerGrad)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-500"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-cyan-300">
                  {isTimerRunning ? 'Focusing Now' : 'Ready to Forge'}
                </span>
                <div className="mt-1 font-display text-5xl font-bold tracking-wider text-white">
                  {formatTime(secondsLeft)}
                </div>
                <span className="mt-2 inline-flex items-center gap-1 text-xs text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                  Reward: {timerPreset === '50' ? '+220 XP' : '+100 XP'}
                </span>
              </div>
            </div>

            {/* Start / Pause / Reset Controls */}
            <div className="flex w-full max-w-sm items-center gap-3">
              <button
                type="button"
                onClick={isTimerRunning ? pauseTimer : startTimer}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110"
              >
                {isTimerRunning ? (
                  <>
                    <Pause className="h-4 w-4" />
                    <span>Pause Session</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    <span>Start Focus</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={resetTimer}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Room Participants Sidebar */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0d1124] p-5">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-white">
                  Studying With You
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                  <Users className="h-3 w-3" />
                  {activeRoom.participants + 1} online
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{activeRoom.description}</p>

              <div className="mt-5 space-y-2.5">
                {/* Current User Row */}
                <div className="flex items-center justify-between rounded-xl border border-violet-500/40 bg-violet-500/15 px-3.5 py-2.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-xs font-bold text-white">
                      You
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">{state.user.name}</div>
                      <div className="text-[11px] text-violet-200">
                        {isTimerRunning ? `Focusing • ${formatTime(secondsLeft)}` : 'Ready in room'}
                      </div>
                    </div>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>

                {/* Simulated Peers */}
                {activeRoom.activePeers.map((peer) => (
                  <div
                    key={peer.name}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-[#090d1d] px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#151b36] text-xs font-semibold text-slate-200">
                        {peer.initials}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-200">{peer.name}</div>
                        <div className="text-[11px] text-slate-400">{peer.status}</div>
                      </div>
                    </div>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        peer.active ? 'bg-emerald-400' : 'bg-amber-400'
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-[#090d1d] p-3.5 text-xs text-slate-400">
              <strong className="text-slate-200">Tip for EDP Demo:</strong> Use the{' '}
              <span className="text-cyan-300">Demo 5s (Eval)</span> preset above to complete a live
              session in 5 seconds and watch XP, total hours, and leaderboard rank update!
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Room Directory View
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Virtual Study Rooms
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Pick an engineering track, join peers, and run a 25 or 50-minute focus sprint.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter rooms..."
            className="w-full rounded-xl border border-white/10 bg-[#0d1124] py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow'
                : 'border border-white/10 bg-[#0d1124] text-slate-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Room Cards Grid */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredRooms.map((room) => (
          <div
            key={room.id}
            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1124] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-violet-500/40"
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${room.badgeColor}`}
                >
                  {room.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  {room.participants} studying
                </span>
              </div>

              <h3 className="mt-3.5 font-display text-lg font-bold text-white">{room.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{room.description}</p>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-cyan-400" />
                  {room.focusMode}
                </span>
                <span>Host: {room.host}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => joinRoom(room.id)}
              className={`mt-5 w-full rounded-xl bg-gradient-to-r ${room.accent} py-2.5 text-xs font-semibold text-white shadow-lg transition hover:brightness-110`}
            >
              Join Room
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
