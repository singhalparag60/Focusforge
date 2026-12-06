import React from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Crown,
  Flame,
  Lock,
  Target,
  Trophy,
  Users,
  Waves,
  Zap,
} from 'lucide-react';
import { useFocusForge } from '../context/FocusForgeContext';

const ICON_MAP = {
  Flame,
  Waves,
  Zap,
  Target,
  Users,
  Clock,
  Trophy,
  Crown,
};

export default function AchievementsView() {
  const { state, levelInfo, achievements } = useFocusForge();
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Gamification &amp; Achievements
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Earn XP from study sprints and goals to level up and unlock engineering milestones.
        </p>
      </div>

      {/* Level Progression Card */}
      <div className="rounded-3xl border border-violet-500/30 bg-gradient-to-r from-[#131736] via-[#0f1530] to-[#0c1a33] p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
              Current Rank
            </span>
            <div className="mt-1 flex items-center gap-3">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Level {levelInfo.level} • {levelInfo.title}
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-300">
              Total Earned: <strong className="text-white">{state.user.xp.toLocaleString()} XP</strong>{' '}
              • {levelInfo.xpToNext} XP needed for Level {levelInfo.level + 1}
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/25 px-5 py-3">
            <Award className="h-7 w-7 text-amber-400" />
            <div>
              <div className="font-display text-xl font-bold text-white">
                {unlockedCount} / {achievements.length}
              </div>
              <div className="text-[11px] text-slate-400">Badges Unlocked</div>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-1.5 flex justify-between text-xs font-medium text-slate-300">
            <span>Level {levelInfo.level} Progress</span>
            <span>
              {levelInfo.currentLevelXp} / {levelInfo.nextLevelXp} XP ({levelInfo.progressPercent}%)
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${levelInfo.progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Achievement Badges Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((badge) => {
          const IconComp = ICON_MAP[badge.icon] || Award;
          return (
            <div
              key={badge.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                badge.unlocked
                  ? 'border-violet-500/40 bg-[#0e1329]'
                  : 'border-white/10 bg-[#0a0e1e]/80 opacity-75'
              }`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      badge.unlocked
                        ? `bg-gradient-to-br ${badge.accent} text-white shadow-lg`
                        : 'bg-white/5 text-slate-500'
                    }`}
                  >
                    <IconComp className="h-6 w-6" />
                  </div>
                  {badge.unlocked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      Unlocked
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-slate-400">
                      <Lock className="h-3 w-3" />
                      Locked
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-base font-bold text-white">
                  {badge.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{badge.description}</p>
              </div>

              <div className="mt-4 border-t border-white/10 pt-3 text-[11px] font-medium text-cyan-300">
                {badge.progress}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
