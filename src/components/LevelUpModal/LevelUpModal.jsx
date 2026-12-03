import React, { useEffect } from 'react';
import { LevelBadge } from '../Badges/LevelBadge';
import { StagePedestal } from '../Badges/StagePedestal';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { soundEffects } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { TrendingUp, Target, Gift, X } from 'lucide-react';

export const LevelUpModal = ({ isOpen, level = 6, tierName, reward, onClose, onClaim }) => {
  useEffect(() => {
    if (isOpen) {
      soundEffects.playLevelUpFanfare();
      try {
        // Subtle, refined achievement confetti (not overwhelming)
        confetti({
          particleCount: 48,
          spread: 62,
          origin: { y: 0.55 },
          colors: ['#F59E0B', '#FBBF24', '#C084FC', '#38BDF8']
        });
      } catch {
        // Ignore
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const perksList =
    Array.isArray(reward?.perks) && reward.perks.length > 0
      ? reward.perks.slice(0, 3)
      : [
          'Higher daily XP earning limit',
          'Access to exclusive tier challenges',
          'Better reward redemption multipliers'
        ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(9, 11, 20, 0.92)',
        backdropFilter: 'blur(16px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'fadeIn 0.25s ease-out'
      }}
      onClick={onClose}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '430px',
          maxHeight: '92vh',
          overflowY: 'auto',
          backgroundColor: '#161827',
          border: '1px solid rgba(245, 158, 11, 0.45)',
          borderRadius: '28px',
          padding: '24px 20px 22px',
          boxShadow: '0 30px 70px rgba(0, 0, 0, 0.85), 0 0 42px rgba(245, 158, 11, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '50%',
            width: '34px',
            height: '34px',
            color: '#94A3B8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10
          }}
          aria-label="Close"
        >
          <X size={17} />
        </button>

        <div
          style={{
            position: 'absolute',
            top: '-60px',
            width: '260px',
            height: '150px',
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.4) 0%, transparent 70%)',
            filter: 'blur(35px)',
            pointerEvents: 'none'
          }}
        />

        <h2
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: '2rem',
            fontWeight: 900,
            letterSpacing: '2px',
            color: '#FBBF24',
            margin: '0 0 2px',
            textTransform: 'uppercase',
            textShadow: '0 0 20px rgba(245, 158, 11, 0.55)'
          }}
        >
          LEVEL UP!
        </h2>
        <p style={{ color: '#E2E8F0', fontSize: '0.92rem', margin: '0 0 12px', fontWeight: 600 }}>
          Achievement Unlocked • {tierName || `Level ${String(level).padStart(2, '0')}`}
        </p>

        <div style={{ margin: '4px 0 14px' }}>
          <StagePedestal>
            <LevelBadge level={level} size="hero" showGlow={true} animated={true} />
          </StagePedestal>
        </div>

        {/* Reward Summary Cards */}
        <div style={{ display: 'flex', gap: '12px', width: '100%', marginBottom: '18px' }}>
          <div
            style={{
              flex: 1,
              background: 'linear-gradient(180deg, rgba(32, 38, 64, 0.85) 0%, rgba(18, 21, 38, 0.95) 100%)',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              borderRadius: '18px',
              padding: '14px 10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.28rem', fontWeight: 900, color: '#FDE68A', marginBottom: '8px' }}>
              +{(reward?.veAmount || 500).toLocaleString()} VEs
            </span>
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <VECoin size={28} />
              <VECoin size={22} />
            </div>
          </div>

          <div
            style={{
              flex: 1,
              background: 'linear-gradient(180deg, rgba(36, 28, 66, 0.85) 0%, rgba(18, 20, 38, 0.95) 100%)',
              border: '1px solid rgba(168, 85, 247, 0.35)',
              borderRadius: '18px',
              padding: '14px 10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.28rem', fontWeight: 900, color: '#E9D5FF', marginBottom: '8px' }}>
              +{reward?.gemsAmount || 25} Gems
            </span>
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <GemCrystal size={26} variant="amethyst" />
              <GemCrystal size={22} variant="diamond" />
            </div>
          </div>
        </div>

        {/* Perks Unlocked */}
        <div
          style={{
            width: '100%',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '16px',
            padding: '14px 16px',
            marginBottom: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '9px',
            textAlign: 'left'
          }}
        >
          {perksList.map((perk, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.84rem', color: '#E2E8F0' }}>
              {idx === 0 ? <TrendingUp size={15} color="#38BDF8" /> : idx === 1 ? <Target size={15} color="#F59E0B" /> : <Gift size={15} color="#A855F7" />}
              <span>{perk}</span>
            </div>
          ))}
        </div>

        <button
          onClick={onClaim}
          style={{
            background: 'var(--gold-sheen)',
            color: '#161827',
            fontFamily: "'Outfit', sans-serif",
            fontSize: '1.05rem',
            fontWeight: 900,
            border: 'none',
            borderRadius: '9999px',
            padding: '14px 32px',
            width: '100%',
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(245, 158, 11, 0.5)',
            transition: 'all 0.2s ease'
          }}
        >
          Claim Rewards & Continue
        </button>
      </div>
    </div>
  );
};

export default LevelUpModal;
