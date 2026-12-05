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
  const vaultTitle = rewardData?.title || `Level ${String(nextLevel).padStart(2, '0')} Diamond Vault`;
  const perks = rewardData?.perks || [
    'Higher daily XP earning ceiling',
    'Exclusive weekly Diamond cup access',
    'Priority zero-fee reward redemptions'
  ];

  const progressPercent = Math.min(100, Math.round((currentXP / requiredXP) * 100));
  const xpRemaining = Math.max(0, requiredXP - currentXP);

  return (
    <>
      <div
        className="responsive-card hud-frame-card"
        style={{
          background: 'linear-gradient(150deg, rgba(38, 28, 72, 0.9) 0%, rgba(18, 20, 39, 0.98) 100%)',
          border: '1px solid rgba(168, 85, 247, 0.42)',
          borderRadius: '22px',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          boxSizing: 'border-box'
        }}
      >
        <span className="hud-corner-tl" aria-hidden="true" />
        <span className="hud-corner-tr" aria-hidden="true" />
        <span className="hud-corner-bl" aria-hidden="true" />
        <span className="hud-corner-br" aria-hidden="true" />
        {/* Top Row: Locked Tag + Threshold */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            marginBottom: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                background: 'rgba(168, 85, 247, 0.2)',
                border: '1px solid rgba(168, 85, 247, 0.42)',
                color: '#D8B4FE',
                fontSize: '0.66rem',
                fontWeight: 800,
                letterSpacing: '0.5px',
                padding: '3px 8px',
                borderRadius: '7px',
                textTransform: 'uppercase',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                whiteSpace: 'nowrap'
              }}
            >
              <Lock size={10} /> UPCOMING VAULT
            </span>
            <button
              onClick={onOpenRewardInfo}
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                color: '#94A3B8',
                cursor: 'pointer',
                width: '22px',
                height: '22px',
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

          <span
            className="tabular-nums"
            style={{
              fontSize: '0.72rem',
              color: '#C084FC',
              fontWeight: 800,
              background: 'rgba(168, 85, 247, 0.12)',
              padding: '3px 9px',
              borderRadius: '8px',
              border: '1px solid rgba(168, 85, 247, 0.28)',
              whiteSpace: 'nowrap'
            }}
          >
            Unlocks at {requiredXP.toLocaleString()} XP
          </span>
        </div>

        {/* Center Content: Title + Reward Chips + Animated Chest */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '14px' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 'clamp(1.12rem, 3.6vw, 1.32rem)',
                fontWeight: 900,
                color: '#FFFFFF',
                margin: '0 0 4px',
                letterSpacing: '-0.2px'
              }}
            >
              Level {String(nextLevel).padStart(2, '0')} {rewardData?.badgeName ? `${rewardData.badgeName} Vault` : vaultTitle}
            </h3>

            <p style={{ color: '#94A3B8', fontSize: '0.78rem', margin: '0 0 11px', lineHeight: 1.4 }}>
              Guaranteed bundle credited upon reaching Level {String(nextLevel).padStart(2, '0')}.
            </p>

            {/* Reward Pills */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <div
                style={{
                  background: 'rgba(245, 158, 11, 0.13)',
                  border: '1px solid rgba(245, 158, 11, 0.36)',
                  borderRadius: '9px',
                  padding: '4px 9px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  color: '#FDE68A',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  whiteSpace: 'nowrap'
                }}
              >
                <VECoin size={14} glow={false} />
                <span>+{veAmount.toLocaleString()} VEs</span>
              </div>

              <div
                style={{
                  background: 'rgba(168, 85, 247, 0.13)',
                  border: '1px solid rgba(168, 85, 247, 0.36)',
                  borderRadius: '9px',
                  padding: '4px 9px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  color: '#E9D5FF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  whiteSpace: 'nowrap'
                }}
              >
                <GemCrystal size={13} variant="amethyst" glow={false} />
                <span>+{gemsAmount} Gems</span>
              </div>

              {spinsAmount > 0 && (
                <div
                  style={{
                    background: 'rgba(56, 189, 248, 0.12)',
                    border: '1px solid rgba(56, 189, 248, 0.34)',
                    borderRadius: '9px',
                    padding: '4px 9px',
                    fontSize: '0.74rem',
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
            style={{
              cursor: 'pointer',
              flexShrink: 0,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6px'
            }}
            title="Click to inspect vault"
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '-4px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(168, 85, 247, 0.35) 0%, rgba(245, 158, 11, 0.14) 55%, transparent 72%)',
                filter: 'blur(8px)',
                animation: 'pulseHalo 3.5s ease-in-out infinite',
                pointerEvents: 'none'
              }}
            />
            <RewardChest size={86} animated={true} />
          </div>
        </div>

        {/* Bottom Unlock Progress & Inspect CTA */}
        <div style={{ paddingTop: '10px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', gap: '8px' }}>
            <span className="tabular-nums" style={{ fontSize: '0.71rem', color: '#94A3B8', fontWeight: 700, letterSpacing: '0.3px' }}>
              VAULT DECRYPTION: <strong style={{ color: '#E9D5FF' }}>{progressPercent}%</strong> ({xpRemaining.toLocaleString()} XP left)
            </span>
            <button
              onClick={() => setShowDrawer(true)}
              style={{
                background: 'none',
                border: 'none',
                color: '#FBBF24',
                fontSize: '0.76rem',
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
          <div style={{ width: '100%', height: '5px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
            <div
              style={{
                width: `${progressPercent}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #9333EA 0%, #38BDF8 100%)',
                borderRadius: '999px',
                transition: 'width 0.6s ease'
              }}
            />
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
              maxWidth: '410px',
              maxHeight: '90vh',
              overflowY: 'auto',
              backgroundColor: '#161827',
              border: '1px solid rgba(168, 85, 247, 0.45)',
              borderRadius: '24px',
              padding: '24px 20px',
              boxShadow: '0 25px 60px rgba(0,0,0,0.85), 0 0 40px rgba(168, 85, 247, 0.24)',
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
              Reach {requiredXP.toLocaleString()} XP to unlock and credit this reward bundle to your account.
            </p>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px', textAlign: 'left' }}>
              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', padding: '10px 12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <VECoin size={22} />
                <div>
                  <div style={{ fontWeight: 800, color: '#FDE68A', fontSize: '0.9rem' }}>+{veAmount.toLocaleString()} VEs</div>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>Redeemable across VELOOP vouchers and gift cards</div>
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', padding: '10px 12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <GemCrystal size={20} variant="amethyst" />
                <div>
                  <div style={{ fontWeight: 800, color: '#E9D5FF', fontSize: '0.9rem' }}>+{gemsAmount} Premium Gems</div>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>Priority entry to weekly tournament prize pools</div>
                </div>
              </div>

              {spinsAmount > 0 && (
                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', padding: '10px 12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Sparkles size={18} color="#38BDF8" />
                  <div>
                    <div style={{ fontWeight: 800, color: '#38BDF8', fontSize: '0.9rem' }}>{spinsAmount} Bonus Wheel Spins</div>
                    <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>Guaranteed XP or multiplier drop spins</div>
                  </div>
                </div>
              )}
            </div>

            {perks.length > 0 && (
              <div style={{ width: '100%', background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '14px', padding: '12px', marginBottom: '18px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ fontSize: '0.7rem', color: '#34D399', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Tier Perks Included
                </div>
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
