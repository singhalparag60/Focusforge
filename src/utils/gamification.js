export const XP_PER_LEVEL = 500;

export function getLevelInfo(xp = 0) {
  const safeXp = Math.max(0, Math.floor(xp));
  const level = Math.floor(safeXp / XP_PER_LEVEL) + 1;
  const currentLevelXp = safeXp % XP_PER_LEVEL;
  const nextLevelXp = XP_PER_LEVEL;
  const progressPercent = Math.min(100, Math.round((currentLevelXp / nextLevelXp) * 100));
  const xpToNext = nextLevelXp - currentLevelXp;

  let title = 'Focus Initiate';
  if (level >= 10) title = 'Forge Grandmaster';
  else if (level >= 7) title = 'Deep Work Architect';
  else if (level >= 5) title = 'Sprint Specialist';
  else if (level >= 3) title = 'Code Apprentice';

  return {
    level,
    title,
    currentLevelXp,
    nextLevelXp,
    progressPercent,
    xpToNext,
  };
}

export function getSessionXpReward(presetMinutes) {
  if (presetMinutes >= 50) return 220;
  return 100;
}

export const ACHIEVEMENT_DEFINITIONS = [
  {
    id: 'first-spark',
    title: 'First Spark',
    description: 'Complete your first focus session in FocusForge.',
    icon: 'Flame',
    accent: 'from-amber-400 to-orange-500',
    xpBonus: 50,
    check: (state) => state.user.totalSessions >= 1,
    progressText: (state) => `${Math.min(state.user.totalSessions, 1)} / 1 session`,
  },
  {
    id: 'deep-diver',
    title: 'Deep Diver',
    description: 'Finish a 50-minute deep work focus block.',
    icon: 'Waves',
    accent: 'from-cyan-400 to-blue-500',
    xpBonus: 100,
    check: (state) => Boolean(state.user.has50MinSession),
    progressText: (state) => (state.user.has50MinSession ? 'Unlocked (50m)' : '0 / 1 50m session'),
  },
  {
    id: 'streak-keeper',
    title: 'Streak Keeper',
    description: 'Maintain an active 5-day focus streak.',
    icon: 'Zap',
    accent: 'from-violet-400 to-purple-600',
    xpBonus: 120,
    check: (state) => state.user.streak >= 5,
    progressText: (state) => `${Math.min(state.user.streak, 5)} / 5 days`,
  },
  {
    id: 'goal-crusher',
    title: 'Goal Crusher',
    description: 'Complete 3 or more daily learning goals.',
    icon: 'Target',
    accent: 'from-emerald-400 to-teal-500',
    xpBonus: 75,
    check: (state) => state.goals.filter((g) => g.completed).length >= 3,
    progressText: (state) =>
      `${Math.min(state.goals.filter((g) => g.completed).length, 3)} / 3 goals`,
  },
  {
    id: 'room-regular',
    title: 'Peer Catalyst',
    description: 'Join a virtual study room and focus alongside peers.',
    icon: 'Users',
    accent: 'from-blue-400 to-indigo-500',
    xpBonus: 60,
    check: (state) => state.user.roomsJoinedCount >= 1,
    progressText: (state) => `${Math.min(state.user.roomsJoinedCount, 1)} / 1 room`,
  },
  {
    id: 'century-focus',
    title: '15-Hour Club',
    description: 'Accumulate 15 total focused study hours.',
    icon: 'Clock',
    accent: 'from-pink-400 to-rose-500',
    xpBonus: 150,
    check: (state) => state.user.totalMinutes >= 900,
    progressText: (state) => `${(state.user.totalMinutes / 60).toFixed(1)} / 15.0 hrs`,
  },
  {
    id: 'xp-titan',
    title: 'XP Titan',
    description: 'Reach 3,500 total XP across focus and goals.',
    icon: 'Trophy',
    accent: 'from-yellow-400 to-amber-500',
    xpBonus: 200,
    check: (state) => state.user.xp >= 3500,
    progressText: (state) => `${Math.min(state.user.xp, 3500)} / 3,500 XP`,
  },
  {
    id: 'level-8',
    title: 'Level 8 Ascendant',
    description: 'Reach Level 8 in your FocusForge engineering journey.',
    icon: 'Crown',
    accent: 'from-fuchsia-400 to-violet-500',
    xpBonus: 250,
    check: (state) => getLevelInfo(state.user.xp).level >= 8,
    progressText: (state) => `Level ${Math.min(getLevelInfo(state.user.xp).level, 8)} / 8`,
  },
];

export function evaluateAchievements(state) {
  return ACHIEVEMENT_DEFINITIONS.map((def) => ({
    ...def,
    unlocked: def.check(state),
    progress: def.progressText(state),
  }));
}
