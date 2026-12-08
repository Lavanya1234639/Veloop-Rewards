import React from 'react';
import { LevelBadge } from '../Badges/LevelBadge';
import { RewardTowerIllustration } from '../Badges/DashboardIllustrations';
import { Info, ChevronRight, Zap } from 'lucide-react';

export const LevelHero = ({
  userData,
  currentTierInfo,
  activeBooster,
  onOpenLevelInfo,
  onTriggerLevelUp
}) => {
  const currentXP = userData?.currentXP ?? 6420;
  const requiredXP = userData?.requiredXP ?? 8000;
  const currentLevel = userData?.currentLevel ?? 5;
  const nextLevel = userData?.nextLevel ?? 6;
  const tierName = currentTierInfo?.name || userData?.currentTierName || 'Platinum Champion';
  const xpNeeded = Math.max(0, requiredXP - currentXP);
  const progressPercent = Math.min(100, Math.round((currentXP / requiredXP) * 100));
  const isMaxTier = currentLevel === nextLevel && xpNeeded === 0;

  return (
    <div
      className="responsive-card"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(circle at 22% 38%, rgba(168, 85, 247, 0.16) 0%, rgba(24, 28, 52, 0.94) 55%, rgba(16, 18, 34, 0.98) 100%)',
        border: '1px solid rgba(245, 158, 11, 0.24)',
        borderRadius: '24px',
        boxShadow: '0 20px 48px rgba(0, 0, 0, 0.5)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        boxSizing: 'border-box'
      }}
    >
      {/* Subtle Tower Illustration Accent in Top-Right */}
      <div
        className="hide-on-xs"
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '14px',
          top: '44px',
          opacity: 0.24,
          pointerEvents: 'none'
        }}
      >
        <RewardTowerIllustration size={84} />
      </div>
      {/* Clean Header Row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '14px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', minWidth: 0 }}>
          <span
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: '1.02rem',
              fontWeight: 900,
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {tierName}
          </span>

          <button
            onClick={onOpenLevelInfo}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: 'none',
              borderRadius: '50%',
              color: '#94A3B8',
              cursor: 'pointer',
              width: '22px',
              height: '22px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
            title="Level Progression Info"
            aria-label="Level Info"
          >
            <Info size={13} />
          </button>
        </div>

        <button
          onClick={onTriggerLevelUp}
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
            gap: '2px',
            whiteSpace: 'nowrap',
            flexShrink: 0
          }}
          title="Preview Level-Up Celebration"
        >
          <span>{isMaxTier ? 'Max Rank' : `Level ${String(currentLevel).padStart(2, '0')} → ${String(nextLevel).padStart(2, '0')}`}</span>
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Center Stage: 3D Emblem + Bold XP Readout */}
      <div className="hero-center-row">
        <div
          onClick={onTriggerLevelUp}
          title="Preview Level-Up Celebration"
          style={{ cursor: 'pointer', flexShrink: 0, position: 'relative' }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '-6px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(245, 158, 11, 0.24) 0%, rgba(168, 85, 247, 0.14) 55%, transparent 72%)',
              filter: 'blur(8px)',
              animation: 'pulseHalo 3.6s ease-in-out infinite',
              pointerEvents: 'none'
            }}
          />
          <LevelBadge level={currentLevel} size="default" state="current" animated={true} className="responsive-hero-badge" />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', flexWrap: 'wrap' }}>
            <span
              className="tabular-nums"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 'clamp(1.75rem, 5vw, 2.35rem)',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1,
                letterSpacing: '-0.5px'
              }}
            >
              {currentXP.toLocaleString()}
            </span>
            <span className="tabular-nums" style={{ fontSize: '0.88rem', color: '#94A3B8', fontWeight: 700, whiteSpace: 'nowrap' }}>
              XP
            </span>
          </div>

          <div className="tabular-nums" style={{ fontSize: '0.82rem', color: '#CBD5E1', fontWeight: 600, marginTop: '6px' }}>
            {isMaxTier ? 'Pinnacle Rank Reached' : `${xpNeeded.toLocaleString()} XP to Level ${String(nextLevel).padStart(2, '0')}`}
          </div>

          {activeBooster && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontSize: '0.72rem', fontWeight: 800, color: '#C084FC' }}>
              <Zap size={12} /> {activeBooster.multiplier}x Booster Active ({activeBooster.remainingUses})
            </div>
          )}
        </div>
      </div>

      {/* Clean Progress Bar */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px', fontSize: '0.75rem' }}>
          <span className="tabular-nums" style={{ color: '#94A3B8', fontWeight: 700 }}>
            {currentXP.toLocaleString()} / {requiredXP.toLocaleString()} XP
          </span>
          <span className="tabular-nums" style={{ color: '#FBBF24', fontWeight: 900 }}>
            {progressPercent}%
          </span>
        </div>

        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '10px',
            backgroundColor: 'rgba(12, 14, 24, 0.85)',
            borderRadius: '9999px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}
        >
          <div
            style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #D97706 0%, #F59E0B 55%, #FEF08A 100%)',
              borderRadius: '9999px',
              boxShadow: '0 0 14px rgba(245, 158, 11, 0.65)',
              transition: 'width 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
              animation: 'progressFill 0.9s ease-out',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div className="xp-bar-gleam" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LevelHero;
