import React from 'react';
import styles from './Game.module.css';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { Play, Clock, ShieldCheck, Zap, Trophy, Info, Target } from 'lucide-react';

export const GameStart = ({
  gameMode = 'catcher',
  onStart,
  onOpenRules,
  highScore = 92,
  roundsPlayed = 0
}) => {
  const isCatcher = gameMode === 'catcher';

  return (
    <div className={styles.startScreen}>
      {/* Visual Hero Icon Cluster */}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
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

        <h2 className={styles.startTitle}>
          {isCatcher ? 'XP CATCHER' : 'VE REFLEX SPRINT'}
        </h2>
        <p className={styles.startDesc}>
          {isCatcher
            ? 'Slide or tap the quantum collector net to catch falling XP orbs, VE coins, and 2X stars in a fast 20-second sprint.'
            : 'Tap appearing XP orbs, VE coins, and emerald gems across the 3x3 vault grid before they vanish in 15 seconds.'}
        </p>
      </div>

      {/* Transparent Rules & Reward Conversion Card */}
      <div className={styles.rulesCard}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
          <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#FBBF24', letterSpacing: '0.8px' }}>
            OBJECTIVE & POINT VALUES
          </span>
          <span style={{ fontSize: '0.72rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} /> {isCatcher ? '20s Round' : '15s Sprint'}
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
            <span><strong>{isCatcher ? '2X Star:' : 'Combo:'}</strong> 2X Boost</span>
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
            <span>Conversion: ~40% of score to XP, ~18% to VEs + Gems bonus (80+ pts = 5 Gems).</span>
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
          <span>{isCatcher ? 'Start XP Catcher' : 'Start Reflex Sprint'}</span>
        </button>
      </div>
    </div>
  );
};

export default GameStart;
