import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Flame,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Timer,
} from 'lucide-react';
import { useFocusForge } from '../context/FocusForgeContext';

export default function ProfileView() {
  const { state, levelInfo, achievements, updateProfile, resetDemoData } = useFocusForge();

  const [name, setName] = useState(state.user.name);
  const [branch, setBranch] = useState(state.user.branch);
  const [bio, setBio] = useState(state.user.bio);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(state.user.dailyGoalMinutes);

  React.useEffect(() => {
    setName(state.user.name);
    setBranch(state.user.branch);
    setBio(state.user.bio);
    setDailyGoalMinutes(state.user.dailyGoalMinutes);
  }, [state.user]);

  const unlockedBadges = achievements.filter((a) => a.unlocked);

  const initials = state.user.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0].toUpperCase())
    .join('');

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || state.user.name,
      branch: branch.trim() || state.user.branch,
      bio: bio.trim(),
      dailyGoalMinutes: Math.max(25, Math.min(480, Number(dailyGoalMinutes) || 150)),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Student Profile
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Your FocusForge academic identity, cumulative hours, and unlocked badges.
          </p>
        </div>

        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Demo Data</span>
        </button>
      </div>

      {/* Prototype Transparency Banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-cyan-500/25 bg-cyan-500/10 p-4 text-xs text-cyan-100">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
        <div>
          <strong>Prototype Notice (JECRC University EDP Evaluation):</strong> FocusForge runs as a
          self-contained interactive frontend MVP. Study room participants and leaderboard peers are
          pre-populated demo data, and your own XP, goals, and session logs persist locally in{' '}
          <code className="rounded bg-black/30 px-1 py-0.5">localStorage</code>.
        </div>
      </div>

      {/* Profile Header + Stats */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-[#0d1124] p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 font-display text-xl font-bold text-white shadow-lg">
              {initials || 'PS'}
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">{state.user.name}</h2>
              <p className="text-xs text-cyan-300">{state.user.branch}</p>
              <p className="text-[11px] text-slate-400">{state.user.university}</p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-300">{state.user.bio}</p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/10 bg-[#090d1d] p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Timer className="h-3.5 w-3.5 text-violet-400" />
                Sessions
              </div>
              <div className="mt-1 font-display text-xl font-bold text-white">
                {state.user.totalSessions}
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#090d1d] p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Clock className="h-3.5 w-3.5 text-cyan-400" />
                Total Hours
              </div>
              <div className="mt-1 font-display text-xl font-bold text-white">
                {(state.user.totalMinutes / 60).toFixed(1)}h
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#090d1d] p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                Total XP
              </div>
              <div className="mt-1 font-display text-xl font-bold text-white">
                {state.user.xp.toLocaleString()}
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#090d1d] p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                Level
              </div>
              <div className="mt-1 font-display text-xl font-bold text-white">
                Lvl {levelInfo.level}
              </div>
            </div>
          </div>
        </div>

        {/* Editable Profile Form */}
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-3xl border border-white/10 bg-[#0d1124] p-6 lg:col-span-2"
        >
          <h3 className="font-display text-base font-semibold text-white">
            Edit Student Details &amp; Daily Target
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#080b18] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                Branch &amp; Semester
              </label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#080b18] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Daily Focus Goal (minutes)
            </label>
            <input
              type="number"
              min="25"
              max="480"
              step="25"
              value={dailyGoalMinutes}
              onChange={(e) => setDailyGoalMinutes(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#080b18] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500 sm:w-48"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Study Bio</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#080b18] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
          >
            <Save className="h-4 w-4" />
            <span>Save Profile</span>
          </button>
        </form>
      </div>

      {/* Achievements & Session Log */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#0d1124] p-5">
          <div className="mb-4 flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-400" />
            <h3 className="font-display text-base font-semibold text-white">
              Unlocked Achievements ({unlockedBadges.length})
            </h3>
          </div>
          <div className="space-y-2.5">
            {unlockedBadges.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-2.5"
              >
                <div>
                  <div className="text-sm font-semibold text-white">{b.title}</div>
                  <div className="text-xs text-slate-300">{b.description}</div>
                </div>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0d1124] p-5">
          <div className="mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-cyan-400" />
            <h3 className="font-display text-base font-semibold text-white">
              Recent Focus Sessions
            </h3>
          </div>
          <div className="space-y-2.5">
            {state.sessionHistory.slice(0, 6).map((sess) => (
              <div
                key={sess.id}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#090d1d] px-4 py-2.5"
              >
                <div>
                  <div className="text-sm font-medium text-white">{sess.roomName}</div>
                  <div className="text-[11px] text-slate-400">
                    {sess.durationMinutes} mins • {sess.timestamp}
                  </div>
                </div>
                <span className="rounded-lg bg-violet-500/15 px-2.5 py-1 text-xs font-semibold text-violet-300">
                  +{sess.xpEarned} XP
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
