import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { levelRoadmap, achievementBadges, avatarOptions } from '../../data/levelData';
import { useLevelProgress } from '../../hooks/useLevelProgress';
import LevelHero from '../../components/LevelHero/LevelHero';
import NextLevelRewardCard from '../../components/NextLevelReward/NextLevelRewardCard';
import LevelRoadmap from '../../components/LevelRoadmap/LevelRoadmap';
import GameContainer from '../../components/PlayAndEarn/GameContainer';
import EarnMoreXP from '../../components/EarnMoreXP/EarnMoreXP';
import XPActivity from '../../components/XPActivity/XPActivity';
import LevelUpModal from '../../components/LevelUpModal/LevelUpModal';
import LevelInfoModal from '../../components/LevelInfo/LevelInfoModal';
import BottomNavBar from '../../components/Navigation/BottomNavBar';
import LoadingSkeleton from '../../components/States/LoadingSkeleton';
import ErrorState from '../../components/States/ErrorState';
import AchievementsPanel from '../../components/Achievements/AchievementsPanel';
import RewardsCenter from '../../components/RewardsCenter/RewardsCenter';
import LeaderboardPanel from '../../components/Leaderboard/LeaderboardPanel';
import ProfilePanel from '../../components/Profile/ProfilePanel';
import { VECoin } from '../../components/Badges/VECoin';
import { GemCrystal } from '../../components/Badges/GemCrystal';
import { soundEffects } from '../../utils/audio';

import {
  Sparkles,
  Volume2,
  VolumeX,
  Gamepad2,
  Zap,
  CheckCircle2,
  Flame,
  ArrowRight,
  Compass,
  Award,
  Gift,
  Trophy,
  Home
} from 'lucide-react';

export const LevelDashboard = () => {
  const {
    userData,
    activitiesList,
    recentActivitiesList,
    dailyChecklist,
    unlockedBadgeIds,
    claimedRewardIds,
    dailyBonusClaimed,
    activeBooster,
    isLoading,
    error,
    uiPreviewMode,
    setUiPreviewMode,
    pendingLevelUp,
    setPendingLevelUp,
    achievementToast,
    setAchievementToast,
    vaultReveal,
    setVaultReveal,
    retryLoad,
    handleGameRewardEarned,
    handleClaimActivityReward,
    handleCompleteMissionItem,
    handleClaimLevelUp,
    handleClaimRewardItem,
    handleClaimDailyBonus,
    handleActivateBooster,
    handleUpdateProfile,
    handleResetProgress
  } = useLevelProgress();

  const [activeView, setActiveView] = useState('dashboard'); // 'dashboard' | 'badges' | 'rewards' | 'leaderboard' | 'profile'
  const [isMuted, setIsMuted] = useState(false);
  const [isLevelUpModalOpen, setIsLevelUpModalOpen] = useState(false);
  const [levelInfoModal, setLevelInfoModal] = useState({ isOpen: false, type: 'level' });
  const [selectedGameMode, setSelectedGameMode] = useState('catcher');
  const [gameUnavailablePreview, setGameUnavailablePreview] = useState(false);

  const getTimeBasedGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      return {
        text: 'Good Morning',
        icon: '🌅',
        subtitle: 'Track your level journey, unlock milestone vaults, and climb the ranks.'
      };
    } else if (hour >= 12 && hour < 17) {
      return {
        text: 'Good Afternoon',
        icon: '☀️',
        subtitle: 'Keep your streak alive! Play arcade rounds and accelerate your next tier unlock.'
      };
    } else if (hour >= 17 && hour < 22) {
      return {
        text: 'Good Evening',
        icon: '🌆',
        subtitle: 'Prime engagement hours! Complete quests and unlock your Diamond Vault.'
      };
    } else {
      return {
        text: 'Welcome Back',
        icon: '🌙',
        subtitle: 'Explore your tier roadmap and collect bonus XP before midnight.'
      };
    }
  };

  const [timeGreeting, setTimeGreeting] = useState(getTimeBasedGreeting);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeGreeting(getTimeBasedGreeting());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (pendingLevelUp) {
      setIsLevelUpModalOpen(true);
    }
  }, [pendingLevelUp]);

  const toggleSound = () => {
    const muted = soundEffects.toggleMute();
    setIsMuted(muted);
  };

  const switchView = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    if (activeView !== 'dashboard') {
      setActiveView('dashboard');
      setTimeout(() => {
        const elem = document.getElementById(id);
        if (elem) elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    if (id === 'overview') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const elem = document.getElementById(id);
    if (elem) {
      const offset = 78;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = elem.getBoundingClientRect().top;
      window.scrollTo({ top: elementRect - bodyRect - offset, behavior: 'smooth' });
    }
  };

  const launchArcadeGame = (mode = 'catcher') => {
    setGameUnavailablePreview(false);
    setSelectedGameMode(mode);
    scrollToSection('arcade');
  };

  const currentTierInfo =
    levelRoadmap.find((l) => l.level === userData.currentLevel) || levelRoadmap[4];
  const progressPercent = Math.min(100, Math.round((userData.currentXP / userData.requiredXP) * 100));
  const xpRemaining = Math.max(0, userData.requiredXP - userData.currentXP);
  const activeAvatar = avatarOptions.find((a) => a.id === userData.avatarId) || avatarOptions[0];

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#161827',
        color: '#FFFFFF',
        position: 'relative',
        width: '100%',
        overflowX: 'hidden'
      }}
    >
      {/* Subtle Fintech Atmospheric Glows & Tactical Micro-Grid */}
      <div className="ambient-glow-layer" aria-hidden="true">
        <div className="ambient-orb ambient-orb-gold" />
        <div className="ambient-orb ambient-orb-purple" />
        <div className="ambient-orb ambient-orb-cyan" />
      </div>
      <div className="tactical-grid-overlay" aria-hidden="true" />

      {/* Achievement Unlocked Notification Toast */}
      <AnimatePresence>
        {achievementToast && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.94 }}
            onClick={() => setAchievementToast(null)}
            style={{
              position: 'fixed',
              top: '76px',
              right: '16px',
              zIndex: 10000,
              background: 'linear-gradient(135deg, #1E2442 0%, #111426 100%)',
              border: '1px solid rgba(245, 158, 11, 0.6)',
              borderRadius: '16px',
              padding: '12px 16px',
              boxShadow: '0 16px 36px rgba(0, 0, 0, 0.7), 0 0 22px rgba(245, 158, 11, 0.25)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              maxWidth: '330px',
              cursor: 'pointer'
            }}
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                background: 'rgba(245, 158, 11, 0.18)',
                border: '1px solid rgba(245, 158, 11, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FBBF24',
                flexShrink: 0
              }}
            >
              <Award size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.64rem', fontWeight: 900, color: '#FBBF24', textTransform: 'uppercase', letterSpacing: '0.7px' }}>
                Achievement Unlocked • {achievementToast.rarity}
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: '0.92rem', color: '#FFFFFF' }}>
                {achievementToast.name}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================
          1. RESPONSIVE TOP NAVBAR (Zero Clipping 320px to 4K)
          ======================================================== */}
      <header className="dashboard-top-nav">
        <div
          onClick={() => switchView('dashboard')}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', flexShrink: 0 }}
        >
          <div
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '9px',
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#161827',
              fontWeight: 900,
              fontSize: '0.95rem',
              fontFamily: "'Outfit', sans-serif",
              boxShadow: '0 3px 10px rgba(245, 158, 11, 0.38)'
            }}
          >
            V
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 900,
                  fontSize: '0.98rem',
                  color: '#FFFFFF',
                  letterSpacing: '0.3px',
                  lineHeight: 1.1,
                  whiteSpace: 'nowrap'
                }}
              >
                VELOOP
              </span>
              <span
                className="hide-on-xs"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  color: '#FBBF24',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  whiteSpace: 'nowrap'
                }}
              >
                REWARDS
              </span>
            </div>
            <span
              className="hide-on-mobile"
              style={{
                fontSize: '0.6rem',
                color: '#94A3B8',
                letterSpacing: '0.8px',
                textTransform: 'uppercase',
                fontWeight: 700
              }}
            >
              Level Progression Hub
            </span>
          </div>
        </div>

        {/* Center Desktop Navigation Links */}
        <nav className="desktop-nav-links" aria-label="Main Navigation">
          {[
            { id: 'dashboard', label: 'Level Hub', icon: Home },
            { id: 'badges', label: `Badges (${unlockedBadgeIds.length}/${achievementBadges.length})`, icon: Award },
            { id: 'rewards', label: 'Rewards', icon: Gift },
            { id: 'leaderboard', label: 'Leaderboard', icon: Trophy }
          ].map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => switchView(item.id)}
                style={{
                  background: active ? 'rgba(245, 158, 11, 0.16)' : 'none',
                  color: active ? '#FDE68A' : '#94A3B8',
                  border: active ? '1px solid rgba(245, 158, 11, 0.38)' : '1px solid transparent',
                  borderRadius: '11px',
                  padding: '6px 12px',
                  fontSize: '0.78rem',
                  fontWeight: active ? 800 : 600,
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                  whiteSpace: 'nowrap',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <Icon size={13} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Wallet, Sound & Profile Tools */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
          <div
            onClick={() => switchView('rewards')}
            className="tabular-nums"
            style={{
              background: 'rgba(245, 158, 11, 0.12)',
              border: '1px solid rgba(245, 158, 11, 0.34)',
              borderRadius: '999px',
              padding: '4px 8px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.75rem',
              fontWeight: 800,
              color: '#FDE68A',
              whiteSpace: 'nowrap',
              cursor: 'pointer'
            }}
            title="VE Coins Balance"
          >
            <VECoin size={14} glow={false} />
            <span>{userData.veBalance.toLocaleString()}</span>
            <span style={{ fontSize: '0.64rem', color: '#FBBF24', fontWeight: 700 }} className="hide-on-mobile">
              VEs
            </span>
          </div>

          <div
            onClick={() => switchView('rewards')}
            className="tabular-nums"
            style={{
              background: 'rgba(168, 85, 247, 0.12)',
              border: '1px solid rgba(168, 85, 247, 0.34)',
              borderRadius: '999px',
              padding: '4px 8px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.75rem',
              fontWeight: 800,
              color: '#E9D5FF',
              whiteSpace: 'nowrap',
              cursor: 'pointer'
            }}
            title="Premium Gems Balance"
          >
            <GemCrystal size={13} variant="amethyst" glow={false} />
            <span>{userData.gemsBalance}</span>
            <span style={{ fontSize: '0.64rem', color: '#C084FC', fontWeight: 700 }} className="hide-on-mobile">
              Gems
            </span>
          </div>

          <button
            onClick={toggleSound}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '50%',
              width: '30px',
              height: '30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isMuted ? '#64748B' : '#FBBF24',
              cursor: 'pointer',
              flexShrink: 0
            }}
            title={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            aria-label="Sound Toggle"
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>

          <button
            onClick={() => switchView('profile')}
            className="hide-on-compact"
            style={{
              background: activeView === 'profile' ? 'rgba(245,158,11,0.18)' : 'rgba(255, 255, 255, 0.05)',
              border: activeView === 'profile' ? '1px solid rgba(245,158,11,0.45)' : '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: '24px',
              padding: '3px 9px 3px 4px',
              alignItems: 'center',
              gap: '6px',
              flexShrink: 0,
              cursor: 'pointer',
              color: '#E2E8F0'
            }}
            title="Open Player Profile"
          >
            <div
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                background: activeAvatar.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.68rem',
                fontWeight: 900,
                color: '#FFFFFF'
              }}
            >
              {String(userData.currentLevel).padStart(2, '0')}
            </div>
            <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#E2E8F0' }}>
              {userData.name}
            </span>
          </button>
        </div>
      </header>

      {/* ========================================================
          2. MAIN DASHBOARD BODY
          ======================================================== */}
      <main className="dashboard-main-container">
        {isLoading ? (
          <LoadingSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={retryLoad} />
        ) : (
          <AnimatePresence mode="wait">
            {activeView === 'dashboard' && (
              <motion.div
                key="dashboard-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                {/* Welcome Greeting Header */}
                <div
                  id="overview"
                  style={{
                    marginBottom: '20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}
                >
                  <div style={{ flex: 1, minWidth: '230px' }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: 'rgba(245, 158, 11, 0.12)',
                        border: '1px solid rgba(245, 158, 11, 0.34)',
                        padding: '3px 9px',
                        borderRadius: '7px',
                        marginBottom: '7px'
                      }}
                    >
                      <Sparkles size={11} color="#FBBF24" />
                      <span style={{ fontSize: '0.64rem', fontWeight: 800, color: '#FBBF24', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        {currentTierInfo.name.toUpperCase()} • LEVEL {String(userData.currentLevel).padStart(2, '0')} ACTIVE
                      </span>
                    </div>

                    <h1
                      style={{
                        fontFamily: "'Outfit', sans-serif",
                        fontSize: 'clamp(1.22rem, 4vw, 1.9rem)',
                        fontWeight: 900,
                        color: '#FFFFFF',
                        margin: 0,
                        letterSpacing: '-0.3px',
                        lineHeight: 1.2
                      }}
                    >
                      {timeGreeting.text}, {userData.name}!&nbsp;{timeGreeting.icon}
                    </h1>

                    <p style={{ color: '#94A3B8', fontSize: '0.82rem', margin: '4px 0 0', lineHeight: 1.4 }}>
                      {timeGreeting.subtitle}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', flexShrink: 0 }}>
                    <button
                      onClick={() => switchView('badges')}
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.14)',
                        color: '#E2E8F0',
                        padding: '6px 12px',
                        borderRadius: '11px',
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      <Award size={13} color="#FBBF24" />
                      <span>{unlockedBadgeIds.length}/{achievementBadges.length} Badges</span>
                    </button>

                    <button
                      onClick={() => {
                        setPendingLevelUp(null);
                        setIsLevelUpModalOpen(true);
                      }}
                      style={{
                        background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.22) 0%, rgba(126, 34, 206, 0.34) 100%)',
                        border: '1px solid rgba(168, 85, 247, 0.45)',
                        color: '#E9D5FF',
                        padding: '6px 13px',
                        borderRadius: '11px',
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        boxShadow: '0 4px 12px rgba(168, 85, 247, 0.22)'
                      }}
                    >
                      <Sparkles size={13} color="#C084FC" />
                      <span>Level-Up Preview</span>
                    </button>
                  </div>
                </div>

                {/* Executive 4-Card Tactical HUD Telemetry Strip */}
                <div className="telemetry-strip" aria-label="Daily Boost Telemetry">
                  <div className="telemetry-card telemetry-card-accent" style={{ '--accent-color': '#F59E0B' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: 'rgba(245, 158, 11, 0.16)',
                        border: '1px solid rgba(245, 158, 11, 0.36)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#FBBF24',
                        flexShrink: 0
                      }}
                    >
                      <Zap size={17} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.64rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: 800 }}>
                        Today&apos;s XP
                      </div>
                      <div className="tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.08rem', fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15 }}>
                        +{userData.todayXPEarned} <span style={{ fontSize: '0.7rem', color: '#FBBF24' }}>XP</span>
                      </div>
                    </div>
                  </div>

                  <div className="telemetry-card telemetry-card-accent" style={{ '--accent-color': '#FBBF24' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: 'rgba(245, 158, 11, 0.16)',
                        border: '1px solid rgba(245, 158, 11, 0.36)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <VECoin size={20} glow={false} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.64rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: 800 }}>
                        Today&apos;s VEs
                      </div>
                      <div className="tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.08rem', fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15 }}>
                        +{userData.todayVEsEarned} <span style={{ fontSize: '0.7rem', color: '#FDE68A' }}>VEs</span>
                      </div>
                    </div>
                  </div>

                  <div className="telemetry-card telemetry-card-accent" style={{ '--accent-color': '#38BDF8' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: 'rgba(56, 189, 248, 0.16)',
                        border: '1px solid rgba(56, 189, 248, 0.36)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#38BDF8',
                        flexShrink: 0
                      }}
                    >
                      <CheckCircle2 size={17} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.64rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: 800 }}>
                        Daily Quests
                      </div>
                      <div className="tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.08rem', fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15 }}>
                        {userData.dailyTasksCompleted} / {userData.dailyTasksTotal}{' '}
                        <span style={{ fontSize: '0.68rem', color: '#38BDF8', fontWeight: 700 }}>Done</span>
                      </div>
                    </div>
                  </div>

                  <div className="telemetry-card telemetry-card-accent" style={{ '--accent-color': '#F97316' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: 'rgba(249, 115, 22, 0.16)',
                        border: '1px solid rgba(249, 115, 22, 0.36)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#F97316',
                        flexShrink: 0
                      }}
                    >
                      <Flame size={17} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.64rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: 800 }}>
                        Combo Streak
                      </div>
                      <div className="tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.08rem', fontWeight: 900, color: '#F97316', lineHeight: 1.15 }}>
                        {userData.streakDays} Days{' '}
                        <span style={{ fontSize: '0.66rem', color: '#FDE68A', background: 'rgba(249, 115, 22, 0.2)', padding: '1px 5px', borderRadius: '4px' }}>
                          {userData.streakMultiplier || 1.25}x
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ========================================================
                    SECTION 1: MASTER PROGRESSION DECK + CONDUIT + ACCELERATOR
                    ======================================================== */}
                <section aria-label="Level Status and Next Reward Vault" className="progression-deck-wrapper">
                  <div className="progression-conduit-bar">
                    <div className="progression-conduit-line" />
                    <Sparkles size={13} color="#FBBF24" style={{ zIndex: 1, flexShrink: 0 }} />
                    <span className="tabular-nums" style={{ fontSize: '0.72rem', fontWeight: 800, color: '#FDE68A', zIndex: 1, letterSpacing: '0.35px' }}>
                      PROGRESSION CONDUIT • {progressPercent}% COMPLETE • {xpRemaining.toLocaleString()} XP TO LEVEL{' '}
                      {String(userData.nextLevel).padStart(2, '0')} VAULT
                    </span>
                    <ArrowRight size={13} color="#C084FC" style={{ zIndex: 1, flexShrink: 0 }} />
                  </div>

                  <div className="responsive-hero-grid">
                    <LevelHero
                      userData={userData}
                      currentTierInfo={currentTierInfo}
                      activeBooster={activeBooster}
                      onOpenLevelInfo={() => setLevelInfoModal({ isOpen: true, type: 'level' })}
                      onTriggerLevelUp={() => {
                        setPendingLevelUp(null);
                        setIsLevelUpModalOpen(true);
                      }}
                    />

                    <NextLevelRewardCard
                      rewardData={userData.nextLevelReward}
                      nextLevel={userData.nextLevel}
                      requiredXP={userData.requiredXP}
                      currentXP={userData.currentXP}
                      onOpenRewardInfo={() => setLevelInfoModal({ isOpen: true, type: 'reward' })}
                    />
                  </div>

                  {/* Recommended Next Action Accelerator Strip */}
                  <div className="accelerator-banner">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '220px', flex: 1 }}>
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '10px',
                          background: 'rgba(245, 158, 11, 0.18)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#FBBF24',
                          flexShrink: 0
                        }}
                      >
                        <Compass size={17} />
                      </div>
                      <div style={{ fontSize: '0.8rem', lineHeight: 1.35 }}>
                        <strong style={{ color: '#FFFFFF' }}>Recommended for You:</strong>{' '}
                        <span style={{ color: '#CBD5E1' }}>
                          You need <strong style={{ color: '#FDE68A' }}>{xpRemaining.toLocaleString()} XP</strong> for{' '}
                          {userData.nextLevelReward?.badgeName || `Level 0${userData.nextLevel}`}. Play XP Catcher, Memory Match, or claim Daily Vault drops!
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        onClick={() => launchArcadeGame('catcher')}
                        style={{
                          background: 'var(--gold-sheen)',
                          color: '#161827',
                          border: 'none',
                          borderRadius: '999px',
                          padding: '7px 14px',
                          fontSize: '0.76rem',
                          fontWeight: 900,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px'
                        }}
                      >
                        <Gamepad2 size={14} /> Play Arcade
                      </button>
                      <button
                        onClick={() => switchView('rewards')}
                        style={{
                          background: 'rgba(168,85,247,0.18)',
                          color: '#E9D5FF',
                          border: '1px solid rgba(168,85,247,0.38)',
                          borderRadius: '999px',
                          padding: '7px 14px',
                          fontSize: '0.76rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        <Gift size={13} /> Rewards Vault
                      </button>
                      <button
                        onClick={() => scrollToSection('earning')}
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          color: '#FFFFFF',
                          border: '1px solid rgba(255,255,255,0.16)',
                          borderRadius: '999px',
                          padding: '7px 14px',
                          fontSize: '0.76rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        <span>Earn More</span>
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </section>

                {/* ========================================================
                    SECTION 2: PROGRESSION JOURNEY ROADMAP (15 Unlockable Tiers)
                    ======================================================== */}
                <section id="progression" aria-label="Progression Journey Roadmap" className="section-spacer">
                  <LevelRoadmap
                    levels={levelRoadmap}
                    currentLevel={userData.currentLevel}
                    currentXP={userData.currentXP}
                  />
                </section>

                {/* ========================================================
                    SECTION 3: PLAY & EARN ARCADE + RECENT XP ACTIVITY
                    ======================================================== */}
                <section
                  id="arcade"
                  aria-label="Play and Earn Arcade and Recent Activity"
                  className="responsive-arcade-grid section-spacer"
                >
                  <div>
                    <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          width: '30px',
                          height: '30px',
                          borderRadius: '9px',
                          background: 'linear-gradient(135deg, #38BDF8 0%, #0284C7 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#0F172A',
                          boxShadow: '0 4px 12px rgba(56, 189, 248, 0.35)'
                        }}
                      >
                        <Gamepad2 size={17} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <h2
                            style={{
                              fontFamily: "'Outfit', sans-serif",
                              fontSize: 'clamp(1.12rem, 3.5vw, 1.32rem)',
                              fontWeight: 900,
                              color: '#FFFFFF',
                              margin: 0,
                              letterSpacing: '-0.2px'
                            }}
                          >
                            Play & Earn Arcade
                          </h2>
                          <span
                            style={{
                              fontSize: '0.62rem',
                              fontWeight: 900,
                              color: '#7DD3FC',
                              background: 'rgba(56, 189, 248, 0.14)',
                              border: '1px solid rgba(56, 189, 248, 0.35)',
                              padding: '2px 7px',
                              borderRadius: '6px',
                              letterSpacing: '0.6px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#38BDF8', boxShadow: '0 0 6px #38BDF8' }} />
                            4 SKILL GAMES
                          </span>
                        </div>
                        <p style={{ color: '#94A3B8', fontSize: '0.76rem', margin: '2px 0 0' }}>
                          XP Catcher, Memory Match, Reaction Speed & Reflex Sprint.
                        </p>
                      </div>
                    </div>

                    <GameContainer
                      currentXP={userData.currentXP}
                      requiredXP={userData.requiredXP}
                      currentLevel={userData.currentLevel}
                      nextLevel={userData.nextLevel}
                      highScore={userData.highScoreXPGame}
                      selectedMode={selectedGameMode}
                      onModeChange={setSelectedGameMode}
                      onRewardEarned={handleGameRewardEarned}
                      onBackToOverview={() => scrollToSection('overview')}
                      onOpenRulesInfo={() => setLevelInfoModal({ isOpen: true, type: 'reward' })}
                      isUnavailable={gameUnavailablePreview}
                    />
                  </div>

                  <div id="activity">
                    <XPActivity
                      activities={recentActivitiesList}
                      todayXP={userData.todayXPEarned}
                      todayVEs={userData.todayVEsEarned}
                      onStartEarning={() => scrollToSection('earning')}
                    />
                  </div>
                </section>

                {/* ========================================================
                    SECTION 4: EARN MORE XP & REWARDS HUB
                    ======================================================== */}
                <section id="earning" aria-label="Earning Opportunities Hub" className="section-spacer">
                  <EarnMoreXP
                    activities={activitiesList}
                    userData={userData}
                    dailyChecklist={dailyChecklist}
                    onLaunchGame={launchArcadeGame}
                    onClaimActivityReward={handleClaimActivityReward}
                    onCompleteMissionItem={handleCompleteMissionItem}
                  />
                </section>
              </motion.div>
            )}

            {activeView === 'badges' && (
              <motion.div
                key="badges-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <AchievementsPanel
                  userData={userData}
                  unlockedBadgeIds={unlockedBadgeIds}
                  claimedRewardsCount={claimedRewardIds.length}
                />
              </motion.div>
            )}

            {activeView === 'rewards' && (
              <motion.div
                key="rewards-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <RewardsCenter
                  userData={userData}
                  claimedRewardIds={claimedRewardIds}
                  dailyBonusClaimed={dailyBonusClaimed}
                  activeBooster={activeBooster}
                  vaultReveal={vaultReveal}
                  onCloseVaultReveal={() => setVaultReveal(null)}
                  onClaimRewardItem={handleClaimRewardItem}
                  onClaimDailyBonus={handleClaimDailyBonus}
                  onActivateBooster={handleActivateBooster}
                />
              </motion.div>
            )}

            {activeView === 'leaderboard' && (
              <motion.div
                key="leaderboard-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <LeaderboardPanel userData={userData} />
              </motion.div>
            )}

            {activeView === 'profile' && (
              <motion.div
                key="profile-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <ProfilePanel
                  userData={userData}
                  unlockedBadgeIds={unlockedBadgeIds}
                  onUpdateProfile={handleUpdateProfile}
                  onResetProgress={handleResetProgress}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* Footer + UI States Verification Strip */}
        <footer
          style={{
            marginTop: '24px',
            paddingTop: '18px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            color: '#64748B',
            fontSize: '0.76rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 800, color: '#94A3B8' }}>VELOOP Rewards</span>
            <span>•</span>
            <span>UI State Preview:</span>
            {[
              { id: 'normal', label: 'Live' },
              { id: 'loading', label: 'Loading' },
              { id: 'empty', label: 'Empty' },
              { id: 'error', label: 'Error' }
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => {
                  setGameUnavailablePreview(false);
                  setUiPreviewMode(st.id);
                }}
                style={{
                  background: uiPreviewMode === st.id && !gameUnavailablePreview ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.05)',
                  border: uiPreviewMode === st.id && !gameUnavailablePreview ? '1px solid rgba(245,158,11,0.5)' : '1px solid rgba(255,255,255,0.1)',
                  color: uiPreviewMode === st.id && !gameUnavailablePreview ? '#FDE68A' : '#94A3B8',
                  borderRadius: '6px',
                  padding: '2px 7px',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {st.label}
              </button>
            ))}
            <button
              onClick={() => {
                setUiPreviewMode('normal');
                setActiveView('dashboard');
                setGameUnavailablePreview((p) => !p);
              }}
              style={{
                background: gameUnavailablePreview ? 'rgba(168,85,247,0.22)' : 'rgba(255,255,255,0.05)',
                border: gameUnavailablePreview ? '1px solid rgba(168,85,247,0.5)' : '1px solid rgba(255,255,255,0.1)',
                color: gameUnavailablePreview ? '#E9D5FF' : '#94A3B8',
                borderRadius: '6px',
                padding: '2px 7px',
                fontSize: '0.68rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              No Game
            </button>
          </div>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setLevelInfoModal({ isOpen: true, type: 'level' })}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8', fontSize: '0.76rem', fontWeight: 600 }}
            >
              Progression Rules
            </button>
            <button
              onClick={() => setLevelInfoModal({ isOpen: true, type: 'reward' })}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8', fontSize: '0.76rem', fontWeight: 600 }}
            >
              Reward Transparency
            </button>
            <span>© 2026 VELOOP Network</span>
          </div>
        </footer>
      </main>

      <BottomNavBar activeTab={activeView} onTabChange={switchView} />

      <LevelUpModal
        isOpen={isLevelUpModalOpen}
        level={pendingLevelUp?.level || userData.nextLevel}
        tierName={
          levelRoadmap.find((t) => t.level === (pendingLevelUp?.level || userData.nextLevel))?.name
        }
        reward={pendingLevelUp?.reward || userData.nextLevelReward}
        onClose={() => {
          setIsLevelUpModalOpen(false);
          setPendingLevelUp(null);
        }}
        onClaim={() => {
          handleClaimLevelUp();
          setIsLevelUpModalOpen(false);
        }}
      />

      <LevelInfoModal
        isOpen={levelInfoModal.isOpen}
        type={levelInfoModal.type}
        onClose={() => setLevelInfoModal({ isOpen: false, type: 'level' })}
      />
    </div>
  );
};

export default LevelDashboard;
