import React from 'react';
import { LevelBadge } from '../Badges/LevelBadge';
import { Info, ShieldCheck, ArrowUpRight } from 'lucide-react';

export const LevelHero = ({
  userData,
  currentTierInfo,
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
        background: 'linear-gradient(145deg, rgba(32, 37, 68, 0.88) 0%, rgba(19, 22, 41, 0.96) 100%)',
        border: '1px solid rgba(245, 158, 11, 0.34)',
        borderRadius: '22px',
        boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* Top Header Row: Status Tag + Target Pill */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '16px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
          <span
            style={{
              background: 'rgba(245, 158, 11, 0.16)',
              border: '1px solid rgba(245, 158, 11, 0.42)',
              color: '#FBBF24',
              fontSize: '0.66rem',
              fontWeight: 800,
              padding: '3px 8px',
              borderRadius: '7px',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              flexShrink: 0
            }}
          >
            ACTIVE RANK
          </span>
          <span
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: '0.94rem',
              fontWeight: 800,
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
              border: '1px solid rgba(255, 255, 255, 0.1)',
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
            title="About VELOOP Level Progression"
            aria-label="Level Info"
          >
            <Info size={12} />
          </button>
        </div>

        <button
          onClick={onTriggerLevelUp}
          style={{
            fontSize: '0.72rem',
            color: '#7DD3FC',
            fontWeight: 800,
            background: 'rgba(56, 189, 248, 0.12)',
            padding: '4px 9px',
            borderRadius: '8px',
            border: '1px solid rgba(56, 189, 248, 0.28)',
            whiteSpace: 'nowrap',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer'
          }}
          title="Preview Level-Up Celebration"
        >
          <span>{isMaxTier ? 'Max Tier Reached' : `Next: Level ${String(nextLevel).padStart(2, '0')}`}</span>
          <ArrowUpRight size={12} />
        </button>
      </div>

      {/* Center Display: Badge + Primary XP Stat */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '18px'
        }}
      >
        <div
          onClick={onTriggerLevelUp}
          title="Click badge to preview celebration"
          style={{ cursor: 'pointer', flexShrink: 0 }}
        >
          <LevelBadge level={currentLevel} size="default" animated={true} />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '2px' }}>
            Current Experience
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', flexWrap: 'wrap' }}>
            <span
              className="tabular-nums"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 'clamp(1.75rem, 4.8vw, 2.35rem)',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1,
                letterSpacing: '-0.5px'
              }}
            >
              {currentXP.toLocaleString()}
            </span>
            <span className="tabular-nums" style={{ fontSize: '0.88rem', color: '#94A3B8', fontWeight: 700, whiteSpace: 'nowrap' }}>
              / {requiredXP.toLocaleString()} XP
            </span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: '8px',
              padding: '4px 10px',
              borderRadius: '8px',
              background: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid rgba(245, 158, 11, 0.24)',
              fontSize: '0.76rem'
            }}
          >
            <ShieldCheck size={13} color="#FBBF24" />
            <span className="tabular-nums" style={{ color: '#FDE68A', fontWeight: 800, whiteSpace: 'nowrap' }}>
              {isMaxTier ? 'Apex Pinnacle Reached' : `${xpNeeded.toLocaleString()} XP needed`}
            </span>
            {!isMaxTier && (
              <span className="hide-on-xs" style={{ color: '#94A3B8', whiteSpace: 'nowrap' }}>
                to Level {String(nextLevel).padStart(2, '0')}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Visual XP Bar with Milestone Ticks */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px', fontSize: '0.76rem' }}>
          <span style={{ color: '#CBD5E1', fontWeight: 700 }}>
            Level {String(currentLevel).padStart(2, '0')} Progress
          </span>
          <span className="tabular-nums" style={{ color: '#FBBF24', fontWeight: 900 }}>
            {progressPercent}% Complete
          </span>
        </div>

        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '10px',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            borderRadius: '9999px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.06)'
          }}
        >
          {/* Milestone Guides */}
          {[25, 50, 75].map((mark) => (
            <div
              key={mark}
              style={{
                position: 'absolute',
                left: `${mark}%`,
                top: 0,
                bottom: 0,
                width: '1px',
                backgroundColor: 'rgba(255, 255, 255, 0.14)',
                zIndex: 2
              }}
            />
          ))}

          {/* Animated Fill */}
          <div
            style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #D97706 0%, #F59E0B 55%, #FEF08A 100%)',
              borderRadius: '9999px',
              boxShadow: '0 0 14px rgba(245, 158, 11, 0.7)',
              transition: 'width 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
              animation: 'progressFill 0.9s ease-out',
              position: 'relative',
              zIndex: 1
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default LevelHero;
