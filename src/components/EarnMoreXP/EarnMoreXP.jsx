import React, { useState, useEffect } from 'react';
import { VECoin } from '../Badges/VECoin';
import { XPOrb } from '../Badges/XPOrb';
import { WalletCoinFlowIllustration } from '../Badges/DashboardIllustrations';
import { spotlightClips } from '../../data/levelData';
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
  CheckCircle2,
  Copy,
  Check,
  X,
  Clock
} from 'lucide-react';

export const EarnMoreXP = ({
  activities = [],
  userData,
  dailyChecklist = [],
  onLaunchGame,
  onClaimActivityReward,
  onCompleteMissionItem
}) => {
  const [activeModal, setActiveModal] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [watchTimer, setWatchTimer] = useState(0);
  const [watchReady, setWatchReady] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Spotlight watch countdown when watch-earn modal is open
  useEffect(() => {
    if (!activeModal || activeModal.id !== 'watch-earn' || watchReady) return;
    if (watchTimer <= 0) {
      setWatchReady(true);
      return;
    }
    const t = setTimeout(() => setWatchTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [activeModal, watchTimer, watchReady]);

  const handleCardClick = (activity) => {
    if (activity.id === 'xp-catcher') {
      onLaunchGame('catcher');
      return;
    }
    if (activity.id === 'mini-games') {
      onLaunchGame('sprint');
      return;
    }
    if (activity.id === 'watch-earn') {
      setWatchReady(false);
      setWatchTimer(spotlightClips[0]?.durationSec || 4);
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

  const completedChecklistCount = dailyChecklist.filter((c) => c.completed).length;

  return (
    <div style={{ width: '100%' }}>
      {/* Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            top: '76px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
            border: '1px solid #F59E0B',
            color: '#FDE68A',
            padding: '9px 18px',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            fontWeight: 800,
            boxShadow: '0 12px 30px rgba(0,0,0,0.75)',
            zIndex: 10000,
            animation: 'fadeIn 0.2s ease-out',
            textAlign: 'center',
            maxWidth: '92vw'
          }}
        >
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div className="hide-on-xs" style={{ flexShrink: 0 }}>
            <WalletCoinFlowIllustration size={52} />
          </div>
          <div>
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
              Earn More XP & Rewards
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '0.76rem', margin: '2px 0 0' }}>
              Actionable channels to accelerate progress toward Level {String(userData?.nextLevel || 6).padStart(2, '0')}.
            </p>
          </div>
        </div>
        <div
          style={{
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            borderRadius: '12px',
            padding: '6px 12px',
            fontSize: '0.74rem',
            fontWeight: 800,
            color: '#FDE68A'
          }}
        >
          Keep going! You&apos;re doing great!
        </div>
      </div>

      {/* Quick Action Bar */}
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
          <button
            key={act.id}
            onClick={() => handleCardClick(act)}
            style={{
              background: 'none',
              border: 'none',
              flex: '0 0 82px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer'
            }}
          >
            <div
              className="interactive-hover-card"
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '16px',
                background: act.iconBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                boxShadow: '0 6px 16px rgba(0,0,0,0.35)',
                marginBottom: '6px'
              }}
            >
              {getIcon(act.iconType)}
            </div>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#CBD5E1', textAlign: 'center', lineHeight: 1.2 }}>
              {act.title}
            </span>
          </button>
        ))}
      </div>

      {/* Responsive 2-Column Earning Cards Grid */}
      <div className="earning-cards-grid">
        {activities.map((act) => {
          const isPlayable = act.id === 'xp-catcher' || act.id === 'mini-games';
          const isComingSoon = act.status === 'coming-soon';

          return (
            <div
              key={act.id}
              onClick={() => handleCardClick(act)}
              className="interactive-hover-card"
              style={{
                background: 'linear-gradient(145deg, rgba(27, 31, 51, 0.85) 0%, rgba(19, 22, 39, 0.94) 100%)',
                border: isPlayable
                  ? '1px solid rgba(56, 189, 248, 0.38)'
                  : isComingSoon
                    ? '1px solid rgba(255, 255, 255, 0.06)'
                    : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '18px',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                gap: '12px',
                opacity: isComingSoon ? 0.8 : 1
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '13px',
                    background: act.iconBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    flexShrink: 0,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.35)'
                  }}
                >
                  {getIcon(act.iconType)}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '0.92rem', color: '#FFFFFF' }}>
                      {act.title}
                    </span>

                    {act.badge && (
                      <span
                        style={{
                          background: isComingSoon
                            ? 'rgba(148, 163, 184, 0.15)'
                            : isPlayable
                              ? 'rgba(56, 189, 248, 0.18)'
                              : 'rgba(245, 158, 11, 0.18)',
                          border: isComingSoon
                            ? '1px solid rgba(148, 163, 184, 0.3)'
                            : isPlayable
                              ? '1px solid rgba(56, 189, 248, 0.4)'
                              : '1px solid rgba(245, 158, 11, 0.4)',
                          color: isComingSoon ? '#CBD5E1' : isPlayable ? '#7DD3FC' : '#FDE68A',
                          fontSize: '0.62rem',
                          fontWeight: 800,
                          padding: '1px 6px',
                          borderRadius: '6px',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {isComingSoon ? 'Coming Soon' : act.badge}
                      </span>
                    )}
                  </div>

                  <p style={{ fontSize: '0.74rem', color: '#94A3B8', margin: '2px 0 4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {act.subtitle}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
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
                    {act.cooldown && (
                      <span style={{ fontSize: '0.68rem', color: '#64748B' }}>({act.cooldown})</span>
                    )}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: isComingSoon ? '#94A3B8' : isPlayable ? '#38BDF8' : '#FBBF24',
                  background: isComingSoon ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.06)',
                  padding: '6px 10px',
                  borderRadius: '10px',
                  flexShrink: 0,
                  whiteSpace: 'nowrap'
                }}
              >
                <span className="hide-on-xs">{act.actionLabel || 'Open'}</span>
                <ChevronRight size={14} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Specialized Interactive Modal for Each Earning Feature */}
      {activeModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(9, 11, 20, 0.88)',
            backdropFilter: 'blur(12px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            animation: 'fadeIn 0.2s ease-out'
          }}
          onClick={() => setActiveModal(null)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '410px',
              maxHeight: '90vh',
              overflowY: 'auto',
              backgroundColor: '#161827',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: '24px',
              padding: '24px 20px',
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
                width: '32px',
                height: '32px',
                color: '#94A3B8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              aria-label="Close"
            >
              <X size={16} />
            </button>

            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '16px',
                background: activeModal.iconBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                margin: '4px auto 12px'
              }}
            >
              {getIcon(activeModal.iconType)}
            </div>

            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.28rem', fontWeight: 900, color: '#FFFFFF', margin: '0 0 4px' }}>
              {activeModal.title}
            </h3>
            <p style={{ color: '#94A3B8', fontSize: '0.82rem', margin: '0 0 16px', lineHeight: 1.4 }}>
              {activeModal.subtitle}
            </p>

            {/* Case 1: Watch & Earn Interactive Spotlight */}
            {activeModal.id === 'watch-earn' && (
              <div>
                <div style={{ background: 'rgba(15, 17, 29, 0.9)', border: '1px solid rgba(168, 85, 247, 0.35)', borderRadius: '16px', padding: '16px', marginBottom: '16px', textAlign: 'left' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#C084FC', textTransform: 'uppercase' }}>
                      Partner Spotlight
                    </span>
                    <span style={{ fontSize: '0.72rem', color: watchReady ? '#34D399' : '#FBBF24', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} /> {watchReady ? 'Verified!' : `${watchTimer}s remaining`}
                    </span>
                  </div>
                  <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.92rem', marginBottom: '8px' }}>
                    {spotlightClips[0].title}
                  </div>
                  <div style={{ width: '100%', height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: watchReady ? '100%' : `${((4 - watchTimer) / 4) * 100}%`,
                        height: '100%',
                        background: watchReady ? '#10B981' : 'linear-gradient(90deg, #A855F7, #38BDF8)',
                        transition: 'width 0.9s linear'
                      }}
                    />
                  </div>
                </div>

                <button
                  disabled={!watchReady}
                  onClick={() => {
                    onClaimActivityReward(activeModal, 'Watched Spotlight Clip');
                    setActiveModal(null);
                    showToast(`Spotlight verified! +${activeModal.xpReward} XP & +${activeModal.veReward} VEs credited.`);
                  }}
                  style={{
                    width: '100%',
                    background: watchReady ? 'var(--gold-sheen)' : 'rgba(255,255,255,0.08)',
                    color: watchReady ? '#161827' : '#64748B',
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: '0.92rem',
                    fontWeight: 900,
                    border: 'none',
                    borderRadius: '9999px',
                    padding: '12px',
                    cursor: watchReady ? 'pointer' : 'not-allowed'
                  }}
                >
                  {watchReady ? `Claim +${activeModal.xpReward} XP & +${activeModal.veReward} VEs` : `Verifying Stream (${watchTimer}s)...`}
                </button>
              </div>
            )}

            {/* Case 2: Interactive Daily Missions Checklist */}
            {activeModal.id === 'daily-tasks' && (
              <div>
                <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#34D399' }}>
                    {completedChecklistCount} / {dailyChecklist.length} Checklist Tasks Completed
                  </div>
                  {dailyChecklist.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        background: item.completed ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255,255,255,0.04)',
                        border: item.completed ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '12px',
                        padding: '10px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                        <CheckCircle2 size={16} color={item.completed ? '#10B981' : '#64748B'} style={{ flexShrink: 0 }} />
                        <div>
                          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: item.completed ? '#94A3B8' : '#FFFFFF', textDecoration: item.completed ? 'line-through' : 'none' }}>
                            {item.title}
                          </div>
                          <div style={{ fontSize: '0.68rem', color: '#C084FC', fontWeight: 700 }}>
                            +{item.xp} XP • +{item.ves} VEs
                          </div>
                        </div>
                      </div>

                      <button
                        disabled={item.completed}
                        onClick={() => {
                          onCompleteMissionItem(item.id);
                          showToast(`Mission completed! +${item.xp} XP & +${item.ves} VEs`);
                        }}
                        style={{
                          background: item.completed ? 'rgba(16,185,129,0.16)' : 'var(--gold-sheen)',
                          color: item.completed ? '#34D399' : '#161827',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '5px 10px',
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          cursor: item.completed ? 'default' : 'pointer',
                          flexShrink: 0
                        }}
                      >
                        {item.completed ? 'Done' : 'Verify'}
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setActiveModal(null)}
                  style={{
                    width: '100%',
                    background: 'rgba(255,255,255,0.08)',
                    color: '#FFFFFF',
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: '0.9rem',
                    fontWeight: 800,
                    border: '1px solid rgba(255,255,255,0.14)',
                    borderRadius: '9999px',
                    padding: '11px',
                    cursor: 'pointer'
                  }}
                >
                  Close Checklist
                </button>
              </div>
            )}

            {/* Case 3: Refer & Earn Invite Copy */}
            {activeModal.id === 'refer-earn' && (
              <div>
                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: '14px', padding: '12px', marginBottom: '14px' }}>
                  <div style={{ fontSize: '0.68rem', color: '#94A3B8', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Your Personal Invite Link
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', background: '#0F111D', padding: '8px 10px', borderRadius: '10px' }}>
                    <code style={{ fontSize: '0.76rem', color: '#FDE68A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      https://veloop.app/ref/VELOOPER05
                    </code>
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText('https://veloop.app/ref/VELOOPER05').catch(() => {});
                        setCopiedRef(true);
                        setTimeout(() => setCopiedRef(false), 2000);
                      }}
                      style={{
                        background: 'rgba(245,158,11,0.2)',
                        border: 'none',
                        borderRadius: '7px',
                        color: '#FBBF24',
                        padding: '5px 8px',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.72rem',
                        fontWeight: 800
                      }}
                    >
                      {copiedRef ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedRef ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onClaimActivityReward(activeModal, 'Referral Invite Bonus');
                    setActiveModal(null);
                    showToast(`Demo referral credited! +${activeModal.xpReward} XP & +${activeModal.veReward} VEs`);
                  }}
                  style={{
                    width: '100%',
                    background: 'var(--gold-sheen)',
                    color: '#161827',
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: '0.92rem',
                    fontWeight: 900,
                    border: 'none',
                    borderRadius: '9999px',
                    padding: '12px',
                    cursor: 'pointer'
                  }}
                >
                  Simulate Referral Bonus (+{activeModal.xpReward} XP)
                </button>
              </div>
            )}

            {/* Case 4: Streak Bonus / Coming Soon / Generic */}
            {activeModal.id !== 'watch-earn' && activeModal.id !== 'daily-tasks' && activeModal.id !== 'refer-earn' && (
              <div>
                <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '12px', borderRadius: '14px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '0.7rem', color: '#94A3B8', marginBottom: '5px', textTransform: 'uppercase' }}>
                    {activeModal.status === 'coming-soon' ? 'Upcoming Feature Preview' : 'Eligible Reward'}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 900, color: '#C084FC', fontSize: '0.98rem' }}>
                      <XPOrb size={18} glow={false} /> +{activeModal.xpReward} XP
                    </span>
                    {activeModal.veReward && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 900, color: '#FDE68A', fontSize: '0.98rem' }}>
                        <VECoin size={18} glow={false} /> +{activeModal.veReward} VEs
                      </span>
                    )}
                  </div>
                </div>

                {activeModal.status === 'coming-soon' ? (
                  <button
                    onClick={() => setActiveModal(null)}
                    style={{
                      width: '100%',
                      background: 'rgba(255, 255, 255, 0.09)',
                      color: '#E2E8F0',
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: '0.92rem',
                      fontWeight: 800,
                      border: '1px solid rgba(255, 255, 255, 0.16)',
                      borderRadius: '9999px',
                      padding: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    Coming Soon — Notify Me
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      onClaimActivityReward(activeModal);
                      setActiveModal(null);
                      showToast(`Streak reward verified! +${activeModal.xpReward} XP`);
                    }}
                    style={{
                      width: '100%',
                      background: 'var(--gold-sheen)',
                      color: '#161827',
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: '0.92rem',
                      fontWeight: 900,
                      border: 'none',
                      borderRadius: '9999px',
                      padding: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    {activeModal.status === 'claimed' ? 'Claim Bonus Streak Check-in' : 'Complete & Claim Reward'}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default EarnMoreXP;
