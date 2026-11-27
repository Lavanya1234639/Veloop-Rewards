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
  CheckCircle2,
  X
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
      case 'video': return <Play size={18} fill="#FFFFFF" />;
      case 'tasks': return <CheckSquare size={18} />;
      case 'refer': return <Users size={18} />;
      case 'magnet': return <Magnet size={18} />;
      case 'gamepad': return <Gamepad2 size={18} />;
      case 'streak': return <Flame size={18} />;
      case 'quiz': return <HelpCircle size={18} />;
      case 'hunt': return <Search size={18} />;
      default: return <Sparkles size={18} />;
    }
  };

  return (
    <div style={{ width: '100%', marginBottom: '24px' }}>
      {/* Toast Alert */}
      {toastMessage && (
        <div 
          style={{
            position: 'fixed',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
            border: '1px solid #F59E0B',
            color: '#FDE68A',
            padding: '8px 18px',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            fontWeight: 800,
            boxShadow: '0 12px 30px rgba(0,0,0,0.7)',
            zIndex: 10000,
            animation: 'fadeIn 0.2s ease-out',
            textAlign: 'center',
            maxWidth: '90vw'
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
          borderRadius: '20px',
          padding: '14px 16px',
          marginBottom: '18px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.3)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
          <span style={{ fontSize: '1rem' }}>⚡</span>
          <span 
            style={{ 
              fontFamily: "'Outfit', sans-serif", 
              fontSize: '0.78rem', 
              fontWeight: 900, 
              color: '#FBBF24', 
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}
          >
            Today's Boost Metrics
          </span>
        </div>

        <div className="boost-metrics-grid">
          {/* XP Earned */}
          <div className="boost-metrics-item" style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '12px 8px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="boost-metrics-label" style={{ fontSize: '0.7rem', color: '#94A3B8', marginBottom: '3px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>XP Earned</div>
            <div className="boost-metrics-val" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.25rem', fontWeight: 900, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
              {userData?.todayXPEarned || 215} <span style={{ fontSize: '0.75rem', color: '#C084FC' }}>XP</span>
            </div>
          </div>

          {/* Tasks Done */}
          <div className="boost-metrics-item" style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '12px 8px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="boost-metrics-label" style={{ fontSize: '0.7rem', color: '#94A3B8', marginBottom: '3px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Tasks Done</div>
            <div className="boost-metrics-val" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.25rem', fontWeight: 900, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
              {userData?.dailyTasksCompleted || 4} / {userData?.dailyTasksTotal || 8}
            </div>
          </div>

          {/* Streak */}
          <div className="boost-metrics-item" style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '12px 8px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="boost-metrics-label" style={{ fontSize: '0.7rem', color: '#94A3B8', marginBottom: '3px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Daily Streak</div>
            <div className="boost-metrics-val" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.25rem', fontWeight: 900, color: '#F97316', whiteSpace: 'nowrap' }}>
              {userData?.streakDays || 7} Days 🔥
            </div>
          </div>
        </div>
      </div>

      {/* Header for Activities */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
        <div>
          <h2 
            style={{ 
              fontFamily: "'Outfit', sans-serif", 
              fontSize: 'clamp(1.1rem, 3.5vw, 1.25rem)', 
              fontWeight: 900, 
              color: '#FFFFFF',
              margin: 0,
              letterSpacing: '-0.2px'
            }}
          >
            Earn & Level Up
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '0.78rem', margin: '2px 0 0' }}>
            Complete missions, stream spotlights, and play games to accelerate progress.
          </p>
        </div>
      </div>

      {/* Quick Action Circles Row */}
      <div 
        style={{
          display: 'flex',
          gap: '12px',
          overflowX: 'auto',
          paddingBottom: '10px',
          marginBottom: '14px',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {activities.slice(0, 6).map((act) => (
          <div 
            key={act.id}
            onClick={() => handleCardClick(act)}
            style={{
              flex: '0 0 78px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer'
            }}
          >
            <div 
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '16px',
                background: act.iconBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
                marginBottom: '6px',
                transition: 'transform 0.2s ease'
              }}
            >
              {getIcon(act.iconType)}
            </div>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#CBD5E1', textAlign: 'center', lineHeight: 1.2 }}>
              {act.title}
            </span>
          </div>
        ))}
      </div>

      {/* Earning Cards Detailed List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {activities.map((act) => (
          <div 
            key={act.id}
            onClick={() => handleCardClick(act)}
            style={{
              background: 'rgba(22, 27, 46, 0.75)',
              border: act.id === 'xp-catcher' ? '1px solid rgba(56, 189, 248, 0.45)' : '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '16px',
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              position: 'relative',
              gap: '10px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0 }}>
              <div 
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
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

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.84rem', color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {act.title}
                  </span>
                  {act.badge && (
                    <span 
                      style={{
                        background: act.badge.includes('PROMO') ? 'rgba(245, 158, 11, 0.2)' : 'rgba(56, 189, 248, 0.2)',
                        border: act.badge.includes('PROMO') ? '1px solid rgba(245, 158, 11, 0.4)' : '1px solid rgba(56, 189, 248, 0.4)',
                        color: act.badge.includes('PROMO') ? '#FBBF24' : '#38BDF8',
                        fontSize: '0.62rem',
                        fontWeight: 800,
                        padding: '1px 5px',
                        borderRadius: '4px'
                      }}
                    >
                      {act.badge}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                  <span style={{ color: '#C084FC', fontWeight: 800, fontSize: '0.74rem' }}>
                    +{act.xpReward} XP
                  </span>
                  {act.veReward && (
                    <>
                      <span style={{ color: '#475569' }}>•</span>
                      <span style={{ color: '#FDE68A', fontWeight: 800, fontSize: '0.74rem' }}>
                        +{act.veReward} VEs
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <ChevronRight size={16} color="#64748B" style={{ flexShrink: 0 }} />
          </div>
        ))}
      </div>

      {/* Activity Details / Claim Modal */}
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
            WebkitBackdropFilter: 'blur(10px)',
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
              maxWidth: '380px',
              maxHeight: '90vh',
              overflowY: 'auto',
              backgroundColor: '#161827',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '24px',
              padding: '22px 20px',
              boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
              textAlign: 'center',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setActiveModal(null)}
              style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: 'none',
                borderRadius: '50%',
                width: '30px',
                height: '30px',
                color: '#94A3B8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              aria-label="Close"
            >
              <X size={15} />
            </button>

            <div 
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '18px',
                background: activeModal.iconBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                margin: '6px auto 12px'
              }}
            >
              {getIcon(activeModal.iconType)}
            </div>

            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.25rem', fontWeight: 900, color: '#FFFFFF', margin: '0 0 6px' }}>
              {activeModal.title}
            </h3>

            <p style={{ color: '#94A3B8', fontSize: '0.82rem', margin: '0 0 16px', lineHeight: 1.4 }}>
              {activeModal.description}
            </p>

            <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '12px', borderRadius: '14px', marginBottom: '18px' }}>
              <div style={{ fontSize: '0.72rem', color: '#94A3B8', marginBottom: '4px', textTransform: 'uppercase' }}>Reward Allocated</div>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontWeight: 900, color: '#C084FC', fontSize: '1rem' }}>+{activeModal.xpReward} XP</span>
                {activeModal.veReward && (
                  <span style={{ fontWeight: 900, color: '#FDE68A', fontSize: '1rem' }}>+{activeModal.veReward} VEs</span>
                )}
              </div>
            </div>

            <button 
              onClick={() => {
                onClaimActivityReward(activeModal);
                setActiveModal(null);
                showToast(`Successfully claimed +${activeModal.xpReward} XP!`);
              }}
              style={{
                width: '100%',
                background: 'var(--gold-sheen)',
                color: '#161827',
                fontFamily: "'Outfit', sans-serif",
                fontSize: '0.9rem',
                fontWeight: 900,
                border: 'none',
                borderRadius: '9999px',
                padding: '11px',
                cursor: 'pointer'
              }}
            >
              Complete & Claim Reward
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default EarnMoreXP;
