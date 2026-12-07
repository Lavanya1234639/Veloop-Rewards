import React, { useState } from 'react';
import styles from './Game.module.css';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { Play, Clock, ShieldCheck, Zap, Trophy, ChevronDown, ChevronUp, Target } from 'lucide-react';

const MODE_META = {
  catcher: {
    title: 'XP CATCHER',
    tagline: 'Catch falling orbs & gems in 20s.',
    duration: '20s Round',
    fourthValue: '2X',
    fourthLabel: 'Boost',
    conversionNote: '~40% score → XP, ~18% → VEs, 80+ pts → +5 Gems'
  },
  memory: {
    title: 'MEMORY MATCH',
    tagline: 'Match 6 asset pairs in minimal moves.',
    duration: '6 Pairs',
    fourthValue: '≤14',
    fourthLabel: 'Bonus',
    conversionNote: 'Up to +65 XP, +30 VEs & +6 Gems based on speed & moves'
  },
  reaction: {
    title: 'REACTION SPEED',
    tagline: 'Tap the green pulse as fast as possible.',
    duration: '5 Rounds',
    fourthValue: '<230ms',
    fourthLabel: '+6 Gems',
    conversionNote: 'Faster average millisecond response awards higher XP & Gems'
  },
  sprint: {
    title: 'REFLEX SPRINT',
    tagline: 'Tap glowing vault targets in 15s.',
    duration: '15s Sprint',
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
    <div className={styles.startScreen}>
      {/* Minimal Top Utility Row */}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.78rem', fontWeight: 800, color: '#FDE68A' }}>
          <Trophy size={14} color="#FBBF24" />
          <span className="tabular-nums">Best: {highScore} pts</span>
        </span>

        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.74rem', color: '#94A3B8', fontWeight: 700 }}>
          <Clock size={13} /> {meta.duration}
        </span>
      </div>

      {/* Hero Visual Icon Showcase */}
      <div style={{ margin: '12px 0 8px' }}>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', alignItems: 'center', marginBottom: '6px' }}>
          <XPOrb size={46} animated={true} />
          <VECoin size={44} animated={true} />
          <GemCrystal size={42} variant="emerald" />
        </div>

        <h2 className={styles.startTitle}>{meta.title}</h2>
        <p className={styles.startDesc} style={{ marginBottom: '12px' }}>{meta.tagline}</p>
      </div>

      {/* Compact Visual Point Values Strip (Icons + Values Only) */}
      <div className={styles.visualPointsStrip} aria-label="Objective and Point Values">
        <div className={styles.visualPointTile}>
          <XPOrb size={24} glow={false} />
          <span className={styles.visualPointVal} style={{ color: '#E9D5FF' }}>+10</span>
          <span className={styles.visualPointSub}>XP Orb</span>
        </div>

        <div className={styles.visualPointTile}>
          <VECoin size={23} glow={false} />
          <span className={styles.visualPointVal} style={{ color: '#FDE68A' }}>+5</span>
          <span className={styles.visualPointSub}>VE Coin</span>
        </div>

        <div className={styles.visualPointTile}>
          <GemCrystal size={22} variant="emerald" glow={false} />
          <span className={styles.visualPointVal} style={{ color: '#6EE7B7' }}>+15</span>
          <span className={styles.visualPointSub}>Gem</span>
        </div>

        <div className={styles.visualPointTile}>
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
          <span>Rules & Payout Details</span>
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
      <button className={styles.btnPrimaryGold} onClick={onStart}>
        <Play size={17} fill="#161827" />
        <span>Play Now</span>
      </button>
    </div>
  );
};

export default GameStart;
