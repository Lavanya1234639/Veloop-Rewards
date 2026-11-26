import React, { useState } from 'react';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { 
  Play, 
  CheckSquare, 
  Users, 
  Magnet, 
  Gamepad2, 
  Flame, 
  HelpCircle, 
  Search, 
  ChevronRight, 
  Sparkles,
  TrendingUp,
  Zap,
  CheckCircle2
} from 'lucide-react';

export const EarnMoreXP = ({ 
  activities = [], 
  userData, 
  onLaunchGame, 
  onClaimActivityReward 
}) => {
  const [activeModal, setActiveModal] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCardClick = (activity) => {
    if (activity.id === 'xp-catcher') {
      onLaunchGame();
      return;
    }

    if (activity.status === 'coming-soon') {
      showToast(`"${activity.title}" is scheduled for the upcoming VELOOP release!`);
      return;
    }

    setActiveModal(activity);
  };

  const getIcon = (type) => {
    switch (type) {
      case 'video': return <Play size={20} fill="#FFFFFF" />;
      case 'tasks': return <CheckSquare size={20} />;
      case 'refer': return <Users size={20} />;
      case 'magnet': return <Magnet size={20} />;
      case 'gamepad': return <Gamepad2 size={20} />;
      case 'streak': return <Flame size={20} />;
      case 'quiz': return <HelpCircle size={20} />;
      case 'hunt': return <Search size={20} />;
      default: return <Sparkles size={20} />;
    }
  };

  return (
    <div style={{ width: '100%', marginBottom: '26px' }}>
      {/* Toast Alert */}
      {toastMessage && (
        <div 
          style={{
            position: 'fixed',
            top: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
            border: '1px solid #F59E0B',
            color: '#FDE68A',
            padding: '10px 24px',
            borderRadius: '9999px',
            fontSize: '0.85rem',
            fontWeight: 800,
            boxShadow: '0 12px 30px rgba(0,0,0,0.7)',
            zIndex: 10000,
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          {toastMessage}
        </div>
      )}

      {/* TODAY'S BOOST Section */}
      <div 
        style={{
          background: 'linear-gradient(135deg, rgba(26, 32, 58, 0.75) 0%, rgba(16, 20, 36, 0.85) 100%)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '24px',
          padding: '18px 22px',
          marginBottom: '22px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <span style={{ fontSize: '1.1rem' }}>⚡</span>
          <span 
            style={{ 
              fontFamily: "'Outfit', sans-serif", 
              fontSize: '0.82rem', 
              fontWeight: 900, 
              color: '#FBBF24', 
              letterSpacing: '1.2px',
              textTransform: 'uppercase'
            }}
          >
            Today's Boost Metrics
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', textAlign: 'center' }}>
          {/* XP Earned */}
          <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '14px 8px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: '0.72rem', color: '#94A3B8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>XP Earned</div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.3rem', fontWeight: 900, color: '#FFFFFF' }}>
              {userData?.todayXPEarned || 215} <span style={{ fontSize: '0.8rem', color: '#C084FC' }}>XP</span>
            </div>
          </div>

          {/* Tasks Done */}
          <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '14px 8px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: '0.72rem', color: '#94A3B8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Tasks Done</div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.3rem', fontWeight: 900, color: '#FFFFFF' }}>
              {userData?.dailyTasksCompleted || 4} / {userData?.dailyTasksTotal || 8}
            </div>
          </div>

          {/* Streak */}
          <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '14px 8px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: '0.72rem', color: '#94A3B8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Daily Streak</div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.3rem', fontWeight: 900, color: '#F97316' }}>
              {userData?.streakDays || 7} Days 🔥
            </div>
          </div>
        </div>
      </div>

      {/* Header for Activities */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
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
            Earn & Level Up
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '0.82rem', margin: '2px 0 0' }}>
            Complete missions, stream spotlights, and play games to accelerate your progress.
          </p>
        </div>

        <button 
          onClick={onLaunchGame}
          style={{
            background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
            border: 'none',
            borderRadius: '50%',
            width: '34px',
            height: '34px',
            color: '#161827',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)'
          }}
          title="Play XP Catcher"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Quick Action Circles Row */}
      <div 
        style={{
          display: 'flex',
          gap: '14px',
          overflowX: 'auto',
          paddingBottom: '14px',
          marginBottom: '16px'
        }}
      >
        {activities.slice(0, 6).map((act) => (
          <div 
            key={act.id}
            onClick={() => handleCardClick(act)}
            style={{
              flex: '0 0 88px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer'
            }}
          >
            <div 
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '18px',
                background: act.iconBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                boxShadow: '0 6px 18px rgba(0,0,0,0.35)',
                marginBottom: '8px',
                transition: 'transform 0.2s ease'
              }}
            >
              {getIcon(act.iconType)}
            </div>
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#CBD5E1', textAlign: 'center', lineHeight: 1.2 }}>
              {act.title}
            </span>
          </div>
        ))}
      </div>

      {/* Earning Cards Detailed List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '22px' }}>
        {activities.map((act) => (
          <div 
            key={act.id}
            onClick={() => handleCardClick(act)}
            style={{
              background: 'rgba(22, 27, 46, 0.75)',
              border: act.id === 'xp-catcher' ? '1px solid rgba(56, 189, 248, 0.45)' : '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '18px',
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              position: 'relative'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div 
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '15px',
                  background: act.iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  flexShrink: 0
                }}
              >
                {getIcon(act.iconType)}
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h4 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.98rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                    {act.title}
                  </h4>
                  {act.badge && (
                    <span 
                      style={{
                        background: act.badge === 'Coming Soon' ? 'rgba(255,255,255,0.08)' : 'rgba(245, 158, 11, 0.2)',
                        color: act.badge === 'Coming Soon' ? '#94A3B8' : '#FBBF24',
                        fontSize: '0.66rem',
                        fontWeight: 900,
                        padding: '2px 8px',
                        borderRadius: '8px'
                      }}
                    >
                      {act.badge}
                    </span>
                  )}
                </div>

                <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '2px' }}>
                  {act.subtitle}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.92rem', fontWeight: 900, color: '#C084FC' }}>
                +{act.xpReward} XP
              </span>
              <ChevronRight size={17} color="#64748B" />
            </div>
          </div>
        ))}
      </div>

      {/* Motivational Banner */}
      <div 
        style={{
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(168, 85, 247, 0.12) 100%)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          borderRadius: '18px',
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <TrendingUp size={22} color="#FBBF24" />
          <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#FFFFFF' }}>
            Keep going! You're 80% to Diamond Master!
          </span>
        </div>

        <button 
          onClick={onLaunchGame}
          style={{
            background: 'var(--gold-sheen)',
            color: '#161827',
            border: 'none',
            borderRadius: '20px',
            padding: '8px 18px',
            fontSize: '0.82rem',
            fontWeight: 900,
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(245, 158, 11, 0.35)'
          }}
        >
          Play Game
        </button>
      </div>

      {/* Modal Dialog */}
      {activeModal && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(9, 11, 20, 0.88)',
            backdropFilter: 'blur(10px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
          onClick={() => setActiveModal(null)}
        >
          <div 
            style={{
              width: '100%',
              maxWidth: '400px',
              backgroundColor: '#161827',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '26px',
              padding: '26px',
              textAlign: 'center',
              boxShadow: '0 25px 60px rgba(0,0,0,0.85)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div 
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '20px',
                background: activeModal.iconBg,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                marginBottom: '16px'
              }}
            >
              {getIcon(activeModal.iconType)}
            </div>

            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.35rem', fontWeight: 900, color: '#FFFFFF', margin: '0 0 6px' }}>
              {activeModal.title}
            </h3>

            <p style={{ color: '#94A3B8', fontSize: '0.88rem', margin: '0 0 20px', lineHeight: 1.5 }}>
              {activeModal.subtitle}. You will be awarded <strong style={{ color: '#C084FC' }}>+{activeModal.xpReward} XP</strong> and <strong style={{ color: '#FDE68A' }}>+{activeModal.veReward} VEs</strong> directly.
            </p>

            <button 
              onClick={() => {
                onClaimActivityReward(activeModal);
                showToast(`Completed! Earned +${activeModal.xpReward} XP & +${activeModal.veReward} VEs`);
                setActiveModal(null);
              }}
              style={{
                width: '100%',
                background: 'var(--gold-sheen)',
                color: '#161827',
                fontFamily: "'Outfit', sans-serif",
                fontSize: '1rem',
                fontWeight: 900,
                border: 'none',
                borderRadius: '9999px',
                padding: '12px',
                cursor: 'pointer',
                marginBottom: '10px',
                boxShadow: '0 6px 20px rgba(245, 158, 11, 0.4)'
              }}
            >
              Complete & Claim Reward
            </button>

            <button 
              onClick={() => setActiveModal(null)}
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                color: '#94A3B8',
                fontSize: '0.85rem',
                cursor: 'pointer',
                padding: '8px'
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default EarnMoreXP;
