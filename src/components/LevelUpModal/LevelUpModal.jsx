import React, { useEffect } from 'react';
import { LevelBadge } from '../Badges/LevelBadge';
import { StagePedestal } from '../Badges/StagePedestal';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { soundEffects } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { TrendingUp, Target, Gift, X, Sparkles, CheckCircle2 } from 'lucide-react';

export const LevelUpModal = ({ isOpen, level = 5, reward, onClose, onClaim }) => {
  useEffect(() => {
    if (isOpen) {
      soundEffects.playLevelUpFanfare();
      try {
        confetti({
          particleCount: 100,
          spread: 85,
          origin: { y: 0.5 },
          colors: ['#F59E0B', '#FBBF24', '#C084FC', '#38BDF8', '#FFFFFF']
        });
      } catch {
        // Ignore
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(9, 11, 20, 0.94)',
        backdropFilter: 'blur(16px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'fadeIn 0.3s ease-out'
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
          borderRadius: '30px',
          padding: '24px 20px 22px',
          boxShadow: '0 30px 70px rgba(0, 0, 0, 0.85), 0 0 45px rgba(245, 158, 11, 0.3)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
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
        >
          <X size={17} />
        </button>

        {/* Ambient Top Glow */}
        <div 
          style={{
            position: 'absolute',
            top: '-70px',
            width: '260px',
            height: '160px',
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.45) 0%, transparent 70%)',
            filter: 'blur(35px)',
            pointerEvents: 'none'
          }} 
        />

        {/* Header */}
        <h2 
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: '2.1rem',
            fontWeight: 900,
            letterSpacing: '2.5px',
            color: '#FBBF24',
            margin: '0 0 2px',
            textTransform: 'uppercase',
            textShadow: '0 0 24px rgba(245, 158, 11, 0.7)'
          }}
        >
          LEVEL UP!
        </h2>
        <p style={{ color: '#E2E8F0', fontSize: '0.95rem', margin: '0 0 16px', fontWeight: 600 }}>
          You've reached
        </p>

        {/* 3D Golden Stage Pedestal with the unique Level Badge */}
        <div style={{ margin: '6px 0 16px' }}>
          <StagePedestal>
            <LevelBadge level={level} size="hero" showGlow={true} animated={true} />
          </StagePedestal>
        </div>

        {/* Floating Reward Cards Row */}
        <div style={{ display: 'flex', gap: '12px', width: '100%', marginBottom: '22px' }}>
          {/* VEs Card */}
          <div 
            style={{
              flex: 1,
              background: 'linear-gradient(180deg, rgba(32, 38, 64, 0.8) 0%, rgba(18, 21, 38, 0.95) 100%)',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              borderRadius: '18px',
              padding: '14px 10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow: '0 8px 24px rgba(0,0,0,0.45)'
            }}
          >
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.3rem', fontWeight: 900, color: '#FDE68A', marginBottom: '8px' }}>
              +{reward?.veAmount || 500} VEs
            </span>
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <VECoin size={30} />
              <VECoin size={24} />
            </div>
          </div>

          {/* Gems Card */}
          <div 
            style={{
              flex: 1,
              background: 'linear-gradient(180deg, rgba(36, 28, 66, 0.8) 0%, rgba(18, 20, 38, 0.95) 100%)',
              border: '1px solid rgba(168, 85, 247, 0.35)',
              borderRadius: '18px',
              padding: '14px 10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow: '0 8px 24px rgba(0,0,0,0.45)'
            }}
          >
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.3rem', fontWeight: 900, color: '#E9D5FF', marginBottom: '8px' }}>
              +{reward?.gemsAmount || 25} Gems
            </span>
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <GemCrystal size={28} variant="amethyst" />
              <GemCrystal size={22} variant="emerald" />
            </div>
          </div>
        </div>

        {/* Perks Unlocked List */}
        <div 
          style={{
            width: '100%',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '16px',
            padding: '14px 16px',
            marginBottom: '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            textAlign: 'left'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: '#E2E8F0' }}>
            <TrendingUp size={16} color="#38BDF8" />
            <span>Higher daily XP limit (up to 500 XP/day)</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: '#E2E8F0' }}>
            <Target size={16} color="#F59E0B" />
            <span>Access to Diamond weekly tournament series</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: '#E2E8F0' }}>
            <Gift size={16} color="#A855F7" />
            <span>Priority zero-fee reward voucher redemptions</span>
          </div>
        </div>

        {/* Claim Rewards Button */}
        <button 
          onClick={onClaim}
          style={{
            background: 'var(--gold-sheen)',
            color: '#161827',
            fontFamily: "'Outfit', sans-serif",
            fontSize: '1.1rem',
            fontWeight: 900,
            border: 'none',
            borderRadius: '9999px',
            padding: '14px 32px',
            width: '100%',
            cursor: 'pointer',
            boxShadow: '0 8px 25px rgba(245, 158, 11, 0.55)',
            transition: 'all 0.2s ease'
          }}
        >
          Claim All Rewards
        </button>
      </div>
    </div>
  );
};
export default LevelUpModal;
