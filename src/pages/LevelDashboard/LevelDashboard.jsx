import React, { useState, useEffect } from 'react';
import { initialUserData, levelRoadmap, earningActivities, initialRecentActivities } from '../../data/levelData';
import LevelHero from '../../components/LevelHero/LevelHero';
import NextLevelRewardCard from '../../components/NextLevelReward/NextLevelRewardCard';
import LevelRoadmap from '../../components/LevelRoadmap/LevelRoadmap';
import GameContainer from '../../components/PlayAndEarn/GameContainer';
import EarnMoreXP from '../../components/EarnMoreXP/EarnMoreXP';
import XPActivity from '../../components/XPActivity/XPActivity';
import LevelUpModal from '../../components/LevelUpModal/LevelUpModal';
import LevelInfoModal from '../../components/LevelInfo/LevelInfoModal';
import BottomNavBar from '../../components/Navigation/BottomNavBar';
import { VECoin } from '../../components/Badges/VECoin';
import { GemCrystal } from '../../components/Badges/GemCrystal';
import { soundEffects } from '../../utils/audio';

import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Compass, 
  Gamepad2, 
  TrendingUp,
  Zap,
  CheckCircle2,
  Flame,
  ArrowRight
} from 'lucide-react';

export const LevelDashboard = () => {
  const [userData, setUserData] = useState(initialUserData);
  const [activitiesList, setActivitiesList] = useState(earningActivities);
  const [recentActivitiesList, setRecentActivitiesList] = useState(initialRecentActivities);
  
  const [activeNav, setActiveNav] = useState('overview');
  const [isMuted, setIsMuted] = useState(false);
  const [isLevelUpModalOpen, setIsLevelUpModalOpen] = useState(false);
  const [levelInfoModal, setLevelInfoModal] = useState({ isOpen: false, type: 'level' });

  // Dynamic Time-Based Greeting Function
  const getTimeBasedGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      return {
        text: 'Good Morning',
        icon: '🌅',
        subtitle: 'Ready to conquer today’s challenges and ascend to the next tier?'
      };
    } else if (hour >= 12 && hour < 17) {
      return {
        text: 'Good Afternoon',
        icon: '☀️',
        subtitle: 'Keep your streak alive! Check today’s boost metrics and milestone vaults.'
      };
    } else if (hour >= 17 && hour < 22) {
      return {
        text: 'Good Evening',
        icon: '🌆',
        subtitle: 'Prime engagement hours! Play XP Catcher and level up your rewards.'
      };
    } else {
      return {
        text: 'Welcome Back',
        icon: '🌙',
        subtitle: 'Late night session? Claim your check-in and explore your tier roadmap.'
      };
    }
  };

  const [timeGreeting, setTimeGreeting] = useState(getTimeBasedGreeting());

  // Periodically refresh greeting
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeGreeting(getTimeBasedGreeting());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Handle Game Completion
  const handleGameRewardEarned = ({ score, xpEarned, veEarned, gemsEarned }) => {
    setUserData(prev => {
      const nextXP = prev.currentXP + xpEarned;
      const willLevelUp = nextXP >= prev.requiredXP;

      const updated = {
        ...prev,
        currentXP: nextXP,
        veBalance: prev.veBalance + veEarned,
        gemsBalance: prev.gemsBalance + (gemsEarned || 0),
        todayXPEarned: prev.todayXPEarned + xpEarned,
        todayVEsEarned: prev.todayVEsEarned + veEarned,
        highScoreXPGame: Math.max(prev.highScoreXPGame || 0, score)
      };

      if (willLevelUp) {
        setTimeout(() => setIsLevelUpModalOpen(true), 1200);
      }

      return updated;
    });

    const newAct = {
      id: `act-${Date.now()}`,
      type: 'game',
      title: 'XP Catcher Victory',
      xp: `+${xpEarned} XP`,
      ves: `+${veEarned} VEs`,
      time: 'Just now',
      category: 'Games',
      icon: 'coins'
    };
    setRecentActivitiesList(prev => [newAct, ...prev]);
  };

  // Handle Earning Activity Claim
  const handleClaimActivityReward = (act) => {
    setUserData(prev => {
      const nextXP = prev.currentXP + act.xpReward;
      const willLevelUp = nextXP >= prev.requiredXP;

      const updated = {
        ...prev,
        currentXP: nextXP,
        veBalance: prev.veBalance + (act.veReward || 0),
        todayXPEarned: prev.todayXPEarned + act.xpReward,
        todayVEsEarned: prev.todayVEsEarned + (act.veReward || 0),
        dailyTasksCompleted: act.id === 'daily-tasks' ? Math.min(prev.dailyTasksTotal, prev.dailyTasksCompleted + 1) : prev.dailyTasksCompleted
      };

      if (willLevelUp) {
        setTimeout(() => setIsLevelUpModalOpen(true), 1200);
      }

      return updated;
    });

    const newAct = {
      id: `act-${Date.now()}`,
      type: act.iconType,
      title: act.title,
      xp: `+${act.xpReward} XP`,
      ves: act.veReward ? `+${act.veReward} VEs` : null,
      time: 'Just now',
      category: act.category,
      icon: act.iconType === 'tasks' ? 'check-circle' : act.iconType === 'video' ? 'play' : 'users'
    };
    setRecentActivitiesList(prev => [newAct, ...prev]);
  };

  // Handle Claim Level Up
  const handleClaimLevelUp = () => {
    setUserData(prev => ({
      ...prev,
      currentLevel: prev.nextLevel,
      nextLevel: prev.nextLevel + 1,
      requiredXP: 12000,
      veBalance: prev.veBalance + 500,
      gemsBalance: prev.gemsBalance + 25
    }));
    setIsLevelUpModalOpen(false);
  };

  const toggleSound = () => {
    const muted = soundEffects.toggleMute();
    setIsMuted(muted);
  };

  const scrollToSection = (id) => {
    setActiveNav(id);
    const elem = document.getElementById(id);
    if (elem) {
      const offset = 75; // navbar height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = elem.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div 
      style={{ 
        minHeight: '100vh', 
        backgroundColor: '#0A0C16', 
        color: '#FFFFFF',
        position: 'relative',
        width: '100%',
        overflowX: 'hidden'
      }}
    >
      {/* ========================================================
          0. ATMOSPHERIC AMBIENT GLOW LAYER (Fixed subtle light auroras)
          ======================================================== */}
      <div className="ambient-glow-layer" aria-hidden="true">
        <div className="ambient-orb ambient-orb-gold" />
        <div className="ambient-orb ambient-orb-purple" />
        <div className="ambient-orb ambient-orb-cyan" />
      </div>
      {/* ========================================================
          1. 100% FLUID TOP NAVBAR (Fits from 320px Mobile S to 4K)
          ======================================================== */}
      <header className="dashboard-top-nav">
        {/* Brand Logo & Name */}
        <div 
          onClick={() => scrollToSection('overview')}
          style={{ display: 'flex', alignItems: 'center', gap: '7px', cursor: 'pointer', flexShrink: 0 }}
        >
          <div 
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#161827',
              fontWeight: 900,
              fontSize: '0.9rem',
              fontFamily: "'Outfit', sans-serif",
              boxShadow: '0 3px 10px rgba(245, 158, 11, 0.4)'
            }}
          >
            V
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span 
                style={{ 
                  fontFamily: "'Outfit', sans-serif", 
                  fontWeight: 900, 
                  fontSize: '0.94rem', 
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
                  fontSize: '0.78rem', 
                  fontWeight: 800 
                }}
              >
                REWARDS
              </span>
            </div>
            <span 
              className="hide-on-mobile"
              style={{ fontSize: '0.62rem', color: '#94A3B8', letterSpacing: '0.8px', textTransform: 'uppercase', fontWeight: 700 }}
            >
              Level Progression Hub
            </span>
          </div>
        </div>

        {/* Center Nav Links (Desktop >= 960px) */}
        <nav className="desktop-nav-links" aria-label="Main Navigation">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'progression', label: 'Roadmap' },
            { id: 'arcade', label: 'XP Arcade' },
            { id: 'earning', label: 'Earning Hub' },
            { id: 'activity', label: 'Activity' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              style={{
                background: activeNav === item.id ? 'rgba(245, 158, 11, 0.15)' : 'none',
                color: activeNav === item.id ? '#FDE68A' : '#94A3B8',
                border: activeNav === item.id ? '1px solid rgba(245, 158, 11, 0.35)' : '1px solid transparent',
                borderRadius: '11px',
                padding: '5px 12px',
                fontSize: '0.78rem',
                fontWeight: activeNav === item.id ? 800 : 600,
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Tools: Compact on Mobile S, Expansive on Desktop */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
          {/* VE Coin Balance */}
          <div 
            style={{
              background: 'rgba(245, 158, 11, 0.12)',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              borderRadius: '16px',
              padding: '3px 7px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.75rem',
              fontWeight: 800,
              color: '#FDE68A'
            }}
            title="VE Coins Balance"
          >
            <VECoin size={13} glow={false} />
            <span>{userData?.veBalance?.toLocaleString() || '1,240'}</span>
            <span style={{ fontSize: '0.64rem', color: '#FBBF24', fontWeight: 700 }} className="hide-on-mobile">VEs</span>
          </div>

          {/* Gems Balance */}
          <div 
            style={{
              background: 'rgba(168, 85, 247, 0.12)',
              border: '1px solid rgba(168, 85, 247, 0.35)',
              borderRadius: '16px',
              padding: '3px 7px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.75rem',
              fontWeight: 800,
              color: '#E9D5FF'
            }}
            title="Premium Gems Balance"
          >
            <GemCrystal size={12} variant="amethyst" glow={false} />
            <span>{userData?.gemsBalance || 85}</span>
            <span style={{ fontSize: '0.64rem', color: '#C084FC', fontWeight: 700 }} className="hide-on-mobile">Gems</span>
          </div>

          {/* Audio Sound Toggle */}
          <button
            onClick={toggleSound}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '50%',
              width: '28px',
              height: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isMuted ? '#64748B' : '#FBBF24',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              flexShrink: 0
            }}
            title={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            aria-label="Sound Toggle"
          >
            {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
          </button>

          {/* User Profile Pill */}
          <div 
            className="hide-on-compact"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: '24px',
              padding: '2px 8px 2px 3px',
              alignItems: 'center',
              gap: '5px',
              flexShrink: 0
            }}
          >
            <div 
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #A855F7 0%, #6366F1 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.65rem',
                fontWeight: 900,
                color: '#FFFFFF'
              }}
            >
              05
            </div>
            <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#E2E8F0' }}>
              VeLooper
            </span>
          </div>
        </div>
      </header>

      {/* ========================================================
          2. MAIN PRODUCTION BODY
          ======================================================== */}
      <main className="dashboard-main-container">
        {/* Dynamic Welcome Greeting Header (Seamless on Mobile S to Desktop) */}
        <div 
          id="overview"
          style={{ 
            marginBottom: '22px', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '10px'
          }}
        >
          <div style={{ flex: 1, minWidth: '240px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(245, 158, 11, 0.12)', border: '1px solid rgba(245, 158, 11, 0.35)', padding: '2px 8px', borderRadius: '6px', marginBottom: '6px' }}>
              <Sparkles size={11} color="#FBBF24" />
              <span style={{ fontSize: '0.64rem', fontWeight: 800, color: '#FBBF24', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                PRO LEAGUE TIER • LEVEL 05 ACTIVE
              </span>
            </div>
            
            {/* Single-line Dynamic Greeting (Never drops emoji onto line 2) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <h1 
                style={{ 
                  fontFamily: "'Outfit', sans-serif", 
                  fontSize: 'clamp(1.18rem, 4vw, 1.85rem)', 
                  fontWeight: 900, 
                  color: '#FFFFFF',
                  margin: 0,
                  letterSpacing: '-0.3px',
                  lineHeight: 1.2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span>{timeGreeting.text}, {userData?.name || 'VeLooper'}!&nbsp;{timeGreeting.icon}</span>
              </h1>
            </div>
            
            <p style={{ color: '#94A3B8', fontSize: '0.8rem', margin: '4px 0 0', lineHeight: 1.35 }}>
              {timeGreeting.subtitle}
            </p>
          </div>

          {/* Celebration Demo Pill */}
          <div style={{ flexShrink: 0 }}>
            <button
              onClick={() => setIsLevelUpModalOpen(true)}
              style={{
                background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.22) 0%, rgba(126, 34, 206, 0.35) 100%)',
                border: '1px solid rgba(168, 85, 247, 0.45)',
                color: '#E9D5FF',
                padding: '5px 12px',
                borderRadius: '10px',
                fontSize: '0.72rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                boxShadow: '0 3px 10px rgba(168, 85, 247, 0.25)',
                transition: 'all 0.2s ease'
              }}
            >
              <Sparkles size={12} color="#C084FC" />
              <span>Celebration Demo</span>
            </button>
          </div>
        </div>

        {/* ========================================================
            LUXURY TELEMETRY STRIP (4 Executive Real-Time Metrics)
            ======================================================== */}
        <div className="telemetry-strip" aria-label="Daily Telemetry">
          {/* Card 1: Today's XP */}
          <div className="telemetry-card">
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: 'rgba(245, 158, 11, 0.15)',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#FBBF24', flexShrink: 0
            }}>
              <Zap size={18} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.64rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: 700 }}>
                Today's XP
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.05rem', fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15 }}>
                +{userData?.todayXPEarned || 215} <span style={{ fontSize: '0.72rem', color: '#FBBF24' }}>XP</span>
              </div>
            </div>
          </div>

          {/* Card 2: VE Velocity */}
          <div className="telemetry-card">
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: 'rgba(245, 158, 11, 0.15)',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0
            }}>
              <VECoin size={20} glow={false} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.64rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: 700 }}>
                Harvested VEs
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.05rem', fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15 }}>
                +{userData?.todayVEsEarned || 35} <span style={{ fontSize: '0.72rem', color: '#FDE68A' }}>VEs</span>
              </div>
            </div>
          </div>

          {/* Card 3: Daily Quests */}
          <div className="telemetry-card">
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: 'rgba(56, 189, 248, 0.15)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#38BDF8', flexShrink: 0
            }}>
              <CheckCircle2 size={18} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.64rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: 700 }}>
                Daily Quests
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.05rem', fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15 }}>
                {userData?.dailyTasksCompleted || 4} / {userData?.dailyTasksTotal || 8} <span style={{ fontSize: '0.68rem', color: '#38BDF8', fontWeight: 700 }}>Done</span>
              </div>
            </div>
          </div>

          {/* Card 4: Daily Streak */}
          <div className="telemetry-card">
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: 'rgba(249, 115, 22, 0.15)',
              border: '1px solid rgba(249, 115, 22, 0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#F97316', flexShrink: 0
            }}>
              <Flame size={18} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.64rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: 700 }}>
                Streak Boost
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.05rem', fontWeight: 900, color: '#F97316', lineHeight: 1.15 }}>
                {userData?.streakDays || 7} Days <span style={{ fontSize: '0.68rem', color: '#FDE68A', background: 'rgba(249, 115, 22, 0.2)', padding: '1px 5px', borderRadius: '4px' }}>1.25x</span>
              </div>
            </div>
          </div>
        </div>

        {/* --------------------------------------------------------
            SECTION 1: UNIFIED MASTER PROGRESSION DECK & CONDUIT
            -------------------------------------------------------- */}
        <section 
          aria-label="Level Status and Milestone Vault"
          className="progression-deck-wrapper"
        >
          {/* Illuminated Progression Conduit Bridge */}
          <div className="progression-conduit-bar">
            <div className="progression-conduit-line" />
            <Sparkles size={13} color="#FBBF24" style={{ zIndex: 1 }} />
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#FDE68A', zIndex: 1, letterSpacing: '0.4px', textTransform: 'uppercase' }}>
              Progression Conduit • 80% Complete • 1,580 XP to Level 06 Vault
            </span>
            <ArrowRight size={13} color="#C084FC" style={{ zIndex: 1 }} />
          </div>

          <div className="responsive-hero-grid" style={{ marginBottom: 0 }}>
            <LevelHero 
              userData={userData} 
              onOpenLevelInfo={() => setLevelInfoModal({ isOpen: true, type: 'level' })}
              onTriggerLevelUp={() => setIsLevelUpModalOpen(true)}
            />

            <NextLevelRewardCard 
              rewardData={userData.nextLevelReward}
              nextLevel={userData.nextLevel}
              onOpenRewardInfo={() => setLevelInfoModal({ isOpen: true, type: 'reward' })}
            />
          </div>
        </section>

        {/* --------------------------------------------------------
            SECTION 2: PROGRESSION JOURNEY ROADMAP (All 8 Tiers)
            -------------------------------------------------------- */}
        <section id="progression" aria-label="Progression Journey Roadmap" className="section-spacer">
          <LevelRoadmap 
            levels={levelRoadmap}
            currentLevel={userData.currentLevel}
          />
        </section>

        {/* --------------------------------------------------------
            SECTION 3: PLAY & EARN (XP Catcher Game) + RECENT XP ACTIVITY
            -------------------------------------------------------- */}
        <section 
          id="arcade" 
          aria-label="Arcade and Recent Activity"
          className="responsive-arcade-grid section-spacer"
        >
          {/* XP Catcher Interactive Game */}
          <div>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div 
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '7px',
                    background: 'linear-gradient(135deg, #38BDF8 0%, #0284C7 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#0F172A',
                    boxShadow: '0 3px 10px rgba(56, 189, 248, 0.35)'
                  }}
                >
                  <Gamepad2 size={15} />
                </div>
                <h2 
                  style={{ 
                    fontFamily: "'Outfit', sans-serif", 
                    fontSize: 'clamp(1.15rem, 3.5vw, 1.3rem)', 
                    fontWeight: 900, 
                    color: '#FFFFFF',
                    margin: 0,
                    letterSpacing: '-0.2px'
                  }}
                >
                  XP Catcher Arcade
                </h2>
              </div>
              <p style={{ color: '#94A3B8', fontSize: '0.78rem', margin: '3px 0 0' }}>
                Catch falling tokens in a 20-second sprint to boost your balance.
              </p>
            </div>

            <GameContainer 
              currentXP={userData.currentXP}
              requiredXP={userData.requiredXP}
              currentLevel={userData.currentLevel}
              nextLevel={userData.nextLevel}
              highScore={userData.highScoreXPGame}
              onRewardEarned={handleGameRewardEarned}
              onClose={() => {}}
              onOpenRulesInfo={() => setLevelInfoModal({ isOpen: true, type: 'reward' })}
            />
          </div>

          {/* Real-Time XP Activity Feed */}
          <div id="activity">
            <XPActivity 
              activities={recentActivitiesList}
              todayXP={userData.todayXPEarned}
              todayVEs={userData.todayVEsEarned}
              onStartEarning={() => scrollToSection('earning')}
            />
          </div>
        </section>

        {/* --------------------------------------------------------
            SECTION 4: EARNING OPPORTUNITIES HUB
            -------------------------------------------------------- */}
        <section id="earning" aria-label="Earning Opportunities Hub" className="section-spacer">
          <EarnMoreXP 
            activities={activitiesList}
            userData={userData}
            onLaunchGame={() => scrollToSection('arcade')}
            onClaimActivityReward={handleClaimActivityReward}
          />
        </section>

        {/* --------------------------------------------------------
            SECTION 5: FOOTER
            -------------------------------------------------------- */}
        <footer 
          style={{
            marginTop: '36px',
            paddingTop: '20px',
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontWeight: 800, color: '#94A3B8' }}>VELOOP Rewards</span>
            <span>•</span>
            <span>Level Progression Hub Active</span>
          </div>

          <div style={{ display: 'flex', gap: '14px' }}>
            <span 
              onClick={() => setLevelInfoModal({ isOpen: true, type: 'level' })}
              style={{ cursor: 'pointer', color: '#94A3B8' }}
            >
              Progression Rules
            </span>
            <span 
              onClick={() => setLevelInfoModal({ isOpen: true, type: 'reward' })}
              style={{ cursor: 'pointer', color: '#94A3B8' }}
            >
              Reward Policy
            </span>
            <span>© 2026 VELOOP Network</span>
          </div>
        </footer>
      </main>

      {/* ========================================================
          3. MOBILE BOTTOM NAVIGATION (Only shows on mobile < 768px)
          ======================================================== */}
      <BottomNavBar activeTab={activeNav} onTabChange={(tab) => scrollToSection(tab)} />

      {/* ========================================================
          4. MODALS & CELEBRATION
          ======================================================== */}
      <LevelUpModal 
        isOpen={isLevelUpModalOpen}
        level={userData.nextLevel}
        reward={userData.nextLevelReward}
        onClose={() => setIsLevelUpModalOpen(false)}
        onClaim={handleClaimLevelUp}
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
