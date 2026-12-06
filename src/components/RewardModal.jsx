import React from 'react';
import { Award, Sparkles, TrendingUp, X } from 'lucide-react';
import { useFocusForge } from '../context/FocusForgeContext';

export default function RewardModal() {
  const { rewardBanner, setRewardBanner, levelInfo } = useFocusForge();

  if (!rewardBanner) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-violet-500/30 bg-[#0d1124] p-6 text-center shadow-2xl shadow-violet-900/50">
        <div className="pointer-events-none absolute -top-20 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-violet-500/25 blur-3xl" />

        <button
          type="button"
          onClick={() => setRewardBanner(null)}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
          aria-label="Close reward popup"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 shadow-lg shadow-violet-600/40">
          <Sparkles className="h-8 w-8 text-white" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
          Focus Session Complete
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold text-white">
          +{rewardBanner.xpEarned} XP Earned!
        </h3>
        <p className="mt-1.5 text-sm text-slate-300">
          Logged <span className="font-semibold text-white">{rewardBanner.creditedMinutes} mins</span> in{' '}
          <span className="text-violet-300">{rewardBanner.roomLabel}</span>
        </p>

        {rewardBanner.leveledUp && (
          <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-amber-400/30 bg-amber-500/15 px-4 py-2.5 text-sm font-semibold text-amber-200">
            <TrendingUp className="h-4 w-4 text-amber-400" />
            Level Up! You reached Level {rewardBanner.newLevel} ({levelInfo.title})
          </div>
        )}

        {rewardBanner.newlyUnlocked?.length > 0 && (
          <div className="mt-4 space-y-2 text-left">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Achievements Unlocked
            </p>
            {rewardBanner.newlyUnlocked.map((badge) => (
              <div
                key={badge.id}
                className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5"
              >
                <Award className="h-5 w-5 shrink-0 text-emerald-400" />
                <div>
                  <div className="text-sm font-semibold text-white">{badge.title}</div>
                  <div className="text-xs text-emerald-200/80">{badge.description}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setRewardBanner(null)}
          className="mt-6 w-full rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110"
        >
          Keep Going
        </button>
      </div>
    </div>
  );
}
