import React from 'react';
import { LevelBadge } from '../Badges/LevelBadge';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { Info, Bell, Sparkles, TrendingUp, ShieldAlert, Award } from 'lucide-react';

export const LevelHero = ({ 
  userData, 
  onOpenLevelInfo, 
  onTriggerLevelUp,
  onOpenNotifications
}) => {
  const currentXP = userData?.currentXP || 6420;
  const requiredXP = userData?.requiredXP || 8000;
  const currentLevel = userData?.currentLevel || 5;
  const nextLevel = userData?.nextLevel || 6;
  const xpNeeded = Math.max(0, requiredXP - currentXP);
  const progressPercent = Math.min(100, Math.round((currentXP / requiredXP) * 100));

  return (
    <div style={{ width: '100%', marginBottom: '22px' }}>
      {/* Top Header Bar: Greetings & Wallet Dials */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '16px',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span 
              style={{
                background: 'rgba(245, 158, 11, 0.15)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                color: '#FBBF24',
                fontSize: '0.7rem',
                fontWeight: 900,
                padding: '2px 8px',
                borderRadius: '8px',
                letterSpacing: '0.8px',
                textTransform: 'uppercase'
              }}
            >
              PRO LEAGUE TIER
            </span>
          </div>

          <h1 
            style={{ 
              fontFamily: "'Outfit', sans-serif", 
              fontSize: '1.65rem', 
              fontWeight: 900, 
              color: '#FFFFFF',
              margin: '3px 0 0',
              letterSpacing: '-0.5px'
            }}
          >
            Good Morning, {userData?.name || 'VeLooper'}! 👋
          </h1>
        </div>

        {/* Top Wallet Balances & Notification Bell */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* VE Coin Balance */}
          <div 
            style={{
              background: 'linear-gradient(135deg, rgba(28, 34, 58, 0.8) 0%, rgba(18, 22, 38, 0.9) 100%)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              borderRadius: '20px',
              padding: '6px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 14px rgba(0,0,0,0.35)'
            }}
          >
            <VECoin size={20} />
            <div>
              <div style={{ fontSize: '0.62rem', color: '#94A3B8', textTransform: 'uppercase', lineHeight: 1 }}>VEs</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.92rem', fontWeight: 900, color: '#FDE68A', lineHeight: 1.1 }}>
                {userData?.veBalance?.toLocaleString() || '1,240'}
              </div>
            </div>
          </div>

          {/* Gems Balance */}
          <div 
            style={{
              background: 'linear-gradient(135deg, rgba(32, 28, 62, 0.8) 0%, rgba(18, 20, 38, 0.9) 100%)',
              border: '1px solid rgba(168, 85, 247, 0.3)',
              borderRadius: '20px',
              padding: '6px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 14px rgba(0,0,0,0.35)'
            }}
          >
            <GemCrystal size={19} variant="amethyst" />
            <div>
              <div style={{ fontSize: '0.62rem', color: '#94A3B8', textTransform: 'uppercase', lineHeight: 1 }}>Gems</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.92rem', fontWeight: 900, color: '#E9D5FF', lineHeight: 1.1 }}>
                {userData?.gemsBalance || 85}
              </div>
            </div>
          </div>

          {/* Notifications */}
          <button 
            onClick={onOpenNotifications}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '50%',
              width: '38px',
              height: '38px',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative',
              transition: 'all 0.2s ease'
            }}
            title="Notifications"
          >
            <Bell size={18} />
            <span 
              style={{
                position: 'absolute',
                top: '7px',
                right: '8px',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#F59E0B',
                boxShadow: '0 0 8px #F59E0B'
              }}
            />
          </button>
        </div>
      </div>

      {/* Main Progression Card with Ambient Backlight */}
      <div 
        style={{
          position: 'relative',
          background: 'linear-gradient(145deg, rgba(30, 37, 65, 0.9) 0%, rgba(18, 22, 40, 0.98) 100%)',
          border: '1px solid rgba(245, 158, 11, 0.35)',
          borderRadius: '26px',
          padding: '24px 22px',
          boxShadow: '0 16px 45px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(254, 240, 138, 0.2)',
          overflow: 'hidden'
        }}
      >
        {/* Ambient Volumetric Violet/Gold Glow */}
        <div 
          style={{
            position: 'absolute',
            top: '-40px',
            left: '-20px',
            width: '240px',
            height: '240px',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, rgba(245, 158, 11, 0.15) 50%, transparent 75%)',
            filter: 'blur(35px)',
            pointerEvents: 'none'
          }} 
        />

        <div 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            marginBottom: '20px',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          {/* Badge & Level Details */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <div 
              onClick={onTriggerLevelUp} 
              title="Click to inspect Level 05 Celebration"
              style={{ cursor: 'pointer', transition: 'transform 0.25s ease' }}
            >
              <LevelBadge level={currentLevel} size="default" animated={true} />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span 
                  style={{ 
                    fontFamily: "'Outfit', sans-serif", 
                    fontSize: '0.82rem', 
                    fontWeight: 900, 
                    color: '#FEF08A', 
                    letterSpacing: '1.2px',
                    textTransform: 'uppercase' 
                  }}
                >
                  Platinum Champion
                </span>
                <button 
                  onClick={onOpenLevelInfo}
                  style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 0 }}
                  title="Progression System Policy"
                >
                  <Info size={14} />
                </button>
              </div>

              {/* Huge Bold XP Display */}
              <div 
                style={{ 
                  fontFamily: "'Outfit', sans-serif", 
                  fontSize: '2.3rem', 
                  fontWeight: 900, 
                  color: '#FFFFFF',
                  lineHeight: 1,
                  margin: '4px 0'
                }}
              >
                {currentXP.toLocaleString()} <span style={{ fontSize: '1.1rem', color: '#FDE68A', fontWeight: 800 }}>XP</span>
              </div>

              <div style={{ color: '#94A3B8', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span>Targeting</span>
                <strong style={{ color: '#38BDF8', fontWeight: 800 }}>Level {String(nextLevel).padStart(2, '0')} (Diamond Master)</strong>
              </div>
            </div>
          </div>

          {/* XP Needed Indicator Box */}
          <div 
            style={{
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, rgba(217, 119, 6, 0.2) 100%)',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              borderRadius: '18px',
              padding: '12px 18px',
              textAlign: 'right',
              boxShadow: '0 4px 16px rgba(0,0,0,0.3)'
            }}
          >
            <div style={{ fontSize: '0.72rem', color: '#CBD5E1', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 700 }}>
              XP Needed Next
            </div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.4rem', fontWeight: 900, color: '#FBBF24', lineHeight: 1.1 }}>
              {xpNeeded.toLocaleString()} XP
            </div>
            <div style={{ fontSize: '0.72rem', color: '#94A3B8', marginTop: '2px' }}>
              to unlock Level {String(nextLevel).padStart(2, '0')}
            </div>
          </div>
        </div>

        {/* Dynamic Holographic Progress Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', marginBottom: '8px' }}>
            <span style={{ color: '#CBD5E1', fontWeight: 700 }}>
              Progress: <strong style={{ color: '#FFFFFF' }}>{currentXP.toLocaleString()}</strong> / {requiredXP.toLocaleString()} XP
            </span>
            <span 
              style={{ 
                fontFamily: "'Outfit', sans-serif",
                background: 'linear-gradient(90deg, #F59E0B, #FDE047)',
                color: '#161827',
                fontSize: '0.75rem',
                fontWeight: 900,
                padding: '2px 8px',
                borderRadius: '10px'
              }}
            >
              {progressPercent}% COMPLETE
            </span>
          </div>

          <div 
            style={{
              position: 'relative',
              width: '100%',
              height: '14px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)'
            }}
          >
            {/* Main Fill Bar */}
            <div 
              style={{
                width: `${progressPercent}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #D97706 0%, #F59E0B 40%, #FDE047 80%, #FFFFFF 100%)',
                borderRadius: '12px',
                boxShadow: '0 0 16px rgba(245, 158, 11, 0.8)',
                transition: 'width 1s cubic-bezier(0.34, 1.56, 0.64, 1)',
                position: 'relative'
              }}
            >
              {/* Laser Shimmer Beam */}
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  width: '40px',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)',
                  animation: 'progressGleam 2.8s infinite'
                }}
              />
            </div>
          </div>

          {/* Subtitle Action Link */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', fontSize: '0.78rem', color: '#94A3B8' }}>
            <span>{xpNeeded.toLocaleString()} XP remaining to unlock Diamond Master vault</span>
            <span 
              onClick={onTriggerLevelUp}
              style={{ color: '#38BDF8', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '3px' }}
            >
              <Sparkles size={12} /> Test Level-Up Celebration
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default LevelHero;
