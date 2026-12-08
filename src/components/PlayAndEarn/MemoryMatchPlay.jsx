import React, { useState, useEffect, useRef } from 'react';
import styles from './Game.module.css';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { soundEffects } from '../../utils/audio';
import { ArrowLeft, Clock, Info, Sparkles, Shield, Trophy } from 'lucide-react';

const CARD_PAIRS = [
  { key: 'xp', label: 'XP Orb', accent: '#C084FC' },
  { key: 'coin', label: 'VE Coin', accent: '#FBBF24' },
  { key: 'emerald', label: 'Emerald', accent: '#34D399' },
  { key: 'diamond', label: 'Sapphire', accent: '#38BDF8' },
  { key: 'shield', label: 'Vanguard', accent: '#F59E0B' },
  { key: 'trophy', label: 'Apex Cup', accent: '#FB7185' }
];

const buildShuffledDeck = () => {
  const doubled = [...CARD_PAIRS, ...CARD_PAIRS].map((item, idx) => ({
    ...item,
    uid: `${item.key}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
    matched: false
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
};

export const MemoryMatchPlay = ({ onGameOver, onQuit, onOpenInfo }) => {
  const [cards, setCards] = useState(() => buildShuffledDeck());
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [moves, setMoves] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);

  const finishedRef = useRef(false);
  const flippedRef = useRef([]);
  const lockedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!finishedRef.current) {
        setElapsedSec((s) => s + 1);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const renderCardIcon = (key) => {
    switch (key) {
      case 'xp':
        return <XPOrb size={32} glow={false} />;
      case 'coin':
        return <VECoin size={30} glow={false} />;
      case 'emerald':
        return <GemCrystal size={30} variant="emerald" glow={false} />;
      case 'diamond':
        return <GemCrystal size={30} variant="diamond" glow={false} />;
      case 'shield':
        return <Shield size={26} color="#F59E0B" />;
      case 'trophy':
        return <Trophy size={26} color="#FB7185" />;
      default:
        return <Sparkles size={26} color="#38BDF8" />;
    }
  };

  const handleCardClick = (index) => {
    if (finishedRef.current || lockedRef.current) return;
    if (flippedRef.current.includes(index) || cards[index].matched) return;

    const nextFlipped = [...flippedRef.current, index];
    flippedRef.current = nextFlipped;
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      lockedRef.current = true;

      const [firstIdx, secondIdx] = nextFlipped;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];

      if (firstCard.key === secondCard.key) {
        soundEffects.playCatchGem();
        const nextStreak = streak + 1;
        const nextMaxStreak = Math.max(maxStreak, nextStreak);
        setStreak(nextStreak);
        setMaxStreak(nextMaxStreak);

        setTimeout(() => {
          setCards((prev) => {
            const updated = prev.map((c, idx) =>
              idx === firstIdx || idx === secondIdx ? { ...c, matched: true } : c
            );

            const allMatched = updated.every((c) => c.matched);
            if (allMatched && !finishedRef.current) {
              finishedRef.current = true;
              const speedBonus = Math.max(0, 45 - elapsedSec);
              const efficiencyBonus = Math.max(0, (18 - nextMoves) * 5);
              const finalScore = Math.max(40, 55 + speedBonus + efficiencyBonus + nextMaxStreak * 4);
              const xpEarned = Math.max(25, Math.round(finalScore * 0.45));
              const veEarned = Math.max(8, Math.round(finalScore * 0.2));
              const gemsEarned = nextMoves <= 12 ? 6 : nextMoves <= 16 ? 4 : 2;

              setTimeout(() => {
                onGameOver({
                  gameName: 'Memory Match',
                  score: finalScore,
                  xpEarned,
                  veEarned,
                  gemsEarned,
                  memoryMoves: nextMoves,
                  stats: { orbs: 6, coins: nextMoves, gems: gemsEarned, maxCombo: nextMaxStreak }
                });
              }, 350);
            }
            return updated;
          });
          flippedRef.current = [];
          lockedRef.current = false;
          setFlippedIndices([]);
        }, 360);
      } else {
        setStreak(0);
        setTimeout(() => {
          flippedRef.current = [];
          lockedRef.current = false;
          setFlippedIndices([]);
        }, 700);
      }
    }
  };

  const matchedCount = cards.filter((c) => c.matched).length / 2;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div className={styles.gameHeader}>
        <button className={styles.navBtn} onClick={onQuit} title="Back to Arcade Lobby" aria-label="Exit memory match">
          <ArrowLeft size={16} />
        </button>

        <div className={styles.titleArea}>
          <h3 className={styles.gameTitle}>MEMORY MATCH</h3>
          <button
            onClick={onOpenInfo}
            style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 2, display: 'flex' }}
            title="Rules"
            aria-label="Rules"
          >
            <Info size={15} />
          </button>
        </div>

        <div className={styles.timerBadge}>
          <Clock size={14} />
          <span>{String(elapsedSec).padStart(2, '0')}s</span>
        </div>
      </div>

      <div className={styles.subtitle}>
        Match all 6 VELOOP asset pairs in minimal moves for maximum XP & Gems.
      </div>

      <div className={styles.memoryGrid}>
        {cards.map((card, idx) => {
          const isFaceUp = card.matched || flippedIndices.includes(idx);
          return (
            <button
              key={card.uid}
              onClick={() => handleCardClick(idx)}
              className={`${styles.memoryCard} ${isFaceUp ? styles.memoryCardFlipped : ''} ${card.matched ? styles.memoryCardMatched : ''}`}
              aria-label={isFaceUp ? card.label : `Hidden vault tile ${idx + 1}`}
            >
              {isFaceUp ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  {renderCardIcon(card.key)}
                  <span style={{ fontSize: '0.62rem', fontWeight: 800, color: card.accent }}>{card.label}</span>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '8px',
                      background: 'rgba(245, 158, 11, 0.14)',
                      border: '1px solid rgba(245, 158, 11, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.72rem',
                      fontWeight: 900,
                      color: '#FBBF24'
                    }}
                  >
                    V
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className={styles.gameFooter}>
        <div className={styles.liveHudRow}>
          <div className={styles.scoreBanner}>
            <span className={styles.scoreLabel}>PAIRS</span>
            <span className={styles.scoreValue}>{matchedCount}/6</span>
          </div>

          <div className={styles.badgeRow}>
            <div className={styles.miniPill}>
              <span>{moves} Moves</span>
            </div>
            <div className={`${styles.miniPill} ${streak >= 2 ? styles.comboActive : ''}`}>
              <Sparkles size={13} color={streak >= 2 ? '#C084FC' : '#94A3B8'} />
              <span>{streak}x Match Streak</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemoryMatchPlay;
