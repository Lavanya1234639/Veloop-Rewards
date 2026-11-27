import React from 'react';
import { Info, ShieldCheck, Award, Gift, Sparkles, X } from 'lucide-react';

export const LevelInfoModal = ({ isOpen, type = 'level', onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(9, 11, 20, 0.88)',
        backdropFilter: 'blur(10px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'fadeIn 0.2s ease-out'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          width: '100%',
          maxWidth: '430px',
          maxHeight: '90vh',
          overflowY: 'auto',
          backgroundColor: '#161827',
          border: '1px solid rgba(245, 158, 11, 0.35)',
          borderRadius: '26px',
          padding: '24px 20px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
          position: 'relative'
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div 
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '14px',
              background: 'rgba(245, 158, 11, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FBBF24'
            }}
          >
            {type === 'reward' ? <Gift size={22} /> : <Award size={22} />}
          </div>

          <div>
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.25rem', fontWeight: 900, color: '#FFFFFF', margin: 0 }}>
              {type === 'reward' ? 'Reward Transparency Policy' : 'About VELOOP Level Progression'}
            </h3>
            <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Official Platform Rules</span>
          </div>
        </div>

        {type === 'reward' ? (
          <div>
            <p style={{ color: '#E2E8F0', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '14px' }}>
              The displayed reward is associated with the next level according to the current reward configuration.
            </p>
            <div style={{ background: 'rgba(255, 255, 255, 0.04)', borderRadius: '16px', padding: '14px', marginBottom: '18px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem', color: '#94A3B8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={16} color="#10B981" />
                <span>Rewards unlock automatically upon reaching target XP threshold.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={16} color="#FBBF24" />
                <span>VEs and Gems are credited instantly to your linked wallet balance.</span>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <p style={{ color: '#E2E8F0', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '14px' }}>
              XP helps you progress through VELOOP Rewards levels. As you reach new levels, you may unlock additional rewards and experiences according to the platform's level system.
            </p>
            <div style={{ background: 'rgba(255, 255, 255, 0.04)', borderRadius: '16px', padding: '14px', marginBottom: '18px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem', color: '#94A3B8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Award size={16} color="#38BDF8" />
                <span>Earn XP via daily missions, arcade games, watching videos, and streaks.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={16} color="#10B981" />
                <span>Progression is permanent and transparent without hidden mechanics.</span>
              </div>
            </div>
          </div>
        )}

        <button 
          onClick={onClose}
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
            cursor: 'pointer'
          }}
        >
          Understood
        </button>
      </div>
    </div>
  );
};
export default LevelInfoModal;
