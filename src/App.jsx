import React from 'react';
import { FocusForgeProvider, useFocusForge } from './context/FocusForgeContext';
import LandingPage from './components/LandingPage';
import AuthModal from './components/AuthModal';
import RewardModal from './components/RewardModal';
import AppShell from './components/AppShell';
import DashboardView from './components/DashboardView';
import StudyRoomsView from './components/StudyRoomsView';
import GoalsView from './components/GoalsView';
import LeaderboardView from './components/LeaderboardView';
import AchievementsView from './components/AchievementsView';
import ProfileView from './components/ProfileView';

function FocusForgeRouter() {
  const { activePage } = useFocusForge();

  if (activePage === 'landing') {
    return (
      <>
        <LandingPage />
        <AuthModal />
      </>
    );
  }

  let content = <DashboardView />;
  if (activePage === 'rooms') content = <StudyRoomsView />;
  else if (activePage === 'goals') content = <GoalsView />;
  else if (activePage === 'leaderboard') content = <LeaderboardView />;
  else if (activePage === 'achievements') content = <AchievementsView />;
  else if (activePage === 'profile') content = <ProfileView />;

  return (
    <>
      <AppShell>{content}</AppShell>
      <AuthModal />
      <RewardModal />
    </>
  );
}

export default function App() {
  return (
    <FocusForgeProvider>
      <FocusForgeRouter />
    </FocusForgeProvider>
  );
}
