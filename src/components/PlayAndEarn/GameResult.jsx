import React, { useEffect, useState } from 'react';
import styles from './Game.module.css';
import { TrophyMedal } from '../Badges/TrophyMedal';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { soundEffects } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { ArrowLeft, Share2, RotateCcw, Home, Check } from 'lucide-react';

export const GameResult = ({
  result,
  currentXP,
  requiredXP,
  currentLevel,
  nextLevel,
  onPlayAgain,
  onBackToStart,
  onBackToDashboard
}) => {
  const [copied, setCopied] = useState(false);
  const isNewBest = result.score >= (result.previousBest || 92) && result.score > 0;

  useEffect(() => {
    soundEffects.playLevelUpFanfare();
    try {
      confetti({
        particleCount: 42,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#FBBF24', '#F59E0B', '#C084FC', '#FFFFFF']
      });
    } catch {
      // Ignore
    }
  }, []);

  const handleShare = async () => {
    const shareText = `I scored ${result.score} pts on VELOOP ${result.gameName || 'XP Catcher'} and earned +${result.xpEarned} XP!`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'VELOOP Rewards Arcade',
          text: shareText,
          url: window.location.href
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const progressPercent = Math.min(100, Math.round((currentXP / requiredXP) * 100));
  const stats = result.stats || { orbs: 0, coins: 0, gems: 0, maxCombo: 0 };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div className={styles.gameHeader}>
        <button className={styles.navBtn} onClick={onBackToStart} title="Back to Arcade Lobby" aria-label="Back to arcade lobby">
          <ArrowLeft size={16} />
        </button>

        <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
          {result.gameName || 'XP Catcher'} Summary
        </span>

        <button
          className={styles.navBtn}
          onClick={handleShare}
          title="Share or Copy Score"
          aria-label="Share score"
        >
          {copied ? <Check size={16} color="#34D399" /> : <Share2 size={16} />}
        </button>
      </div>

      <div className={styles.resultScreen}>
        <h2 className={styles.resultTitle}>CHALLENGE COMPLETE!</h2>
        <p className={styles.resultSubtitle}>
          {result.score >= 90
            ? 'Outstanding Precision!'
            : result.score >= 50
              ? 'Great Session!'
              : 'Solid Effort — Try Another Sprint!'}
        </p>

        {copied && (
          <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#34D399', background: 'rgba(16, 185, 129, 0.14)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '3px 10px', borderRadius: '999px', marginBottom: '4px' }}>
            Score copied to clipboard!
          </div>
        )}

        <div style={{ margin: '4px 0 8px' }}>
          <TrophyMedal size={135} />
        </div>

        {/* Final Score */}
        <div className={styles.scoreHighlight}>
          <span className={styles.scoreHighlightLabel}>FINAL SCORE</span>
          <div className={styles.scoreHighlightNumber}>
            <span>{result.score}</span>
            {isNewBest && <span className={styles.newBestPill}>New Best!</span>}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#94A3B8', marginTop: '4px' }}>
            Catches: {stats.orbs} Orbs • {stats.coins} Coins • {stats.gems} Gems • Max Combo {stats.maxCombo}x
          </div>
        </div>

        {/* Reward Allocation Row */}
        <div className={styles.rewardCardsRow}>
          <div className={styles.rewardCardItem} style={{ borderColor: 'rgba(168, 85, 247, 0.35)', background: 'rgba(168, 85, 247, 0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
              <XPOrb size={20} glow={false} />
              <span className={styles.rewardAmount} style={{ color: '#E9D5FF' }}>+{result.xpEarned}</span>
            </div>
            <span className={styles.rewardTypeLabel}>XP Credited</span>
          </div>

          <div className={styles.rewardCardItem} style={{ borderColor: 'rgba(245, 158, 11, 0.35)', background: 'rgba(245, 158, 11, 0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
              <VECoin size={20} glow={false} />
              <span className={styles.rewardAmount} style={{ color: '#FDE68A' }}>+{result.veEarned}</span>
            </div>
            <span className={styles.rewardTypeLabel}>VEs Earned</span>
          </div>

          <div className={styles.rewardCardItem} style={{ borderColor: 'rgba(16, 185, 129, 0.35)', background: 'rgba(16, 185, 129, 0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
              <GemCrystal size={19} variant="emerald" glow={false} />
              <span className={styles.rewardAmount} style={{ color: '#6EE7B7' }}>+{result.gemsEarned || 0}</span>
            </div>
            <span className={styles.rewardTypeLabel}>Bonus Gems</span>
          </div>
        </div>

        {/* Updated Live Level Progress */}
        <div className={styles.progressPreview}>
          <div className={styles.progressHeader}>
            <span style={{ fontWeight: 800, color: '#FFFFFF' }}>Level {String(currentLevel).padStart(2, '0')}</span>
            <span style={{ fontWeight: 800, color: '#38BDF8' }}>Level {String(nextLevel).padStart(2, '0')}</span>
          </div>

          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '9px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              overflow: 'hidden',
              marginBottom: '6px'
            }}
          >
            <div
              style={{
                width: `${progressPercent}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #F59E0B 0%, #FEF08A 100%)',
                borderRadius: '10px',
                boxShadow: '0 0 12px rgba(245, 158, 11, 0.65)',
                transition: 'width 0.5s ease'
              }}
            />
          </div>

          <div className="tabular-nums" style={{ textAlign: 'center', fontSize: '0.78rem', color: '#94A3B8' }}>
            <strong style={{ color: '#FFFFFF' }}>{currentXP.toLocaleString()}</strong> / {requiredXP.toLocaleString()} XP ({progressPercent}%)
          </div>
        </div>

        <button className={styles.btnPrimaryGold} onClick={onPlayAgain}>
          <RotateCcw size={16} /> Play Again
        </button>

        <button className={styles.btnSecondaryOutline} onClick={onBackToDashboard || onBackToStart}>
          <Home size={16} /> Back to Top Overview
        </button>
      </div>
    </div>
  );
};

export default GameResult;
