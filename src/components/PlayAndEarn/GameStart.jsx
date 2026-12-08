import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Game.module.css';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { ArcadeArenaIllustration } from '../Badges/DashboardIllustrations';
import { Play, Clock, ShieldCheck, Zap, Trophy, ChevronDown, ChevronUp, Target } from 'lucide-react';

const MODE_META = {
  catcher: {
    title: 'XP CATCHER',
    tagline: 'Catch falling orbs & gems in 20s.',
    duration: '20s Round',
    accent: '#38BDF8',
    spotlight: 'radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.22) 0%, rgba(245, 158, 11, 0.08) 45%, transparent 72%)',
    fourthValue: '2X',
    fourthLabel: 'Boost',
    conversionNote: '~40% score → XP, ~18% → VEs, 80+ pts → +5 Gems'
  },
  memory: {
    title: 'MEMORY MATCH',
    tagline: 'Match 6 asset pairs in minimal moves.',
    duration: '6 Pairs',
    accent: '#C084FC',
    spotlight: 'radial-gradient(circle at 50% 45%, rgba(168, 85, 247, 0.24) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 72%)',
    fourthValue: '≤14',
    fourthLabel: 'Bonus',
    conversionNote: 'Up to +65 XP, +30 VEs & +6 Gems based on speed & moves'
  },
  reaction: {
    title: 'REACTION SPEED',
    tagline: 'Tap the green pulse as fast as possible.',
    duration: '5 Rounds',
    accent: '#34D399',
    spotlight: 'radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.24) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 72%)',
    fourthValue: '<230ms',
    fourthLabel: '+6 Gems',
    conversionNote: 'Faster average millisecond response awards higher XP & Gems'
  },
  sprint: {
    title: 'REFLEX SPRINT',
    tagline: 'Tap glowing vault targets in 15s.',
    duration: '15s Sprint',
    accent: '#FBBF24',
    spotlight: 'radial-gradient(circle at 50% 45%, rgba(245, 158, 11, 0.24) 0%, rgba(249, 115, 22, 0.08) 45%, transparent 72%)',
    fourthValue: '2X',
    fourthLabel: 'Combo',
    conversionNote: 'Consecutive hits build up to 2X multiplier with instant XP'
  }
};

export const GameStart = ({
  gameMode = 'catcher',
  onStart,
  highScore = 92
}) => {
  const [rulesExpanded, setRulesExpanded] = useState(false);
  const meta = MODE_META[gameMode] || MODE_META.catcher;

  return (
    <div className={styles.startScreen} style={{ background: meta.spotlight }}>
      {/* Minimal Top Utility Row */}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.78rem', fontWeight: 800, color: '#FDE68A' }}>
          <Trophy size={14} color="#FBBF24" />
          <span className="tabular-nums">Best: {highScore} pts</span>
        </span>

        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.74rem', color: '#CBD5E1', fontWeight: 700 }}>
          <Clock size={13} color={meta.accent} /> {meta.duration}
        </span>
      </div>

      {/* Distinct Visual Centerpiece per Mini-Game */}
      <div style={{ margin: '10px 0 8px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {gameMode === 'catcher' && (
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', alignItems: 'center', marginBottom: '6px' }}>
            <XPOrb size={36} animated={true} />
            <ArcadeArenaIllustration size={74} />
            <VECoin size={36} animated={true} />
          </div>
        )}

        {gameMode === 'memory' && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginBottom: '10px', height: '72px' }}>
            <div style={{ width: '46px', height: '58px', borderRadius: '11px', background: 'linear-gradient(145deg, #2C2154, #14112B)', border: '1.5px solid #C084FC', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-10deg)', boxShadow: '0 8px 18px rgba(168,85,247,0.3)' }}>
              <XPOrb size={26} glow={false} />
            </div>
            <div style={{ width: '50px', height: '64px', borderRadius: '12px', background: 'linear-gradient(145deg, #1E3254, #0E172A)', border: '1.5px solid #38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, boxShadow: '0 10px 22px rgba(56,189,248,0.35)' }}>
              <GemCrystal size={28} variant="diamond" glow={false} />
            </div>
            <div style={{ width: '46px', height: '58px', borderRadius: '11px', background: 'linear-gradient(145deg, #3C2B14, #1C1408)', border: '1.5px solid #FBBF24', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(10deg)', boxShadow: '0 8px 18px rgba(245,158,11,0.3)' }}>
              <VECoin size={26} glow={false} />
            </div>
          </div>
        )}

        {gameMode === 'reaction' && (
          <div style={{ position: 'relative', width: '74px', height: '74px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '8px' }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1.5px solid rgba(52,211,153,0.3)', animation: 'pulseHalo 2.2s ease-in-out infinite' }} />
            <div style={{ position: 'absolute', inset: '10px', borderRadius: '50%', border: '1.5px solid rgba(52,211,153,0.55)' }} />
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, #34D399, #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 22px rgba(16,185,129,0.7)' }}>
              <Zap size={20} color="#062E22" fill="#062E22" />
            </div>
          </div>
        )}

        {gameMode === 'sprint' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 20px)', gap: '5px', padding: '8px', borderRadius: '14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(245,158,11,0.3)', marginBottom: '10px' }}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
              <div
                key={cell}
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '6px',
                  background: cell === 4 ? 'linear-gradient(135deg, #FEF08A, #F59E0B)' : cell === 1 || cell === 7 ? 'rgba(168,85,247,0.35)' : 'rgba(255,255,255,0.07)',
                  boxShadow: cell === 4 ? '0 0 10px rgba(245,158,11,0.8)' : 'none'
                }}
              />
            ))}
          </div>
        )}

        <h2 className={styles.startTitle}>{meta.title}</h2>
        <p className={styles.startDesc} style={{ marginBottom: '12px' }}>{meta.tagline}</p>
      </div>

      {/* Compact Visual Point Values Strip (Icons + Values Only) */}
      <div className={styles.visualPointsStrip} aria-label="Objective and Point Values">
        <div className={styles.visualPointTile} style={{ borderTop: '2px solid rgba(192, 132, 252, 0.65)' }}>
          <XPOrb size={24} glow={false} />
          <span className={styles.visualPointVal} style={{ color: '#E9D5FF' }}>+10</span>
          <span className={styles.visualPointSub}>XP Orb</span>
        </div>

        <div className={styles.visualPointTile} style={{ borderTop: '2px solid rgba(251, 191, 36, 0.65)' }}>
          <VECoin size={23} glow={false} />
          <span className={styles.visualPointVal} style={{ color: '#FDE68A' }}>+5</span>
          <span className={styles.visualPointSub}>VE Coin</span>
        </div>

        <div className={styles.visualPointTile} style={{ borderTop: '2px solid rgba(52, 211, 153, 0.65)' }}>
          <GemCrystal size={22} variant="emerald" glow={false} />
          <span className={styles.visualPointVal} style={{ color: '#6EE7B7' }}>+15</span>
          <span className={styles.visualPointSub}>Gem</span>
        </div>

        <div className={styles.visualPointTile} style={{ borderTop: '2px solid rgba(56, 189, 248, 0.65)' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(245,158,11,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={14} color="#FBBF24" />
          </div>
          <span className={styles.visualPointVal} style={{ color: '#FBBF24' }}>{meta.fourthValue}</span>
          <span className={styles.visualPointSub}>{meta.fourthLabel}</span>
        </div>
      </div>

      {/* Expandable Rules & Payouts Accordion */}
      <div style={{ width: '100%', marginBottom: '14px' }}>
        <button
          type="button"
          onClick={() => setRulesExpanded((v) => !v)}
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: '#CBD5E1',
            borderRadius: '12px',
            padding: '8px 12px',
            width: '100%',
            fontSize: '0.75rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <span>Rules &amp; Payout Details</span>
          {rulesExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>

        {rulesExpanded && (
          <div
            style={{
              marginTop: '6px',
              background: 'rgba(15, 17, 29, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              padding: '10px 12px',
              fontSize: '0.73rem',
              color: '#94A3B8',
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Target size={13} color="#38BDF8" style={{ flexShrink: 0 }} />
              <span>{meta.conversionNote}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={13} color="#10B981" style={{ flexShrink: 0 }} />
              <span>Skill-based • Unlimited play • Instant XP credit</span>
            </div>
          </div>
        )}
      </div>

      {/* Primary Play CTA */}
      <motion.button
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className={styles.btnPrimaryGold}
        onClick={onStart}
      >
        <Play size={17} fill="#161827" />
        <span>Play Now</span>
      </motion.button>
    </div>
  );
};

export default GameStart;
