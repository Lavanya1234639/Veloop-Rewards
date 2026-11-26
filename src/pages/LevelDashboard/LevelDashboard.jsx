import React, { useState } from 'react';
import { initialUserData, levelRoadmap, earningActivities, initialRecentActivities } from '../../data/levelData';
import LevelHero from '../../components/LevelHero/LevelHero';
import NextLevelRewardCard from '../../components/NextLevelReward/NextLevelRewardCard';
import LevelRoadmap from '../../components/LevelRoadmap/LevelRoadmap';
import GameContainer from '../../components/PlayAndEarn/GameContainer';
import EarnMoreXP from '../../components/EarnMoreXP/EarnMoreXP';
import XPActivity from '../../components/XPActivity/XPActivity';
import LevelUpModal from '../../components/LevelUpModal/LevelUpModal';
import LevelInfoModal from '../../components/LevelInfo/LevelInfoModal';
import LoadingSkeleton from '../../components/States/LoadingSkeleton';
import ErrorState from '../../components/States/ErrorState';
import BottomNavBar from '../../components/Navigation/BottomNavBar';
import { VECoin } from '../../components/Badges/VECoin';
import { GemCrystal } from '../../components/Badges/GemCrystal';
import { soundEffects } from '../../utils/audio';

import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Smartphone, 
  Monitor, 
  Bell,
  SlidersHorizontal,
  Gamepad2,
  CheckCircle2
} from 'lucide-react';

export const LevelDashboard = () => {
  const [userData, setUserData] = useState(initialUserData);
  const [activitiesList, setActivitiesList] = useState(earningActivities);
  const [recentActivitiesList, setRecentActivitiesList] = useState(initialRecentActivities);
  
  const [activeTab, setActiveTab] = useState('home');
  const [viewLayout, setViewLayout] = useState('responsive');
  const [isMuted, setIsMuted] = useState(false);
  const [simState, setSimState] = useState('normal');
  const [showDevControls, setShowDevControls] = useState(false);

  const [isLevelUpModalOpen, setIsLevelUpModalOpen] = useState(false);
  const [levelInfoModal, setLevelInfoModal] = useState({ isOpen: false, type: 'level' });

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
    setActiveTab(id);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div 
      style={{ 
        minHeight: '100vh', 
        backgroundColor: '#121526', 
        color: '#FFFFFF',
        position: 'relative'
      }}
    >
      {/* Top Navbar */}
      <nav 
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 500,
          background: 'rgba(14, 17, 32, 0.92)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '10px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px'
        }}
      >
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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
              fontFamily: "'Outfit', sans-serif"
            }}
          >
            V
          </div>
          <span 
            style={{ 
              fontFamily: "'Outfit', sans-serif", 
              fontWeight: 900, 
              fontSize: '1.05rem', 
              color: '#FFFFFF',
              letterSpacing: '0.5px' 
            }}
          >
            VELOOP <span style={{ color: '#FBBF24', fontSize: '0.8rem', fontWeight: 800 }}>REWARDS</span>
          </span>
        </div>

        {/* Center Nav Links (Desktop) */}
        {viewLayout === 'responsive' && (
          <div 
            className="d-none d-md-flex" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px',
              background: 'rgba(255, 255, 255, 0.04)',
              padding: '3px 6px',
              borderRadius: '14px',
              border: '1px solid rgba(255, 255, 255, 0.06)'
            }}
          >
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'progression', label: 'Progression' },
              { id: 'arcade', label: 'Arcade' },
              { id: 'earning', label: 'Earning Hub' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                style={{
                  background: activeTab === item.id ? 'rgba(255, 255, 255, 0.12)' : 'none',
                  color: activeTab === item.id ? '#FFFFFF' : '#94A3B8',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '5px 12px',
                  fontSize: '0.78rem',
                  fontWeight: activeTab === item.id ? 800 : 600,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        {/* Right Tools & Balances */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* VE Coin Pill */}
          <div 
            style={{
              background: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid rgba(245, 158, 11, 0.25)',
              borderRadius: '20px',
              padding: '4px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '0.82rem',
              fontWeight: 800,
              color: '#FDE68A'
            }}
          >
            <VECoin size={15} glow={false} />
            <span>{userData?.veBalance?.toLocaleString() || '1,240'}</span>
          </div>

          {/* Gems Pill */}
          <div 
            style={{
              background: 'rgba(168, 85, 247, 0.1)',
              border: '1px solid rgba(168, 85, 247, 0.25)',
              borderRadius: '20px',
              padding: '4px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '0.82rem',
              fontWeight: 800,
              color: '#E9D5FF'
            }}
          >
            <GemCrystal size={14} variant="amethyst" glow={false} />
            <span>{userData?.gemsBalance || 85}</span>
          </div>

          {/* Audio Mute */}
          <button
            onClick={toggleSound}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isMuted ? '#64748B' : '#FBBF24',
              cursor: 'pointer'
            }}
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>

          {/* Preview / Dev Controls Dropdown Toggle */}
          <button
            onClick={() => setShowDevControls(!showDevControls)}
            style={{
              background: showDevControls ? '#F59E0B' : 'rgba(255, 255, 255, 0.08)',
              color: showDevControls ? '#161827' : '#94A3B8',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '10px',
              padding: '5px 10px',
              fontSize: '0.74rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}
            title="Preview options (Mobile view, states, celebration demo)"
          >
            <SlidersHorizontal size={13} />
            <span className="d-none d-sm-inline">Preview</span>
          </button>
        </div>
      </nav>

      {/* Floating Preview Tools Panel */}
      {showDevControls && (
        <div 
          style={{
            position: 'absolute',
            top: '56px',
            right: '24px',
            zIndex: 600,
            background: 'rgba(18, 22, 40, 0.98)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '16px',
            padding: '14px',
            boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            width: '280px',
            animation: 'fadeIn 0.15s ease-out'
          }}
        >
          <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Display Layout
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
            <button
              onClick={() => { setViewLayout('responsive'); setShowDevControls(false); }}
              style={{
                background: viewLayout === 'responsive' ? '#F59E0B' : 'rgba(255,255,255,0.06)',
                color: viewLayout === 'responsive' ? '#161827' : '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                padding: '6px',
                fontSize: '0.75rem',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              Desktop
            </button>
            <button
              onClick={() => { setViewLayout('mobile-mockup'); setShowDevControls(false); }}
              style={{
                background: viewLayout === 'mobile-mockup' ? '#F59E0B' : 'rgba(255,255,255,0.06)',
                color: viewLayout === 'mobile-mockup' ? '#161827' : '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                padding: '6px',
                fontSize: '0.75rem',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              Mobile Frame
            </button>
          </div>

          <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '4px' }}>
            Simulate State
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
            {[
              { id: 'normal', label: 'Normal' },
              { id: 'loading', label: 'Skeleton' },
              { id: 'empty', label: 'Empty' },
              { id: 'error', label: 'Error' }
            ].map(st => (
              <button
                key={st.id}
                onClick={() => { setSimState(st.id); setShowDevControls(false); }}
                style={{
                  background: simState === st.id ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {st.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => { setIsLevelUpModalOpen(true); setShowDevControls(false); }}
            style={{
              background: 'linear-gradient(135deg, #A855F7 0%, #7E22CE 100%)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '10px',
              padding: '8px',
              fontSize: '0.75rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              marginTop: '4px'
            }}
          >
            <Sparkles size={14} /> Trigger Level Up Demo
          </button>
        </div>
      )}

      {/* Main Container */}
      <main 
        style={{
          width: '100%',
          maxWidth: viewLayout === 'mobile-mockup' ? '420px' : '1180px',
          margin: '0 auto',
          padding: viewLayout === 'mobile-mockup' ? '16px 12px 30px' : '20px 20px 60px',
          transition: 'max-width 0.3s ease'
        }}
      >
        {/* Mobile Mockup Wrapper */}
        {viewLayout === 'mobile-mockup' ? (
          <div 
            style={{
              border: '8px solid #242940',
              borderRadius: '40px',
              overflow: 'hidden',
              background: '#121526',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8)',
              padding: '16px 14px 70px',
              position: 'relative'
            }}
          >
            {/* Phone Notch */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14px' }}>
              <div style={{ width: '110px', height: '16px', backgroundColor: '#090B14', borderRadius: '14px' }} />
            </div>

            {simState === 'loading' ? (
              <LoadingSkeleton />
            ) : simState === 'error' ? (
              <ErrorState onRetry={() => setSimState('normal')} />
            ) : (
              <div>
                <LevelHero 
                  userData={userData} 
                  onOpenLevelInfo={() => setLevelInfoModal({ isOpen: true, type: 'level' })}
                  onTriggerLevelUp={() => setIsLevelUpModalOpen(true)}
                />

                <div style={{ marginTop: '14px' }}>
                  <NextLevelRewardCard 
                    rewardData={userData.nextLevelReward}
                    nextLevel={userData.nextLevel}
                    onOpenRewardInfo={() => setLevelInfoModal({ isOpen: true, type: 'reward' })}
                  />
                </div>

                <div style={{ marginTop: '18px' }}>
                  <LevelRoadmap 
                    levels={levelRoadmap}
                    currentLevel={userData.currentLevel}
                  />
                </div>

                <div style={{ marginTop: '18px' }}>
                  <EarnMoreXP 
                    activities={activitiesList}
                    userData={userData}
                    onLaunchGame={() => setActiveTab('game')}
                    onClaimActivityReward={handleClaimActivityReward}
                  />
                </div>

                {/* Bottom Navigation strictly for mockup */}
                <BottomNavBar 
                  activeTab={activeTab} 
                  onTabChange={(tab) => setActiveTab(tab)} 
                  isInsideMockup={true}
                />
              </div>
            )}
          </div>
        ) : (
          /* Sleek Minimal Desktop Layout */
          <div>
            {simState === 'loading' ? (
              <LoadingSkeleton />
            ) : simState === 'error' ? (
              <ErrorState onRetry={() => setSimState('normal')} />
            ) : (
              <div>
                {/* Clean Page Title Greeting */}
                <div style={{ marginBottom: '16px' }} id="overview">
                  <h1 
                    style={{ 
                      fontFamily: "'Outfit', sans-serif", 
                      fontSize: '1.45rem', 
                      fontWeight: 900, 
                      color: '#FFFFFF',
                      margin: 0,
                      letterSpacing: '-0.3px'
                    }}
                  >
                    Good Morning, {userData?.name || 'VeLooper'} 👋
                  </h1>
                  <p style={{ color: '#94A3B8', fontSize: '0.82rem', margin: '3px 0 0' }}>
                    Track your level journey, unlock milestone chests, and climb the tiers.
                  </p>
                </div>

                {/* Top 2-Column Hero & Next Reward Grid */}
                <div 
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                    gap: '16px',
                    marginBottom: '20px',
                    alignItems: 'stretch'
                  }}
                >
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

                {/* Level Roadmap Journey */}
                <div id="progression">
                  <LevelRoadmap 
                    levels={levelRoadmap}
                    currentLevel={userData.currentLevel}
                  />
                </div>

                {/* 2-Column Grid: Mini-Game | Recent Activity */}
                <div 
                  id="arcade"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                    gap: '20px',
                    marginBottom: '22px'
                  }}
                >
                  {/* Play & Earn Container */}
                  <div>
                    <div style={{ marginBottom: '12px' }}>
                      <h2 
                        style={{ 
                          fontFamily: "'Outfit', sans-serif", 
                          fontSize: '1.2rem', 
                          fontWeight: 900, 
                          color: '#FFFFFF',
                          margin: 0,
                          letterSpacing: '-0.2px'
                        }}
                      >
                        XP Catcher Arcade
                      </h2>
                      <p style={{ color: '#94A3B8', fontSize: '0.78rem', margin: 0 }}>
                        Catch falling tokens in a 20-second sprint to boost your balance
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

                  {/* Recent Activity Feed */}
                  <div id="activity">
                    <XPActivity 
                      activities={simState === 'empty' ? [] : recentActivitiesList}
                      todayXP={userData.todayXPEarned}
                      todayVEs={userData.todayVEsEarned}
                      onStartEarning={() => scrollToSection('earning')}
                    />
                  </div>
                </div>

                {/* Earning Opportunities Hub */}
                <div id="earning">
                  <EarnMoreXP 
                    activities={activitiesList}
                    userData={userData}
                    onLaunchGame={() => scrollToSection('arcade')}
                    onClaimActivityReward={handleClaimActivityReward}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Level Up Celebration Modal */}
      <LevelUpModal 
        isOpen={isLevelUpModalOpen}
        level={userData.nextLevel}
        reward={userData.nextLevelReward}
        onClose={() => setIsLevelUpModalOpen(false)}
        onClaim={handleClaimLevelUp}
      />

      {/* Level Transparency Policy Modal */}
      <LevelInfoModal 
        isOpen={levelInfoModal.isOpen}
        type={levelInfoModal.type}
        onClose={() => setLevelInfoModal({ isOpen: false, type: 'level' })}
      />

      {/* Bottom Nav Bar (Mobile-only via CSS) */}
      <BottomNavBar activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab)} />
    </div>
  );
};
export default LevelDashboard;
