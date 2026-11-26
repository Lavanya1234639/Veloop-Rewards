import React, { useEffect } from 'react';
import styles from './Game.module.css';
import { TrophyMedal } from '../Badges/TrophyMedal';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { soundEffects } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { ArrowLeft, Share2, RotateCcw, Home } from 'lucide-react';

export const GameResult = ({ result, currentXP, requiredXP, currentLevel, nextLevel, onPlayAgain, onBackToDashboard }) => {
  const isNewBest = result.score >= (result.highScore || 90);

  useEffect(() => {
    soundEffects.playLevelUpFanfare();
    try {
      confetti({
        particleCount: 50,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#FBBF24', '#F59E0B', '#C084FC', '#FFFFFF']
      });
    } catch {
      // Ignore
    }
  }, []);

  const progressPercent = Math.min(100, Math.round((currentXP / requiredXP) * 100));

  return (
    <div className={styles.gameWrapper}>
      <div className={styles.gameHeader}>
        <button className={styles.navBtn} onClick={onBackToDashboard} title="Back">
          <ArrowLeft size={18} />
        </button>
        <div style={{ flex: 1 }} />
        <button 
          className={styles.navBtn} 
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: 'VELOOP Rewards - XP Catcher',
                text: `I just scored ${result.score} on VELOOP XP Catcher and earned +${result.xpEarned} XP!`,
                url: window.location.href
              }).catch(() => {});
            } else {
              alert(`Copied score of ${result.score} to clipboard!`);
            }
          }}
          title="Share Score"
        >
          <Share2 size={18} />
        </button>
      </div>

      <div className={styles.resultScreen}>
        <h2 className={styles.resultTitle}>CHALLENGE COMPLETE!</h2>
        <p className={styles.resultSubtitle}>
          {result.score >= 80 ? 'Outstanding Performance!' : result.score >= 50 ? 'Great Run!' : 'Good Effort!'}
        </p>

        {/* Laurel Star Trophy Medal */}
        <div style={{ margin: '8px 0 16px' }}>
          <TrophyMedal size={155} />
        </div>

        {/* Final Score */}
        <div className={styles.scoreHighlight}>
          <span className={styles.scoreHighlightLabel}>FINAL SCORE</span>
          <div className={styles.scoreHighlightNumber}>
            <span>{result.score}</span>
            {isNewBest && <span className={styles.newBestPill}>New Best!</span>}
          </div>
        </div>

        {/* Reward Allocation */}
        <div className={styles.rewardCardsRow}>
          <div className={styles.rewardCardItem}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
              <XPOrb size={22} />
              <span className={styles.rewardAmount}>+{result.xpEarned} XP</span>
            </div>
            <span className={styles.rewardTypeLabel}>Rank Progress</span>
          </div>

          <div className={styles.rewardCardItem}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
              <VECoin size={22} />
              <span className={styles.rewardAmount}>+{result.veEarned} VEs</span>
            </div>
            <span className={styles.rewardTypeLabel}>Wallet Reward</span>
          </div>
        </div>

        {/* Next Level Progression Bar */}
        <div className={styles.progressPreview}>
          <div className={styles.progressHeader}>
            <span style={{ fontWeight: 800, color: '#FFFFFF' }}>Level {String(currentLevel).padStart(2, '0')}</span>
            <span style={{ fontWeight: 800, color: '#38BDF8' }}>Level {String(nextLevel).padStart(2, '0')}</span>
          </div>
          
          <div style={{
            position: 'relative',
            width: '100%',
            height: '10px',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            overflow: 'hidden',
            marginBottom: '6px'
          }}>
            <div style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #F59E0B 0%, #FBBF24 100%)',
              borderRadius: '10px',
              boxShadow: '0 0 12px rgba(245, 158, 11, 0.7)'
            }} />
          </div>

          <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#94A3B8' }}>
            <strong style={{ color: '#FFFFFF' }}>{currentXP.toLocaleString()}</strong> / {requiredXP.toLocaleString()} XP
          </div>
        </div>

        {/* Action Buttons */}
        <button className={styles.btnPrimaryGold} onClick={onPlayAgain}>
          <RotateCcw size={18} /> Play Again
        </button>

        <button className={styles.btnSecondaryOutline} onClick={onBackToDashboard}>
          <Home size={18} /> Back to Dashboard
        </button>
      </div>
    </div>
  );
};
export default GameResult;
