import React, { useState, useEffect, useRef } from 'react';
import styles from './Game.module.css';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { soundEffects } from '../../utils/audio';
import { ArrowLeft, Clock, Info, Flame, Zap } from 'lucide-react';

const CELL_COUNT = 9;

export const ReflexSprintPlay = ({ onGameOver, onQuit, onOpenInfo }) => {
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [activeCell, setActiveCell] = useState(() => ({
    index: Math.floor(Math.random() * CELL_COUNT),
    type: 'xp',
    points: 10
  }));
  const [catches, setCatches] = useState({ orbs: 0, coins: 0, gems: 0, maxCombo: 0 });

  const scoreRef = useRef(0);
  const comboRef = useRef(0);
  const catchesRef = useRef({ orbs: 0, coins: 0, gems: 0, maxCombo: 0 });
  const finishedRef = useRef(false);

  scoreRef.current = score;

  const spawnNextTarget = (prevIndex) => {
    let nextIdx = Math.floor(Math.random() * CELL_COUNT);
    if (nextIdx === prevIndex) {
      nextIdx = (nextIdx + 3) % CELL_COUNT;
    }
    const r = Math.random();
    let type = 'xp';
    let points = 10;
    if (r < 0.48) {
      type = 'xp';
      points = 10;
    } else if (r < 0.8) {
      type = 'coin';
      points = 5;
    } else {
      type = 'gem';
      points = 15;
    }
    setActiveCell({ index: nextIdx, type, points });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-relocate target if player takes too long (keeps sprint brisk)
  useEffect(() => {
    const hopper = setInterval(() => {
      setActiveCell((curr) => {
        let nextIdx = Math.floor(Math.random() * CELL_COUNT);
        if (nextIdx === curr.index) nextIdx = (nextIdx + 1) % CELL_COUNT;
        return { ...curr, index: nextIdx };
      });
    }, 1350);
    return () => clearInterval(hopper);
  }, []);

  useEffect(() => {
    if (timeLeft === 0 && !finishedRef.current) {
      finishedRef.current = true;
      const finalScore = scoreRef.current;
      const xpEarned = Math.max(12, Math.round(finalScore * 0.42) + 10);
      const veEarned = Math.max(5, Math.round(finalScore * 0.2) + 4);
      const gemsEarned = finalScore >= 85 ? 5 : 2;

      onGameOver({
        gameName: 'VE Reflex Sprint',
        score: finalScore,
        xpEarned,
        veEarned,
        gemsEarned,
        stats: catchesRef.current
      });
    }
  }, [timeLeft, onGameOver]);

  const handleCellTap = (idx) => {
    if (finishedRef.current) return;
    if (idx === activeCell.index) {
      const nextCombo = comboRef.current + 1;
      comboRef.current = nextCombo;
      setCombo(nextCombo);

      const bonusMultiplier = nextCombo >= 8 ? 2 : nextCombo >= 4 ? 1.5 : 1;
      const earned = Math.round(activeCell.points * bonusMultiplier);
      scoreRef.current += earned;
      setScore(scoreRef.current);

      const updated = {
        orbs: catchesRef.current.orbs + (activeCell.type === 'xp' ? 1 : 0),
        coins: catchesRef.current.coins + (activeCell.type === 'coin' ? 1 : 0),
        gems: catchesRef.current.gems + (activeCell.type === 'gem' ? 1 : 0),
        maxCombo: Math.max(catchesRef.current.maxCombo, nextCombo)
      };
      catchesRef.current = updated;
      setCatches(updated);

      if (activeCell.type === 'xp') soundEffects.playCatchXP();
      else if (activeCell.type === 'coin') soundEffects.playCatchCoin();
      else soundEffects.playCatchGem();

      spawnNextTarget(idx);
    } else {
      comboRef.current = 0;
      setCombo(0);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div className={styles.gameHeader}>
        <button className={styles.navBtn} onClick={onQuit} title="Back to Intro" aria-label="Exit sprint">
          <ArrowLeft size={16} />
        </button>

        <div className={styles.titleArea}>
          <h3 className={styles.gameTitle}>VE REFLEX SPRINT</h3>
          <button
            onClick={onOpenInfo}
            style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 2, display: 'flex' }}
            title="Rules"
            aria-label="Rules"
          >
            <Info size={15} />
          </button>
        </div>

        <div className={`${styles.timerBadge} ${timeLeft <= 4 ? styles.timerUrgent : ''}`}>
          <Clock size={14} />
          <span>00:{String(timeLeft).padStart(2, '0')}</span>
        </div>
      </div>

      <div className={styles.subtitle}>
        Tap illuminated tokens rapidly! Consecutive hits build Combo Boost.
      </div>

      <div className={styles.reflexGrid}>
        {Array.from({ length: CELL_COUNT }).map((_, idx) => {
          const isTarget = activeCell.index === idx;
          return (
            <button
              key={idx}
              onClick={() => handleCellTap(idx)}
              className={`${styles.reflexCell} ${isTarget ? styles.reflexCellActive : ''}`}
              aria-label={isTarget ? `Tap ${activeCell.type}` : `Vault slot ${idx + 1}`}
            >
              {isTarget ? (
                <>
                  {activeCell.type === 'xp' && <XPOrb size={42} />}
                  {activeCell.type === 'coin' && <VECoin size={40} />}
                  {activeCell.type === 'gem' && <GemCrystal size={38} variant="emerald" />}
                  <span style={{ fontSize: '0.66rem', fontWeight: 800, color: '#FDE68A', marginTop: '4px' }}>
                    +{activeCell.points} pts
                  </span>
                </>
              ) : (
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
              )}
            </button>
          );
        })}
      </div>

      <div className={styles.gameFooter}>
        <div className={styles.liveHudRow}>
          <div className={styles.scoreBanner}>
            <span className={styles.scoreLabel}>SCORE</span>
            <span className={styles.scoreValue}>{score}</span>
          </div>

          <div className={styles.badgeRow}>
            <div className={`${styles.miniPill} ${combo >= 3 ? styles.comboActive : ''}`}>
              <Flame size={13} color={combo >= 3 ? '#C084FC' : '#94A3B8'} />
              <span>{combo}x Combo</span>
            </div>
            <div className={styles.miniPill}>
              <Zap size={13} color="#FBBF24" />
              <span>{catches.orbs + catches.coins + catches.gems} Hits</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReflexSprintPlay;
