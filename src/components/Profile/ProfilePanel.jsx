import React, { useState } from 'react';
import { avatarOptions, achievementBadges } from '../../data/levelData';
import { LevelBadge } from '../Badges/LevelBadge';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { User, Trophy, Flame, Gauge, Brain, RotateCcw, Check, Award } from 'lucide-react';

export const ProfilePanel = ({
  userData,
  unlockedBadgeIds = [],
  onUpdateProfile,
  onResetProgress
}) => {
  const [nameInput, setNameInput] = useState(userData.name || 'VeLooper');
  const [savedFlag, setSavedFlag] = useState(false);

  const selectedAvatar =
    avatarOptions.find((a) => a.id === userData.avatarId) || avatarOptions[0];

  const handleSaveName = (e) => {
    e.preventDefault();
    onUpdateProfile({ name: nameInput });
    setSavedFlag(true);
    setTimeout(() => setSavedFlag(false), 2000);
  };

  const unlockedBadges = achievementBadges.filter((b) => unlockedBadgeIds.includes(b.id));

  return (
    <section aria-label="Player Profile" className="section-spacer">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF'
            }}
          >
            <User size={18} />
          </div>
          <div>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.18rem, 3.6vw, 1.45rem)', fontWeight: 900, margin: 0 }}>
              Player Profile & Telemetry
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '0.78rem', margin: '2px 0 0' }}>
              Manage your VELOOP identity, lifetime stats, and unlocked prestige badges.
            </p>
          </div>
        </div>

        <button
          onClick={onResetProgress}
          style={{
            background: 'rgba(244, 63, 94, 0.12)',
            border: '1px solid rgba(244, 63, 94, 0.35)',
            color: '#FDA4AF',
            borderRadius: '10px',
            padding: '7px 12px',
            fontSize: '0.74rem',
            fontWeight: 800,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px'
          }}
        >
          <RotateCcw size={13} /> Reset Demo State
        </button>
      </div>

      {/* Top Identity Card */}
      <div
        className="hud-frame-card"
        style={{
          background: 'linear-gradient(150deg, rgba(31, 36, 68, 0.92) 0%, rgba(18, 21, 38, 0.98) 100%)',
          border: '1px solid rgba(245, 158, 11, 0.38)',
          borderRadius: '24px',
          padding: '22px',
          marginBottom: '18px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: '20px',
          alignItems: 'center'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '22px',
              background: selectedAvatar.gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
              flexShrink: 0
            }}
          >
            {selectedAvatar.glyph}
          </div>

          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: '0.68rem', color: '#FBBF24', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px' }}>
              Level {String(userData.currentLevel).padStart(2, '0')} • {userData.currentTierName}
            </div>
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.4rem', fontWeight: 900, margin: '2px 0 8px' }}>
              {userData.name}
            </h3>

            <form onSubmit={handleSaveName} style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                maxLength={18}
                aria-label="Username"
                style={{
                  background: 'rgba(12, 14, 24, 0.85)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  borderRadius: '10px',
                  padding: '6px 10px',
                  color: '#FFFFFF',
                  fontSize: '0.8rem',
                  width: '150px'
                }}
              />
              <button
                type="submit"
                style={{
                  background: 'var(--gold-sheen)',
                  color: '#161827',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '6px 12px',
                  fontSize: '0.74rem',
                  fontWeight: 900,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                {savedFlag ? <Check size={13} /> : null}
                <span>{savedFlag ? 'Saved' : 'Update Name'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Avatar Picker + Active Level Emblem */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 800, textTransform: 'uppercase', marginBottom: '7px' }}>
              Select Avatar Crest
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {avatarOptions.map((av) => {
                const active = av.id === userData.avatarId;
                return (
                  <button
                    key={av.id}
                    onClick={() => onUpdateProfile({ avatarId: av.id })}
                    title={av.label}
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '12px',
                      background: av.gradient,
                      border: active ? '2px solid #FBBF24' : '1px solid rgba(255,255,255,0.15)',
                      cursor: 'pointer',
                      fontSize: '1.1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transform: active ? 'scale(1.08)' : 'scale(1)'
                    }}
                  >
                    {av.glyph}
                  </button>
                );
              })}
            </div>
          </div>

          <LevelBadge level={userData.currentLevel} size="small" animated={true} />
        </div>
      </div>

      {/* Lifetime Gaming & Financial Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 155px), 1fr))', gap: '10px', marginBottom: '18px' }}>
        {[
          { label: 'Total Career XP', value: `${userData.currentXP.toLocaleString()} XP`, icon: <Trophy size={17} color="#FBBF24" /> },
          { label: 'VE Wallet Balance', value: `${userData.veBalance.toLocaleString()} VEs`, icon: <VECoin size={18} glow={false} /> },
          { label: 'Premium Gems', value: `${userData.gemsBalance} Gems`, icon: <GemCrystal size={17} variant="amethyst" glow={false} /> },
          { label: 'Active Streak', value: `${userData.streakDays} Days`, icon: <Flame size={17} color="#F97316" /> },
          { label: 'Best Arcade Score', value: `${userData.highScoreXPGame} pts`, icon: <Trophy size={17} color="#38BDF8" /> },
          { label: 'Best Reaction', value: `${userData.bestReactionMs || 242} ms`, icon: <Gauge size={17} color="#34D399" /> },
          { label: 'Best Memory Match', value: `${userData.bestMemoryMoves || 14} moves`, icon: <Brain size={17} color="#C084FC" /> },
          { label: 'Badges Collected', value: `${unlockedBadgeIds.length} / ${achievementBadges.length}`, icon: <Award size={17} color="#FDE68A" /> }
        ].map((stat, i) => (
          <div
            key={i}
            style={{
              background: 'rgba(20, 23, 41, 0.85)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px',
              padding: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {stat.icon}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.66rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>{stat.label}</div>
              <div className="tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.02rem', fontWeight: 900, color: '#FFFFFF' }}>
                {stat.value}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Unlocked Badge Showcase */}
      <div
        style={{
          background: 'rgba(20, 23, 41, 0.85)',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: '20px',
          padding: '18px'
        }}
      >
        <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.02rem', fontWeight: 800, margin: '0 0 12px' }}>
          Earned Prestige Seals ({unlockedBadges.length})
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {unlockedBadges.map((b) => (
            <span
              key={b.id}
              style={{
                background: 'rgba(245, 158, 11, 0.14)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                color: '#FDE68A',
                borderRadius: '10px',
                padding: '6px 11px',
                fontSize: '0.76rem',
                fontWeight: 800
              }}
            >
              ★ {b.name} ({b.rarity})
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProfilePanel;
