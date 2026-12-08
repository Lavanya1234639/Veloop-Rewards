import React, { useState } from 'react';
import { RewardChest } from '../Badges/RewardChest';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { Lock, Info, ChevronRight, Sparkles, X, CheckCircle2 } from 'lucide-react';

export const NextLevelRewardCard = ({
  rewardData,
  nextLevel = 6,
  requiredXP = 8000,
  currentXP = 6420,
  onOpenRewardInfo
}) => {
  const [showDrawer, setShowDrawer] = useState(false);

  const veAmount = rewardData?.veAmount ?? 500;
  const gemsAmount = rewardData?.gemsAmount ?? 25;
  const spinsAmount = rewardData?.spins ?? 2;
  const vaultTitle = rewardData?.badgeName ? `${rewardData.badgeName} Vault` : (rewardData?.title || `Level ${String(nextLevel).padStart(2, '0')} Vault`);
  const perks = rewardData?.perks || [
    'Higher daily XP earning ceiling',
    'Exclusive weekly Diamond cup access',
    'Priority zero-fee reward redemptions'
  ];

  const progressPercent = Math.min(100, Math.round((currentXP / requiredXP) * 100));

  return (
    <>
      <div
        className="responsive-card"
        style={{
          background: 'linear-gradient(155deg, rgba(36, 28, 68, 0.88) 0%, rgba(18, 20, 39, 0.98) 100%)',
          border: '1px solid rgba(168, 85, 247, 0.28)',
          borderRadius: '22px',
          boxShadow: '0 16px 38px rgba(0, 0, 0, 0.45)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          boxSizing: 'border-box'
        }}
      >
        {/* Clean Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Lock size={13} color="#C084FC" />
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#D8B4FE' }}>
              Next Level Reward
            </span>
            <button
              onClick={onOpenRewardInfo}
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: 'none',
                borderRadius: '50%',
                color: '#94A3B8',
                cursor: 'pointer',
                width: '21px',
                height: '21px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="Reward Policy Details"
              aria-label="Reward Info"
            >
              <Info size={12} />
            </button>
          </div>

          <span className="tabular-nums" style={{ fontSize: '0.76rem', color: '#94A3B8', fontWeight: 700 }}>
            Level {String(nextLevel).padStart(2, '0')}
          </span>
        </div>

        {/* Center Content: Title + Compact Reward Assets + 3D Chest */}
        <div className="reward-center-row">
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 'clamp(1.12rem, 3.6vw, 1.3rem)',
                fontWeight: 900,
                color: '#FFFFFF',
                margin: '0 0 10px',
                letterSpacing: '-0.2px'
              }}
            >
              {vaultTitle}
            </h3>

            {/* Clean Icon + Amount Chips */}
            <div className="reward-pills-row">
              <div
                style={{
                  background: 'rgba(245, 158, 11, 0.12)',
                  borderRadius: '10px',
                  padding: '5px 9px',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  color: '#FDE68A',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  whiteSpace: 'nowrap'
                }}
              >
                <VECoin size={14} glow={false} />
                <span>+{veAmount.toLocaleString()}</span>
              </div>

              <div
                style={{
                  background: 'rgba(168, 85, 247, 0.14)',
                  borderRadius: '10px',
                  padding: '5px 9px',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  color: '#E9D5FF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  whiteSpace: 'nowrap'
                }}
              >
                <GemCrystal size={13} variant="amethyst" glow={false} />
                <span>+{gemsAmount}</span>
              </div>

              {spinsAmount > 0 && (
                <div
                  style={{
                    background: 'rgba(56, 189, 248, 0.12)',
                    borderRadius: '10px',
                    padding: '5px 9px',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    color: '#BAE6FD',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    whiteSpace: 'nowrap'
                  }}
                >
                  <Sparkles size={11} />
                  <span>{spinsAmount} Spins</span>
                </div>
              )}
            </div>
          </div>

          <div
            onClick={() => setShowDrawer(true)}
            className="reward-chest-wrap"
            style={{
              cursor: 'pointer',
              padding: '4px'
            }}
            title="Inspect Vault"
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '-8px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(168, 85, 247, 0.34) 0%, rgba(245, 158, 11, 0.16) 55%, transparent 72%)',
                filter: 'blur(10px)',
                animation: 'pulseHalo 3.5s ease-in-out infinite',
                pointerEvents: 'none'
              }}
            />
            <RewardChest size={78} animated={true} />
          </div>
        </div>

        {/* Bottom Progress & Inspect CTA */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px', gap: '8px' }}>
            <span className="tabular-nums" style={{ fontSize: '0.74rem', color: '#94A3B8', fontWeight: 700 }}>
              {progressPercent}% Unlocked
            </span>
            <button
              onClick={() => setShowDrawer(true)}
              style={{
                background: 'none',
                border: 'none',
                color: '#FBBF24',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: 'pointer',
                padding: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px',
                whiteSpace: 'nowrap'
              }}
            >
              <span>Inspect Vault</span>
              <ChevronRight size={14} />
            </button>
          </div>
          <div style={{ width: '100%', height: '7px', borderRadius: '999px', background: 'rgba(12, 14, 24, 0.85)', border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden' }}>
            <div
              style={{
                width: `${progressPercent}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #9333EA 0%, #38BDF8 100%)',
                borderRadius: '999px',
                transition: 'width 0.6s ease',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 0 12px rgba(56, 189, 248, 0.55)'
              }}
            >
              <div className="xp-bar-gleam" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Vault Breakdown Modal */}
      {showDrawer && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(9, 11, 20, 0.9)',
            backdropFilter: 'blur(14px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            animation: 'fadeIn 0.2s ease-out'
          }}
          onClick={() => setShowDrawer(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '400px',
              maxHeight: '90vh',
              overflowY: 'auto',
              backgroundColor: '#161827',
              border: '1px solid rgba(168, 85, 247, 0.45)',
              borderRadius: '24px',
              padding: '24px 20px',
              boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowDrawer(false)}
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

            <div style={{ margin: '4px 0 12px' }}>
              <RewardChest size={90} animated={true} />
            </div>

            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.35rem', fontWeight: 900, color: '#FFFFFF', margin: '0 0 6px' }}>
              Level {String(nextLevel).padStart(2, '0')} Reward Vault
            </h3>
            <p style={{ color: '#94A3B8', fontSize: '0.82rem', margin: '0 0 18px', lineHeight: 1.45 }}>
              Unlocks automatically at {requiredXP.toLocaleString()} XP.
            </p>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px', textAlign: 'left' }}>
              <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <VECoin size={22} />
                <div style={{ fontWeight: 800, color: '#FDE68A', fontSize: '0.9rem' }}>+{veAmount.toLocaleString()} VEs</div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <GemCrystal size={20} variant="amethyst" />
                <div style={{ fontWeight: 800, color: '#E9D5FF', fontSize: '0.9rem' }}>+{gemsAmount} Premium Gems</div>
              </div>

              {spinsAmount > 0 && (
                <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Sparkles size={18} color="#38BDF8" />
                  <div style={{ fontWeight: 800, color: '#38BDF8', fontSize: '0.9rem' }}>{spinsAmount} Bonus Wheel Spins</div>
                </div>
              )}
            </div>

            {perks.length > 0 && (
              <div style={{ width: '100%', background: 'rgba(16, 185, 129, 0.06)', borderRadius: '14px', padding: '12px', marginBottom: '18px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {perks.map((p, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '0.76rem', color: '#CBD5E1' }}>
                    <CheckCircle2 size={13} color="#10B981" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setShowDrawer(false)}
              style={{
                width: '100%',
                background: 'var(--gold-sheen)',
                color: '#161827',
                fontFamily: "'Outfit', sans-serif",
                fontSize: '0.95rem',
                fontWeight: 900,
                border: 'none',
                borderRadius: '9999px',
                padding: '12px',
                cursor: 'pointer'
              }}
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default NextLevelRewardCard;
