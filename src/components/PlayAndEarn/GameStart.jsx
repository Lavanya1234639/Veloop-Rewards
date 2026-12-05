import React from 'react';
import styles from './Game.module.css';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { Play, Clock, ShieldCheck, Zap, Trophy, Info, Target } from 'lucide-react';

const MODE_META = {
  catcher: {
    title: 'XP CATCHER',
    desc: 'Slide or tap the quantum collector net to catch falling XP orbs, VE coins, and 2X stars in a fast 20-second sprint.',
    duration: '20s Round',
    cta: 'Start XP Catcher',
    fourthRuleLabel: '2X Star:',
    fourthRuleValue: '2X Boost',
    conversionNote: 'Conversion: ~40% of score to XP, ~18% to VEs + Gems bonus (80+ pts = 5 Gems).'
  },
  memory: {
    title: 'MEMORY MATCH',
    desc: 'Flip VELOOP vault tiles and match all 6 asset pairs in minimal moves and fastest time for high XP yields.',
    duration: '6 Pairs',
    cta: 'Start Memory Match',
    fourthRuleLabel: 'Efficiency:',
    fourthRuleValue: '≤14 Moves Bonus',
    conversionNote: 'Base + Speed + Move Efficiency score converts to up to +65 XP, +30 VEs & +6 Gems.'
  },
  reaction: {
    title: 'REACTION SPEED',
    desc: 'Lock onto the emerald telemetry pulse across 5 rounds. Sub-230ms average clocks maximum precision rewards.',
    duration: '5 Rounds',
    cta: 'Start Reaction Test',
    fourthRuleLabel: 'Sub-230ms:',
    fourthRuleValue: '+6 Gems Bonus',
    conversionNote: 'Faster average millisecond response yields higher score, XP, VEs, and Reflex Titan badge.'
  },
  sprint: {
    title: 'VE REFLEX SPRINT',
    desc: 'Tap appearing XP orbs, VE coins, and emerald gems across the 3x3 vault grid before they vanish in 15 seconds.',
    duration: '15s Sprint',
    cta: 'Start Reflex Sprint',
    fourthRuleLabel: 'Combo:',
    fourthRuleValue: '2X Boost',
    conversionNote: 'Consecutive grid hits build 1.5x to 2x multiplier with instant XP & VE credit.'
  }
};

export const GameStart = ({
  gameMode = 'catcher',
  onStart,
  onOpenRules,
  highScore = 92,
  roundsPlayed = 0
}) => {
  const meta = MODE_META[gameMode] || MODE_META.catcher;

  return (
    <div className={styles.startScreen}>
      {/* Visual Hero Icon Cluster */}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '6px' }}>
        <span
          style={{
            fontSize: '0.68rem',
            fontWeight: 800,
            color: '#34D399',
            background: 'rgba(16, 185, 129, 0.14)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            padding: '3px 9px',
            borderRadius: '999px'
          }}
        >
          ELIGIBLE FOR REAL XP
        </span>

        <button
          onClick={onOpenRules}
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            color: '#CBD5E1',
            borderRadius: '999px',
            padding: '4px 10px',
            fontSize: '0.7rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <Info size={12} /> Rules & Payouts
        </button>
      </div>

      <div style={{ margin: '10px 0 4px' }}>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', alignItems: 'center' }}>
          <XPOrb size={44} animated={true} />
          <VECoin size={42} animated={true} />
          <GemCrystal size={40} variant="emerald" />
        </div>

        <h2 className={styles.startTitle}>{meta.title}</h2>
        <p className={styles.startDesc}>{meta.desc}</p>
      </div>

      {/* Transparent Rules & Reward Conversion Card */}
      <div className={styles.rulesCard}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
          <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#FBBF24', letterSpacing: '0.8px' }}>
            OBJECTIVE & POINT VALUES
          </span>
          <span style={{ fontSize: '0.72rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} /> {meta.duration}
          </span>
        </div>

        <div className={styles.rulesGrid}>
          <div className={styles.ruleItem}>
            <XPOrb size={20} glow={false} />
            <span><strong>XP Orb:</strong> +10 pts</span>
          </div>
          <div className={styles.ruleItem}>
            <VECoin size={20} glow={false} />
            <span><strong>VE Coin:</strong> +5 pts</span>
          </div>
          <div className={styles.ruleItem}>
            <GemCrystal size={19} variant="emerald" glow={false} />
            <span><strong>Emerald Gem:</strong> +15 pts</span>
          </div>
          <div className={styles.ruleItem}>
            <Zap size={16} color="#FBBF24" />
            <span><strong>{meta.fourthRuleLabel}</strong> {meta.fourthRuleValue}</span>
          </div>
        </div>

        <div
          style={{
            marginTop: '10px',
            paddingTop: '9px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            fontSize: '0.72rem',
            color: '#94A3B8',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Target size={13} color="#38BDF8" />
            <span>{meta.conversionNote}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldCheck size={13} color="#10B981" />
            <span>Skill-based • Unlimited play • Instant rank progression credit</span>
          </div>
        </div>
      </div>

      {/* Bottom CTA + Personal Best */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '12px', fontSize: '0.8rem', color: '#CBD5E1' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <Trophy size={14} color="#FBBF24" />
            Best: <strong className="tabular-nums" style={{ color: '#FBBF24' }}>{highScore} pts</strong>
          </span>
          <span style={{ color: '#475569' }}>•</span>
          <span>
            Session Rounds: <strong className="tabular-nums" style={{ color: '#FFFFFF' }}>{roundsPlayed}</strong>
          </span>
        </div>

        <button className={styles.btnPrimaryGold} onClick={onStart}>
          <Play size={17} fill="#161827" />
          <span>{meta.cta}</span>
        </button>
      </div>
    </div>
  );
};

export default GameStart;
