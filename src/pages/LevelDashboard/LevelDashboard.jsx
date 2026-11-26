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
import { soundEffects } from '../../utils/audio';

import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Smartphone, 
  Monitor, 
  RotateCcw, 
  Gamepad2,
  Activity,
  Compass
} from 'lucide-react';

export const LevelDashboard = () => {
  const [userData, setUserData] = useState(initialUserData);
  const [activitiesList, setActivitiesList] = useState(earningActivities);
  const [recentActivitiesList, setRecentActivitiesList] = useState(initialRecentActivities);
  
  const [activeTab, setActiveTab] = useState('home');
  const [viewLayout, setViewLayout] = useState('responsive');
  const [isMuted, setIsMuted] = useState(false);
  const [simState, setSimState] = useState('normal');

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

  const progressPercent = Math.min(100, Math.round((userData.currentXP / userData.requiredXP) * 100));

  return (
    <div 
      style={{ 
        minHeight: '100vh', 
        backgroundColor: '#161827', 
        color: '#FFFFFF',
        position: 'relative',
        paddingBottom: viewLayout === 'mobile-mockup' ? '0' : '90px'
      }}
    >
      {/* Top Floating Evaluation Toolbar */}
      <div 
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 500,
          background: 'rgba(10, 12, 22, 0.95)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '8px 18px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span 
            style={{ 
              fontFamily: "'Outfit', sans-serif", 
              fontWeight: 900, 
              fontSize: '0.95rem', 
              color: '#FBBF24',
              letterSpacing: '0.5px' 
            }}
          >
            VELOOP REWARDS
          </span>
          <span 
            style={{ 
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)', 
              color: '#161827', 
              fontSize: '0.66rem', 
              fontWeight: 900, 
              padding: '2px 8px', 
              borderRadius: '6px' 
            }}
          >
            PREMIUM REDESIGN
          </span>
        </div>

        {/* Demo Switchers for Reviewers */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {/* Layout switcher */}
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '2px' }}>
            <button
              onClick={() => setViewLayout('responsive')}
              style={{
                background: viewLayout === 'responsive' ? '#F59E0B' : 'none',
                color: viewLayout === 'responsive' ? '#161827' : '#94A3B8',
                border: 'none',
                borderRadius: '10px',
                padding: '5px 12px',
                fontSize: '0.74rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
              title="Full Responsive Desktop View"
            >
              <Monitor size={13} /> Desktop View
            </button>
            <button
              onClick={() => setViewLayout('mobile-mockup')}
              style={{
                background: viewLayout === 'mobile-mockup' ? '#F59E0B' : 'none',
                color: viewLayout === 'mobile-mockup' ? '#161827' : '#94A3B8',
                border: 'none',
                borderRadius: '10px',
                padding: '5px 12px',
                fontSize: '0.74rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
              title="Mobile Device Mockup View"
            >
              <Smartphone size={13} /> Mobile Mockup
            </button>
          </div>

          {/* State selector */}
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '2px' }}>
            {[
              { id: 'normal', label: 'Normal' },
              { id: 'loading', label: 'Loading' },
              { id: 'empty', label: 'Empty' },
              { id: 'error', label: 'Error' }
            ].map(st => (
              <button
                key={st.id}
                onClick={() => setSimState(st.id)}
                style={{
                  background: simState === st.id ? 'rgba(255,255,255,0.18)' : 'none',
                  color: simState === st.id ? '#FFFFFF' : '#94A3B8',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '5px 9px',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Trigger Celebration Demo Button */}
          <button
            onClick={() => setIsLevelUpModalOpen(true)}
            style={{
              background: 'linear-gradient(135deg, #A855F7 0%, #7E22CE 100%)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '12px',
              padding: '5px 12px',
              fontSize: '0.74rem',
              fontWeight: 900,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              boxShadow: '0 0 12px rgba(168, 85, 247, 0.45)'
            }}
            title="Preview Level-Up Celebration Modal"
          >
            <Sparkles size={13} /> Level Up Demo
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            style={{
              background: 'rgba(255,255,255,0.08)',
              color: isMuted ? '#94A3B8' : '#FBBF24',
              border: 'none',
              borderRadius: '50%',
              width: '30px',
              height: '30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
            title={isMuted ? 'Unmute Sound FX' : 'Mute Sound FX'}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div 
        style={{
          width: '100%',
          maxWidth: viewLayout === 'mobile-mockup' ? '430px' : '1240px',
          margin: '0 auto',
          padding: viewLayout === 'mobile-mockup' ? '16px 12px 100px' : '26px 20px',
          transition: 'max-width 0.3s ease'
        }}
      >
        {/* Mobile Mockup Mode */}
        {viewLayout === 'mobile-mockup' && (
          <div 
            style={{
              border: '10px solid #282C3F',
              borderRadius: '44px',
              overflow: 'hidden',
              background: '#161827',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255,255,255,0.1)',
              padding: '20px 16px',
              position: 'relative'
            }}
          >
            {/* Phone Notch */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14px' }}>
              <div style={{ width: '120px', height: '18px', backgroundColor: '#0A0C16', borderRadius: '14px' }} />
            </div>

            {simState === 'loading' ? (
              <LoadingSkeleton />
            ) : simState === 'error' ? (
              <ErrorState onRetry={() => setSimState('normal')} />
            ) : (
              <div>
                {activeTab === 'home' && (
                  <>
                    <LevelHero 
                      userData={userData} 
                      onOpenLevelInfo={() => setLevelInfoModal({ isOpen: true, type: 'level' })}
                      onTriggerLevelUp={() => setIsLevelUpModalOpen(true)}
                      onOpenNotifications={() => alert('All recent rewards and level perks are up to date!')}
                    />

                    <NextLevelRewardCard 
                      rewardData={userData.nextLevelReward}
                      currentLevel={userData.currentLevel}
                      nextLevel={userData.nextLevel}
                      progressPercent={progressPercent}
                      onOpenRewardInfo={() => setLevelInfoModal({ isOpen: true, type: 'reward' })}
                    />

                    <LevelRoadmap 
                      levels={levelRoadmap}
                      currentLevel={userData.currentLevel}
                    />

                    <EarnMoreXP 
                      activities={activitiesList}
                      userData={userData}
                      onLaunchGame={() => setActiveTab('game')}
                      onClaimActivityReward={handleClaimActivityReward}
                    />
                  </>
                )}

                {activeTab === 'earn' && (
                  <EarnMoreXP 
                    activities={activitiesList}
                    userData={userData}
                    onLaunchGame={() => setActiveTab('game')}
                    onClaimActivityReward={handleClaimActivityReward}
                  />
                )}

                {activeTab === 'game' && (
                  <GameContainer 
                    currentXP={userData.currentXP}
                    requiredXP={userData.requiredXP}
                    currentLevel={userData.currentLevel}
                    nextLevel={userData.nextLevel}
                    highScore={userData.highScoreXPGame}
                    onRewardEarned={handleGameRewardEarned}
                    onClose={() => setActiveTab('home')}
                    onOpenRulesInfo={() => setLevelInfoModal({ isOpen: true, type: 'reward' })}
                  />
                )}

                {activeTab === 'rewards' && (
                  <>
                    <NextLevelRewardCard 
                      rewardData={userData.nextLevelReward}
                      currentLevel={userData.currentLevel}
                      nextLevel={userData.nextLevel}
                      progressPercent={progressPercent}
                      onOpenRewardInfo={() => setLevelInfoModal({ isOpen: true, type: 'reward' })}
                    />
                    <LevelRoadmap 
                      levels={levelRoadmap}
                      currentLevel={userData.currentLevel}
                    />
                  </>
                )}

                {activeTab === 'activity' && (
                  <XPActivity 
                    activities={simState === 'empty' ? [] : recentActivitiesList}
                    todayXP={userData.todayXPEarned}
                    todayVEs={userData.todayVEsEarned}
                    onStartEarning={() => setActiveTab('earn')}
                  />
                )}
              </div>
            )}
          </div>
        )}

        {/* Responsive Desktop / Tablet Layout */}
        {viewLayout === 'responsive' && (
          <div>
            {simState === 'loading' ? (
              <LoadingSkeleton />
            ) : simState === 'error' ? (
              <ErrorState onRetry={() => setSimState('normal')} />
            ) : (
              <div>
                {/* 2-Column Hero + Next Reward Grid */}
                <div 
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                    gap: '22px',
                    marginBottom: '22px'
                  }}
                >
                  <LevelHero 
                    userData={userData} 
                    onOpenLevelInfo={() => setLevelInfoModal({ isOpen: true, type: 'level' })}
                    onTriggerLevelUp={() => setIsLevelUpModalOpen(true)}
                    onOpenNotifications={() => alert('All recent rewards and level perks are up to date!')}
                  />

                  <NextLevelRewardCard 
                    rewardData={userData.nextLevelReward}
                    currentLevel={userData.currentLevel}
                    nextLevel={userData.nextLevel}
                    progressPercent={progressPercent}
                    onOpenRewardInfo={() => setLevelInfoModal({ isOpen: true, type: 'reward' })}
                  />
                </div>

                {/* Level Roadmap Across Width */}
                <LevelRoadmap 
                  levels={levelRoadmap}
                  currentLevel={userData.currentLevel}
                />

                {/* 2-Column Grid: Mini-Game | Recent Activity */}
                <div 
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                    gap: '24px',
                    marginBottom: '26px'
                  }}
                >
                  {/* Play & Earn Container */}
                  <div>
                    <div style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div 
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '8px',
                          background: 'linear-gradient(135deg, #38BDF8 0%, #1D4ED8 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#FFFFFF'
                        }}
                      >
                        <Gamepad2 size={16} />
                      </div>
                      <div>
                        <h2 
                          style={{ 
                            fontFamily: "'Outfit', sans-serif", 
                            fontSize: '1.3rem', 
                            fontWeight: 900, 
                            color: '#FFFFFF',
                            margin: 0,
                            letterSpacing: '-0.3px'
                          }}
                        >
                          Play & Earn: XP Catcher
                        </h2>
                        <p style={{ color: '#94A3B8', fontSize: '0.8rem', margin: 0 }}>
                          Collect falling XP orbs & VE coins to surge your progression
                        </p>
                      </div>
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
                  <div>
                    <XPActivity 
                      activities={simState === 'empty' ? [] : recentActivitiesList}
                      todayXP={userData.todayXPEarned}
                      todayVEs={userData.todayVEsEarned}
                      onStartEarning={() => window.scrollTo({ top: 900, behavior: 'smooth' })}
                    />
                  </div>
                </div>

                {/* Full-Width Earning Opportunities Hub */}
                <EarnMoreXP 
                  activities={activitiesList}
                  userData={userData}
                  onLaunchGame={() => window.scrollTo({ top: 380, behavior: 'smooth' })}
                  onClaimActivityReward={handleClaimActivityReward}
                />
              </div>
            )}
          </div>
        )}
      </div>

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

      {/* Bottom Navigation Bar */}
      <BottomNavBar activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab)} />
    </div>
  );
};
export default LevelDashboard;
