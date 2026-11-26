import React, { useState } from 'react';
import { RewardChest } from '../Badges/RewardChest';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { Lock, Info, ChevronRight, Gift, Sparkles, ShieldCheck, X } from 'lucide-react';

export const NextLevelRewardCard = ({ 
  rewardData, 
  currentLevel = 5, 
  nextLevel = 6, 
  progressPercent = 80, 
  onOpenRewardInfo 
}) => {
  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <>
      <div 
        style={{
          position: 'relative',
          background: 'linear-gradient(145deg, rgba(34, 30, 68, 0.85) 0%, rgba(18, 20, 42, 0.95) 100%)',
          border: '1px solid rgba(168, 85, 247, 0.35)',
          borderRadius: '26px',
          padding: '22px 20px',
          overflow: 'hidden',
          marginBottom: '22px',
          boxShadow: '0 16px 45px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(216, 180, 254, 0.15)'
        }}
      >
        {/* Ambient Purple Bloom */}
        <div 
          style={{
            position: 'absolute',
            right: '-20px',
            top: '-20px',
            width: '200px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.35) 0%, transparent 70%)',
            filter: 'blur(35px)',
            pointerEvents: 'none'
          }} 
        />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 240px' }}>
            {/* Status Pill */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span 
                style={{
                  background: 'rgba(168, 85, 247, 0.2)',
                  border: '1px solid rgba(168, 85, 247, 0.45)',
                  color: '#C084FC',
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  letterSpacing: '1px',
                  padding: '3px 10px',
                  borderRadius: '12px',
                  textTransform: 'uppercase',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Lock size={11} /> NEXT LEVEL REWARD
              </span>

              <button 
                onClick={onOpenRewardInfo}
                style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 2 }}
                title="Reward Transparency Rules"
              >
                <Info size={14} />
              </button>
            </div>

            <h3 
              style={{ 
                fontFamily: "'Outfit', sans-serif", 
                fontSize: '1.4rem', 
                fontWeight: 900, 
                color: '#FFFFFF',
                margin: '0 0 4px',
                letterSpacing: '-0.3px'
              }}
            >
              Level {String(nextLevel).padStart(2, '0')} Diamond Vault
            </h3>
            
            <p style={{ color: '#94A3B8', fontSize: '0.85rem', margin: '0 0 16px', lineHeight: 1.4 }}>
              Unlock the highest yield vault upon reaching Level {String(nextLevel).padStart(2, '0')}.
            </p>

            {/* Reward Chips */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
              <div 
                style={{
                  background: 'rgba(245, 158, 11, 0.15)',
                  border: '1px solid rgba(245, 158, 11, 0.35)',
                  borderRadius: '16px',
                  padding: '4px 12px',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  color: '#FDE68A',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <VECoin size={16} glow={false} />
                <span>+500 VEs</span>
              </div>

              <div 
                style={{
                  background: 'rgba(168, 85, 247, 0.15)',
                  border: '1px solid rgba(168, 85, 247, 0.35)',
                  borderRadius: '16px',
                  padding: '4px 12px',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  color: '#E9D5FF',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <GemCrystal size={16} variant="amethyst" glow={false} />
                <span>+25 Gems</span>
              </div>

              <div 
                style={{
                  background: 'rgba(56, 189, 248, 0.15)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  borderRadius: '16px',
                  padding: '4px 12px',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  color: '#BAE6FD',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Sparkles size={14} color="#38BDF8" />
                <span>2 Spins</span>
              </div>
            </div>

            {/* View Rewards CTA Button */}
            <button 
              onClick={() => setShowDrawer(true)}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '9999px',
                color: '#FFFFFF',
                fontFamily: "'Outfit', sans-serif",
                fontSize: '0.88rem',
                fontWeight: 800,
                padding: '10px 22px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
              }}
            >
              <span>Inspect Vault Rewards</span>
              <ChevronRight size={15} />
            </button>
          </div>

          {/* 3D Treasure Chest Asset */}
          <div 
            style={{ flexShrink: 0, cursor: 'pointer', margin: '0 auto' }} 
            onClick={() => setShowDrawer(true)}
          >
            <RewardChest size={105} />
          </div>
        </div>
      </div>

      {/* Rewards Vault Preview Modal */}
      {showDrawer && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(9, 11, 20, 0.88)',
            backdropFilter: 'blur(12px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
          onClick={() => setShowDrawer(false)}
        >
          <div 
            style={{
              width: '100%',
              maxWidth: '430px',
              backgroundColor: '#161827',
              border: '1px solid rgba(168, 85, 247, 0.4)',
              borderRadius: '28px',
              padding: '28px 24px',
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
                top: '16px',
                right: '16px',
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
            >
              <X size={16} />
            </button>

            <div style={{ margin: '8px 0 16px' }}>
              <RewardChest size={115} />
            </div>

            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.5rem', fontWeight: 900, color: '#FFFFFF', margin: '0 0 6px' }}>
              Level 06 Vault Breakdown
            </h3>
            <p style={{ color: '#94A3B8', fontSize: '0.88rem', margin: '0 0 20px', lineHeight: 1.4 }}>
              Reaching 8,000 XP will immediately credit the entire vault bundle to your VELOOP balance.
            </p>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '22px', textAlign: 'left' }}>
              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', padding: '12px 14px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <VECoin size={26} />
                <div>
                  <div style={{ fontWeight: 800, color: '#FDE68A', fontSize: '1rem' }}>+500 VEs</div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Redeemable for gift vouchers, merchandise, or crypto tokens</div>
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', padding: '12px 14px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <GemCrystal size={24} variant="amethyst" />
                <div>
                  <div style={{ fontWeight: 800, color: '#E9D5FF', fontSize: '1rem' }}>+25 Premium Gems</div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Use to participate in high-stakes Diamond weekly cups</div>
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', padding: '12px 14px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Sparkles size={22} color="#38BDF8" />
                <div>
                  <div style={{ fontWeight: 800, color: '#38BDF8', fontSize: '1rem' }}>2 Diamond Wheel Spins</div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Guaranteed high-tier multiplier or cash prize drops</div>
                </div>
              </div>
            </div>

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
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(245, 158, 11, 0.4)'
              }}
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </>
  );
};
export default NextLevelRewardCard;
