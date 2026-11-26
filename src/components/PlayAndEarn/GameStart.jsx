import React from 'react';
import styles from './Game.module.css';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { ArrowLeft, Play, Clock, ShieldCheck, Zap } from 'lucide-react';

export const GameStart = ({ onStart, onBack, highScore = 92 }) => {
  return (
    <div className={styles.startScreen}>
      <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-start' }}>
        <button className={styles.navBtn} onClick={onBack} title="Back to Dashboard">
          <ArrowLeft size={18} />
        </button>
      </div>

      <div style={{ position: 'relative', margin: '16px 0 8px' }}>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center' }}>
          <XPOrb size={44} />
          <VECoin size={40} />
          <GemCrystal size={38} variant="emerald" />
        </div>
      </div>

      <h2 className={styles.startTitle}>XP CATCHER</h2>
      <p className={styles.startDesc}>
        Control the quantum net to catch falling XP orbs, VE coins, and 2X stars before the 20-second timer runs out.
      </p>

      {/* Rules Box */}
      <div className={styles.rulesCard}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#FBBF24', letterSpacing: '1px' }}>
            ARCADE RULES & POINT VALUES
          </span>
          <span style={{ fontSize: '0.75rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} /> 20s Round
          </span>
        </div>

        <div className={styles.rulesGrid}>
          <div className={styles.ruleItem}>
            <XPOrb size={22} />
            <span><strong>XP Orb:</strong> +10 Score</span>
          </div>
          <div className={styles.ruleItem}>
            <VECoin size={22} />
            <span><strong>VE Coin:</strong> +5 Score</span>
          </div>
          <div className={styles.ruleItem}>
            <GemCrystal size={20} variant="emerald" />
            <span><strong>Gem:</strong> +15 Score</span>
          </div>
          <div className={styles.ruleItem}>
            <Zap size={18} color="#FBBF24" />
            <span><strong>2X Star:</strong> Double Points</span>
          </div>
        </div>

        <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.08)', fontSize: '0.75rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ShieldCheck size={14} color="#10B981" />
          <span>Skill-based rewards. Earn real XP credited directly to your rank.</span>
        </div>
      </div>

      <div style={{ marginBottom: '16px', fontSize: '0.85rem', color: '#CBD5E1' }}>
        Personal Best: <strong style={{ color: '#FBBF24' }}>{highScore} pts</strong>
      </div>

      <button className={styles.btnPrimaryGold} onClick={onStart}>
        <Play size={18} fill="#161827" /> Start Round
      </button>

      <button className={styles.btnSecondaryOutline} onClick={onBack}>
        Back to Dashboard
      </button>
    </div>
  );
};
export default GameStart;
