import React from 'react';
import { LevelBadge } from '../Badges/LevelBadge';
import { Info, Sparkles, TrendingUp, CheckCircle2 } from 'lucide-react';

export const LevelHero = ({ 
  userData, 
  onOpenLevelInfo, 
  onTriggerLevelUp 
}) => {
  const currentXP = userData?.currentXP || 6420;
  const requiredXP = userData?.requiredXP || 8000;
  const currentLevel = userData?.currentLevel || 5;
  const nextLevel = userData?.nextLevel || 6;
  const xpNeeded = Math.max(0, requiredXP - currentXP);
  const progressPercent = Math.min(100, Math.round((currentXP / requiredXP) * 100));

  return (
    <div 
      className="responsive-card"
      style={{
        position: 'relative',
        background: 'linear-gradient(145deg, rgba(26, 32, 60, 0.8) 0%, rgba(16, 20, 38, 0.95) 100%)',
        border: '1px solid rgba(245, 158, 11, 0.28)',
        borderRadius: '22px',
        boxShadow: '0 12px 35px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        minHeight: '225px',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* Top Header Row: Status Tag + Next Goal */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '14px',
          flexWrap: 'wrap',
          gap: '6px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span 
            style={{
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2) 0%, rgba(217, 119, 6, 0.2) 100%)',
              border: '1px solid rgba(245, 158, 11, 0.45)',
              color: '#FBBF24',
              fontSize: '0.66rem',
              fontWeight: 800,
              padding: '2px 7px',
              borderRadius: '6px',
              letterSpacing: '0.4px',
              textTransform: 'uppercase'
            }}
          >
            ACTIVE
          </span>
          <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#FFFFFF' }}>
            Platinum Champion
          </span>
          <button 
            onClick={onOpenLevelInfo}
            style={{ background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', padding: '2px', display: 'flex' }}
            title="View Tier Rules"
            aria-label="Level Info"
          >
            <Info size={13} />
          </button>
        </div>

        <div 
          style={{ 
            fontSize: '0.72rem', 
            color: '#38BDF8', 
            fontWeight: 800,
            background: 'rgba(56, 189, 248, 0.1)',
            padding: '2px 7px',
            borderRadius: '6px',
            border: '1px solid rgba(56, 189, 248, 0.25)'
          }}
        >
          Target: Level {String(nextLevel).padStart(2, '0')}
        </div>
      </div>

      {/* Middle Content Row: Distinct 3D Badge + Large XP Metric */}
      <div 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '14px', 
          margin: '4px 0 16px' 
        }}
      >
        <div 
          onClick={onTriggerLevelUp} 
          title="Click to preview celebration fanfare"
          style={{ cursor: 'pointer', flexShrink: 0, transform: 'scale(1)', transition: 'transform 0.2s ease' }}
        >
          <LevelBadge level={currentLevel} size="small" animated={true} />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', flexWrap: 'wrap' }}>
            <span 
              style={{ 
                fontFamily: "'Outfit', sans-serif", 
                fontSize: 'clamp(1.75rem, 5vw, 2.25rem)', 
                fontWeight: 900, 
                color: '#FFFFFF',
                lineHeight: 1,
                letterSpacing: '-0.5px'
              }}
            >
              {currentXP.toLocaleString()}
            </span>
            <span style={{ fontSize: '0.88rem', color: '#94A3B8', fontWeight: 700 }}>
              / {requiredXP.toLocaleString()} XP
            </span>
          </div>

          <div 
            style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              alignItems: 'center', 
              gap: '6px', 
              marginTop: '5px',
              fontSize: '0.78rem'
            }}
          >
            <span style={{ color: '#FBBF24', fontWeight: 800 }}>
              {xpNeeded.toLocaleString()} XP needed
            </span>
            <span style={{ color: '#475569' }} className="hide-on-compact">•</span>
            <span style={{ color: '#94A3B8' }} className="hide-on-compact">
              to unlock Level 06
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Progress Bar & Tier Progression */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px', fontSize: '0.76rem' }}>
          <span style={{ color: '#94A3B8', fontWeight: 600 }}>Tier Progression</span>
          <span style={{ color: '#FDE68A', fontWeight: 900 }}>{progressPercent}% Complete</span>
        </div>

        <div 
          style={{
            position: 'relative',
            width: '100%',
            height: '7px',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            borderRadius: '9999px',
            overflow: 'hidden'
          }}
        >
          <div 
            style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #F59E0B 0%, #FBBF24 70%, #FEF08A 100%)',
              borderRadius: '9999px',
              boxShadow: '0 0 12px rgba(245, 158, 11, 0.65)'
            }}
          />
        </div>
      </div>
    </div>
  );
};
export default LevelHero;
