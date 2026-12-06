import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  LEADERBOARD_PEERS,
  STORAGE_KEY,
  STUDY_ROOMS,
  createInitialDemoState,
} from '../data/demoData';
import {
  evaluateAchievements,
  getLevelInfo,
  getSessionXpReward,
} from '../utils/gamification';
import { playCompletionChime } from '../utils/sound';

const FocusForgeContext = createContext(null);

function loadStoredState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialDemoState();
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.user || !Array.isArray(parsed.goals)) {
      return createInitialDemoState();
    }
    return parsed;
  } catch {
    return createInitialDemoState();
  }
}

export function FocusForgeProvider({ children }) {
  const [state, setState] = useState(loadStoredState);
  const [activePage, setActivePage] = useState(() =>
    loadStoredState().isAuthenticated ? 'dashboard' : 'landing'
  );
  const [activeRoomId, setActiveRoomId] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login'); // 'login' | 'signup'
  const [toast, setToast] = useState(null);
  const [rewardBanner, setRewardBanner] = useState(null);

  // Focus Timer State (shared between Quick Focus widget & Virtual Study Room)
  const [timerPreset, setTimerPreset] = useState('25'); // '25' | '50' | 'demo'
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const completingRef = useRef(false);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const showToast = (message, tone = 'info') => {
    setToast({ id: Date.now(), message, tone });
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(t);
  }, [toast]);

  const getPresetSeconds = (preset) => {
    if (preset === '50') return 50 * 60;
    if (preset === 'demo') return 5;
    return 25 * 60;
  };

  const selectTimerPreset = (preset) => {
    setIsTimerRunning(false);
    setTimerPreset(preset);
    setSecondsLeft(getPresetSeconds(preset));
  };

  const startTimer = () => {
    if (secondsLeft <= 0) {
      setSecondsLeft(getPresetSeconds(timerPreset));
    }
    setIsTimerRunning(true);
  };

  const pauseTimer = () => {
    setIsTimerRunning(false);
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setSecondsLeft(getPresetSeconds(timerPreset));
  };

  const completeFocusSession = (presetUsed, roomIdUsed) => {
    if (completingRef.current) return;
    completingRef.current = true;

    const creditedMinutes = presetUsed === '50' ? 50 : 25;
    const xpEarned = getSessionXpReward(creditedMinutes);
    const roomObj = STUDY_ROOMS.find((r) => r.id === roomIdUsed);
    const roomLabel = roomObj ? roomObj.name : 'Solo Quick Focus';

    if (soundEnabled) {
      playCompletionChime();
    }

    setState((prev) => {
      const prevLevel = getLevelInfo(prev.user.xp).level;
      const prevUnlockedIds = new Set(
        evaluateAchievements(prev)
          .filter((a) => a.unlocked)
          .map((a) => a.id)
      );

      const updatedUser = {
        ...prev.user,
        xp: prev.user.xp + xpEarned,
        weeklyXp: prev.user.weeklyXp + xpEarned,
        totalSessions: prev.user.totalSessions + 1,
        totalMinutes: prev.user.totalMinutes + creditedMinutes,
        todayMinutes: prev.user.todayMinutes + creditedMinutes,
        has50MinSession: prev.user.has50MinSession || creditedMinutes >= 50,
      };

      const updatedActivity = prev.weeklyActivity.map((entry, idx) =>
        idx === prev.weeklyActivity.length - 1
          ? { ...entry, minutes: entry.minutes + creditedMinutes }
          : entry
      );

      const newHistoryItem = {
        id: `sess-${Date.now()}`,
        roomName: roomLabel,
        durationMinutes: creditedMinutes,
        xpEarned,
        timestamp: 'Just now',
      };

      const nextState = {
        ...prev,
        user: updatedUser,
        weeklyActivity: updatedActivity,
        sessionHistory: [newHistoryItem, ...prev.sessionHistory].slice(0, 12),
      };

      const newLevel = getLevelInfo(updatedUser.xp).level;
      const newlyUnlocked = evaluateAchievements(nextState).filter(
        (a) => a.unlocked && !prevUnlockedIds.has(a.id)
      );

      setRewardBanner({
        xpEarned,
        creditedMinutes,
        roomLabel,
        leveledUp: newLevel > prevLevel,
        newLevel,
        newlyUnlocked,
      });

      return nextState;
    });

    setTimeout(() => {
      completingRef.current = false;
    }, 300);
  };

  // Timer tick effect
  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          completeFocusSession(timerPreset, activeRoomId);
          return getPresetSeconds(timerPreset);
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning, timerPreset, activeRoomId, soundEnabled]);

  // Auth & Navigation
  const openAuthModal = (mode = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const enterAppAsDemo = (targetPage = 'dashboard') => {
    setState((prev) => ({ ...prev, isAuthenticated: true }));
    setAuthModalOpen(false);
    setActivePage(targetPage);
  };

  const signUpPrototype = ({ name, email, branch }) => {
    const cleanName = name.trim() || 'Parag Sharma';
    const cleanEmail = email.trim() || 'student@jecrcu.edu.in';
    const cleanBranch = branch.trim() || 'B.Tech CSE • Sem 4';
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: {
        ...prev.user,
        name: cleanName,
        email: cleanEmail,
        branch: cleanBranch,
      },
    }));
    setAuthModalOpen(false);
    setActivePage('dashboard');
    showToast(`Welcome to FocusForge, ${cleanName}!`, 'success');
  };

  const navigateTo = (page) => {
    if (page !== 'rooms') {
      // Keep timer running if they switch pages, just clear room view if leaving rooms
    }
    setActivePage(page);
  };

  const joinRoom = (roomId) => {
    const room = STUDY_ROOMS.find((r) => r.id === roomId);
    if (!room) return;
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: {
        ...prev.user,
        roomsJoinedCount: prev.user.roomsJoinedCount + 1,
      },
    }));
    setActiveRoomId(roomId);
    setActivePage('rooms');
    showToast(`Joined ${room.name} room`, 'success');
  };

  const leaveRoom = () => {
    setActiveRoomId(null);
  };

  // Goals CRUD
  const addGoal = (title, tag = 'General') => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const newGoal = {
      id: `goal-${Date.now()}`,
      title: trimmed,
      tag: tag.trim() || 'General',
      completed: false,
      xpReward: 25,
      rewarded: false,
    };
    setState((prev) => ({
      ...prev,
      goals: [newGoal, ...prev.goals],
    }));
    showToast('Learning goal added!', 'success');
  };

  const toggleGoal = (goalId) => {
    let awardedXp = 0;
    setState((prev) => {
      const updatedGoals = prev.goals.map((goal) => {
        if (goal.id !== goalId) return goal;
        const nextCompleted = !goal.completed;
        if (nextCompleted && !goal.rewarded) {
          awardedXp = goal.xpReward || 25;
          return { ...goal, completed: true, rewarded: true };
        }
        return { ...goal, completed: nextCompleted };
      });

      return {
        ...prev,
        goals: updatedGoals,
        user: {
          ...prev.user,
          xp: prev.user.xp + awardedXp,
          weeklyXp: prev.user.weeklyXp + awardedXp,
        },
      };
    });

    if (awardedXp > 0) {
      showToast(`Goal completed! +${awardedXp} XP earned`, 'success');
    }
  };

  const deleteGoal = (goalId) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId),
    }));
  };

  const updateProfile = (updates) => {
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        ...updates,
      },
    }));
    showToast('Profile updated!', 'success');
  };

  const resetDemoData = () => {
    setIsTimerRunning(false);
    setTimerPreset('25');
    setSecondsLeft(25 * 60);
    setActiveRoomId(null);
    setRewardBanner(null);
    const fresh = createInitialDemoState();
    fresh.isAuthenticated = true;
    setState(fresh);
    showToast('Demo data reset to initial JECRC student state.', 'info');
  };

  // Derived Gamification & Leaderboard
  const levelInfo = useMemo(() => getLevelInfo(state.user.xp), [state.user.xp]);
  const achievements = useMemo(() => evaluateAchievements(state), [state]);

  const leaderboard = useMemo(() => {
    const initials = state.user.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0].toUpperCase())
      .join('');

    const currentUserRow = {
      id: 'current-user',
      name: state.user.name,
      initials: initials || 'PS',
      branch: state.user.branch,
      weeklyXp: state.user.weeklyXp,
      totalXp: state.user.xp,
      streak: state.user.streak,
      hours: Number((state.user.totalMinutes / 60).toFixed(1)),
      isCurrentUser: true,
    };

    return [...LEADERBOARD_PEERS, currentUserRow]
      .sort((a, b) => b.weeklyXp - a.weeklyXp)
      .map((entry, idx) => ({ ...entry, rank: idx + 1 }));
  }, [state.user]);

  const currentUserRank = useMemo(
    () => leaderboard.find((r) => r.isCurrentUser)?.rank || 1,
    [leaderboard]
  );

  const value = {
    state,
    activePage,
    setActivePage: navigateTo,
    activeRoomId,
    setActiveRoomId,
    joinRoom,
    leaveRoom,
    authModalOpen,
    setAuthModalOpen,
    authModalMode,
    openAuthModal,
    enterAppAsDemo,
    signUpPrototype,
    addGoal,
    toggleGoal,
    deleteGoal,
    updateProfile,
    resetDemoData,
    levelInfo,
    achievements,
    leaderboard,
    currentUserRank,
    // Timer
    timerPreset,
    selectTimerPreset,
    secondsLeft,
    totalPresetSeconds: getPresetSeconds(timerPreset),
    isTimerRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    soundEnabled,
    setSoundEnabled,
    toast,
    showToast,
    rewardBanner,
    setRewardBanner,
  };

  return (
    <FocusForgeContext.Provider value={value}>
      {children}
    </FocusForgeContext.Provider>
  );
}

export function useFocusForge() {
  const ctx = useContext(FocusForgeContext);
  if (!ctx) throw new Error('useFocusForge must be used within FocusForgeProvider');
  return ctx;
}
