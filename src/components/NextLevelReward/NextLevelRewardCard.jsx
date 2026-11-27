import React, { useState } from 'react';
import { RewardChest } from '../Badges/RewardChest';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { Lock, Info, ChevronRight, Sparkles, X } from 'lucide-react';

export const NextLevelRewardCard = ({ 
  rewardData, 
  nextLevel = 6, 
  onOpenRewardInfo 
}) => {
  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <>
      <div 
        className="responsive-card"
        style={{
          position: 'relative',
          background: 'linear-gradient(145deg, rgba(28, 24, 52, 0.75) 0%, rgba(16, 18, 36, 0.9) 100%)',
          border: '1px solid rgba(168, 85, 247, 0.25)',
          borderRadius: '20px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.35)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          minHeight: '200px',
          boxSizing: 'border-box',
          overflow: 'hidden'
        }}
      >
        {/* Top Row: Tag + Info */}
        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '8px',
            flexWrap: 'wrap',
            gap: '6px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span 
              style={{
                background: 'rgba(168, 85, 247, 0.15)',
                border: '1px solid rgba(168, 85, 247, 0.35)',
                color: '#C084FC',
                fontSize: '0.68rem',
                fontWeight: 800,
                letterSpacing: '0.5px',
                padding: '2px 7px',
                borderRadius: '6px',
                textTransform: 'uppercase',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px'
              }}
            >
              <Lock size={10} /> UPCOMING VAULT
            </span>
            <button 
              onClick={onOpenRewardInfo}
              style={{ background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', padding: '2px' }}
              title="Reward Rules"
              aria-label="Reward Info"
            >
              <Info size={13} />
            </button>
          </div>

          <span style={{ fontSize: '0.74rem', color: '#94A3B8' }}>
            Unlocks at 8,000 XP
          </span>
        </div>

        {/* Center Row: Details on Left, Chest on Right */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3 
              style={{ 
                fontFamily: "'Outfit', sans-serif", 
                fontSize: 'clamp(1.1rem, 3.8vw, 1.25rem)', 
                fontWeight: 800, 
                color: '#FFFFFF',
                margin: '0 0 3px',
                letterSpacing: '-0.2px'
              }}
            >
              Level 06 Diamond Vault
            </h3>
            
            <p style={{ color: '#94A3B8', fontSize: '0.78rem', margin: '0 0 10px', lineHeight: 1.3 }}>
              Unlock high-yield VEs, Gems & Spins at Level 06.
            </p>

            {/* Reward Chips */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap' }}>
              <div 
                style={{
                  background: 'rgba(245, 158, 11, 0.1)',
                  border: '1px solid rgba(245, 158, 11, 0.25)',
                  borderRadius: '10px',
                  padding: '2.5px 7px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: '#FDE68A',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <VECoin size={13} glow={false} />
                <span>+500 VEs</span>
              </div>

              <div 
                style={{
                  background: 'rgba(168, 85, 247, 0.1)',
                  border: '1px solid rgba(168, 85, 247, 0.25)',
                  borderRadius: '10px',
                  padding: '2.5px 7px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: '#E9D5FF',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <GemCrystal size={12} variant="amethyst" glow={false} />
                <span>+25 Gems</span>
              </div>

              <div 
                style={{
                  background: 'rgba(56, 189, 248, 0.1)',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                  borderRadius: '10px',
                  padding: '2.5px 7px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: '#BAE6FD',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Sparkles size={11} />
                <span>2 Spins</span>
              </div>
            </div>
          </div>

          {/* Chest Graphic */}
          <div 
            style={{ 
              flexShrink: 0,
              filter: 'drop-shadow(0 0 12px rgba(245, 158, 11, 0.45))',
              transform: 'scale(0.85)',
              transformOrigin: 'right center'
            }}
          >
            <RewardChest size={76} />
          </div>
        </div>

        {/* Action Link Footer */}
        <div style={{ marginTop: '10px', paddingTop: '8px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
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
              gap: '4px'
            }}
          >
            <span>Inspect Vault Breakdown</span>
            <ChevronRight size={13} />
          </button>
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
            backgroundColor: 'rgba(9, 11, 20, 0.9)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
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
              maxWidth: '400px',
              maxHeight: '90vh',
              overflowY: 'auto',
              backgroundColor: '#161827',
              border: '1px solid rgba(168, 85, 247, 0.35)',
              borderRadius: '24px',
              padding: '22px 20px',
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
                width: '30px',
                height: '30px',
                color: '#94A3B8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              aria-label="Close"
            >
              <X size={15} />
            </button>

            <div style={{ margin: '4px 0 10px' }}>
              <RewardChest size={88} />
            </div>

            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.3rem', fontWeight: 900, color: '#FFFFFF', margin: '0 0 6px' }}>
              Level 06 Vault Preview
            </h3>
            <p style={{ color: '#94A3B8', fontSize: '0.82rem', margin: '0 0 16px', lineHeight: 1.4 }}>
              Reaching 8,000 XP will immediately unlock and credit the entire bundle below.
            </p>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '18px', textAlign: 'left' }}>
              <div style={{ background: 'rgba(255,255,255,0.04)', padding: '10px 12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <VECoin size={20} />
                <div>
                  <div style={{ fontWeight: 800, color: '#FDE68A', fontSize: '0.9rem' }}>+500 VEs</div>
                  <div style={{ fontSize: '0.7rem', color: '#94A3B8' }}>Redeemable for platform vouchers or gift cards</div>
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.04)', padding: '10px 12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <GemCrystal size={18} variant="amethyst" />
                <div>
                  <div style={{ fontWeight: 800, color: '#E9D5FF', fontSize: '0.9rem' }}>+25 Premium Gems</div>
                  <div style={{ fontSize: '0.7rem', color: '#94A3B8' }}>Enter exclusive Diamond weekly cups</div>
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.04)', padding: '10px 12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Sparkles size={17} color="#38BDF8" />
                <div>
                  <div style={{ fontWeight: 800, color: '#38BDF8', fontSize: '0.9rem' }}>2 Wheel Spins</div>
                  <div style={{ fontSize: '0.7rem', color: '#94A3B8' }}>Guaranteed cash or multiplier prize drops</div>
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
                fontSize: '0.9rem',
                fontWeight: 900,
                border: 'none',
                borderRadius: '9999px',
                padding: '10px',
                cursor: 'pointer'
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
