import React from 'react';
import { Crown, Flame, Info, Medal, Trophy } from 'lucide-react';
import { useFocusForge } from '../context/FocusForgeContext';

export default function LeaderboardView() {
  const { leaderboard, currentUserRank } = useFocusForge();
  const topThree = leaderboard.slice(0, 3);

  const podiumColors = [
    'border-amber-400/40 bg-gradient-to-b from-amber-500/20 to-[#0d1124]',
    'border-slate-300/30 bg-gradient-to-b from-slate-400/15 to-[#0d1124]',
    'border-orange-400/30 bg-gradient-to-b from-orange-500/15 to-[#0d1124]',
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Weekly Campus Leaderboard
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Compete with peers on weekly focus XP. Complete sessions or goals to climb live!
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-2xl border border-violet-500/30 bg-violet-500/15 px-4 py-2 text-xs font-semibold text-violet-200">
          <Trophy className="h-4 w-4 text-amber-400" />
          <span>Your Current Rank: #{currentUserRank}</span>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="grid gap-4 md:grid-cols-3">
        {topThree.map((entry, idx) => (
          <div
            key={entry.id}
            className={`relative rounded-2xl border p-5 ${podiumColors[idx]} ${
              entry.isCurrentUser ? 'ring-2 ring-cyan-400/60' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                {idx === 0 ? <Crown className="h-4 w-4" /> : <Medal className="h-4 w-4" />}
                Rank #{entry.rank}
              </span>
              {entry.isCurrentUser && (
                <span className="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300">
                  YOU
                </span>
              )}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 font-display text-sm font-bold text-white">
                {entry.initials}
              </div>
              <div>
                <div className="font-display text-base font-bold text-white">{entry.name}</div>
                <div className="text-xs text-slate-400">{entry.branch}</div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
              <span className="font-semibold text-violet-300">
                {entry.weeklyXp.toLocaleString()} XP
              </span>
              <span className="flex items-center gap-1 text-amber-300">
                <Flame className="h-3.5 w-3.5" />
                {entry.streak}d streak
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Full Leaderboard Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1124]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-[#090d1d] text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Rank</th>
                <th className="px-5 py-3.5">Student</th>
                <th className="px-5 py-3.5">Streak</th>
                <th className="px-5 py-3.5">Study Hours</th>
                <th className="px-5 py-3.5 text-right">Weekly XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {leaderboard.map((student) => (
                <tr
                  key={student.id}
                  className={
                    student.isCurrentUser
                      ? 'bg-gradient-to-r from-violet-600/20 via-blue-600/15 to-cyan-500/15'
                      : 'hover:bg-white/[0.02]'
                  }
                >
                  <td className="px-5 py-3.5 font-display font-bold text-white">
                    #{student.rank}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          student.isCurrentUser
                            ? 'bg-gradient-to-br from-violet-500 to-cyan-400 text-white'
                            : 'bg-[#151b36] text-slate-200'
                        }`}
                      >
                        {student.initials}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 font-semibold text-white">
                          <span>{student.name}</span>
                          {student.isCurrentUser && (
                            <span className="rounded-md bg-cyan-500/20 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
                              YOU
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400">{student.branch}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-300">
                      <Flame className="h-3.5 w-3.5" />
                      {student.streak}d
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-300">{student.hours}h</td>
                  <td className="px-5 py-3.5 text-right font-display font-bold text-cyan-300">
                    {student.weeklyXp.toLocaleString()} XP
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0d1124] px-4 py-3 text-xs text-slate-400">
        <Info className="h-4 w-4 shrink-0 text-cyan-400" />
        <span>
          Demo leaderboard populated with sample JECRC engineering peers. Your own XP updates
          dynamically whenever you finish a focus timer or check off a goal.
        </span>
      </div>
    </div>
  );
}
