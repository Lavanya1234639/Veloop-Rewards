import React from 'react';
import { LevelBadge } from '../Badges/LevelBadge';
import { Info, ShieldCheck, ArrowUpRight, Flame, Zap } from 'lucide-react';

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
      className="responsive-card hud-frame-card"
      style={{
        background: 'linear-gradient(150deg, rgba(31, 36, 68, 0.92) 0%, rgba(18, 21, 38, 0.98) 100%)',
        border: '1px solid rgba(245, 158, 11, 0.4)',
        borderRadius: '22px',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        boxSizing: 'border-box'
      }}
    >
      {/* Tactical HUD Corner Reticles */}
      <span className="hud-corner-tl" aria-hidden="true" />
      <span className="hud-corner-tr" aria-hidden="true" />
      <span className="hud-corner-bl" aria-hidden="true" />
      <span className="hud-corner-br" aria-hidden="true" />

      {/* Top HUD Header Row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '14px',
          position: 'relative',
          zIndex: 2
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
          <span
            style={{
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.22) 0%, rgba(217, 119, 6, 0.25) 100%)',
              border: '1px solid rgba(245, 158, 11, 0.5)',
              color: '#FDE68A',
              fontSize: '0.64rem',
              fontWeight: 900,
              padding: '3px 8px',
              borderRadius: '6px',
              letterSpacing: '0.6px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              flexShrink: 0
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981' }} />
            ACTIVE RANK
          </span>

          <span
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: '0.96rem',
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.2px',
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
              border: '1px solid rgba(255, 255, 255, 0.14)',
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
            fontSize: '0.7rem',
            color: '#7DD3FC',
            fontWeight: 800,
            background: 'rgba(56, 189, 248, 0.12)',
            padding: '4px 9px',
            borderRadius: '8px',
            border: '1px solid rgba(56, 189, 248, 0.34)',
            whiteSpace: 'nowrap',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer',
            letterSpacing: '0.3px'
          }}
          title="Preview Level-Up Celebration"
        >
          <span>{isMaxTier ? 'MAX TIER' : `TARGET: LVL ${String(nextLevel).padStart(2, '0')}`}</span>
          <ArrowUpRight size={12} />
        </button>
      </div>

      {/* Center Display: Orbital Stage Badge + Primary HUD XP Telemetry */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          marginBottom: '16px',
          position: 'relative',
          zIndex: 2
        }}
      >
        <div
          onClick={onTriggerLevelUp}
          title="Click badge to preview celebration"
          className="badge-orbital-stage"
          style={{ cursor: 'pointer', flexShrink: 0 }}
        >
          <div className="badge-orbital-ring" aria-hidden="true" />
          <div className="badge-orbital-ring-inner" aria-hidden="true" />
          <LevelBadge level={currentLevel} size="default" animated={true} />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: '0.68rem',
              color: '#94A3B8',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.8px',
              marginBottom: '2px'
            }}
          >
            Combat / Reward XP
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', flexWrap: 'wrap' }}>
            <span
              className="tabular-nums"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 'clamp(1.75rem, 4.8vw, 2.4rem)',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1,
                letterSpacing: '-0.5px',
                textShadow: '0 0 20px rgba(245, 158, 11, 0.25)'
              }}
            >
              {currentXP.toLocaleString()}
            </span>
            <span className="tabular-nums" style={{ fontSize: '0.86rem', color: '#94A3B8', fontWeight: 700, whiteSpace: 'nowrap' }}>
              / {requiredXP.toLocaleString()} XP
            </span>
          </div>

          {/* Mini Tactical Power Chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', marginTop: '9px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '4px 9px',
                borderRadius: '7px',
                background: 'rgba(245, 158, 11, 0.13)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                fontSize: '0.73rem'
              }}
            >
              <ShieldCheck size={13} color="#FBBF24" />
              <span className="tabular-nums" style={{ color: '#FDE68A', fontWeight: 800, whiteSpace: 'nowrap' }}>
                {isMaxTier ? 'Apex Pinnacle' : `${xpNeeded.toLocaleString()} XP needed`}
              </span>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 8px',
                borderRadius: '7px',
                background: 'rgba(168, 85, 247, 0.14)',
                border: '1px solid rgba(168, 85, 247, 0.32)',
                fontSize: '0.7rem',
                fontWeight: 800,
                color: '#E9D5FF',
                whiteSpace: 'nowrap'
              }}
            >
              <Zap size={11} color="#C084FC" />
              <span>{activeBooster ? `${activeBooster.multiplier}x Booster (${activeBooster.remainingUses})` : '1.25x Streak'}</span>
            </div>

            <div
              className="hide-on-xs"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 8px',
                borderRadius: '7px',
                background: 'rgba(249, 115, 22, 0.12)',
                border: '1px solid rgba(249, 115, 22, 0.3)',
                fontSize: '0.7rem',
                fontWeight: 800,
                color: '#FDBA74',
                whiteSpace: 'nowrap'
              }}
            >
              <Flame size={11} color="#F97316" />
              <span>{userData?.streakDays || 7}D Streak</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Segmented Tactical Energy Gauge */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px', fontSize: '0.74rem' }}>
          <span style={{ color: '#CBD5E1', fontWeight: 800, letterSpacing: '0.4px', textTransform: 'uppercase' }}>
            Tier Energy Gauge • Lvl {String(currentLevel).padStart(2, '0')}
          </span>
          <span className="tabular-nums" style={{ color: '#FBBF24', fontWeight: 900 }}>
            {progressPercent}% CHARGED
          </span>
        </div>

        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '12px',
            backgroundColor: 'rgba(12, 14, 24, 0.85)',
            borderRadius: '9999px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: 'inset 0 2px 6px rgba(0, 0, 0, 0.65)'
          }}
        >
          {/* 10-cell tactical gauge dividers */}
          <div className="energy-segment-mask" aria-hidden="true" />

          {/* Glowing Plasma Fill */}
          <div
            style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #D97706 0%, #F59E0B 45%, #FDE047 85%, #FFFFFF 100%)',
              borderRadius: '9999px',
              boxShadow: '0 0 16px rgba(245, 158, 11, 0.78)',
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
