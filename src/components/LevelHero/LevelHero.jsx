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
      style={{
        position: 'relative',
        background: 'linear-gradient(145deg, rgba(24, 30, 54, 0.75) 0%, rgba(16, 20, 36, 0.9) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '20px',
        padding: '20px 22px',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.35)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        minHeight: '210px'
      }}
    >
      {/* Top Row: Rank Tag + Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span 
            style={{
              background: 'rgba(245, 158, 11, 0.12)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              color: '#FBBF24',
              fontSize: '0.7rem',
              fontWeight: 800,
              padding: '2px 8px',
              borderRadius: '6px',
              letterSpacing: '0.6px',
              textTransform: 'uppercase'
            }}
          >
            ACTIVE RANK
          </span>
          <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#E2E8F0' }}>
            Platinum Champion
          </span>
          <button 
            onClick={onOpenLevelInfo}
            style={{ background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', padding: 0 }}
            title="Level System Rules"
          >
            <Info size={13} />
          </button>
        </div>

        <div style={{ fontSize: '0.75rem', color: '#38BDF8', fontWeight: 700 }}>
          Next: Level {String(nextLevel).padStart(2, '0')}
        </div>
      </div>

      {/* Middle Content: Badge + Large XP Stat */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '4px 0 14px' }}>
        <div 
          onClick={onTriggerLevelUp} 
          title="Click to preview celebration"
          style={{ cursor: 'pointer', flexShrink: 0 }}
        >
          <LevelBadge level={currentLevel} size="small" animated={true} />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <span 
              style={{ 
                fontFamily: "'Outfit', sans-serif", 
                fontSize: '2rem', 
                fontWeight: 900, 
                color: '#FFFFFF',
                lineHeight: 1
              }}
            >
              {currentXP.toLocaleString()}
            </span>
            <span style={{ fontSize: '0.9rem', color: '#94A3B8', fontWeight: 600 }}>
              / {requiredXP.toLocaleString()} XP
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <span style={{ fontSize: '0.8rem', color: '#FBBF24', fontWeight: 700 }}>
              {xpNeeded.toLocaleString()} XP needed
            </span>
            <span style={{ color: '#475569' }}>•</span>
            <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>
              to reach Level {String(nextLevel).padStart(2, '0')} (Diamond)
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Progress Bar & Percentage */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', fontSize: '0.76rem' }}>
          <span style={{ color: '#94A3B8' }}>Tier Progress</span>
          <span style={{ color: '#FDE68A', fontWeight: 800 }}>{progressPercent}%</span>
        </div>

        <div 
          style={{
            position: 'relative',
            width: '100%',
            height: '6px',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            borderRadius: '6px',
            overflow: 'hidden'
          }}
        >
          <div 
            style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #F59E0B 0%, #FBBF24 70%, #FEF08A 100%)',
              borderRadius: '6px',
              boxShadow: '0 0 10px rgba(245, 158, 11, 0.6)'
            }}
          />
        </div>
      </div>
    </div>
  );
};
export default LevelHero;
