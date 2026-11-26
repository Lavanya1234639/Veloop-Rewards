import React, { useState, useEffect, useRef } from 'react';
import styles from './Game.module.css';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { soundEffects } from '../../utils/audio';
import { ArrowLeft, Clock, Info, Zap, ChevronLeft, ChevronRight } from 'lucide-react';

export const GamePlay = ({ onGameOver, onQuit, onOpenInfo }) => {
  const [timeLeft, setTimeLeft] = useState(20);
  const [score, setScore] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [multiplierTime, setMultiplierTime] = useState(0);
  const [catcherX, setCatcherX] = useState(50);
  const [items, setItems] = useState([]);
  const [popups, setPopups] = useState([]);

  const containerRef = useRef(null);
  const scoreRef = useRef(0);
  const multiplierRef = useRef(1);
  const itemsRef = useRef([]);
  const catcherXRef = useRef(50);
  const animFrameRef = useRef(null);
  const lastSpawnRef = useRef(Date.now());

  scoreRef.current = score;
  multiplierRef.current = multiplier;
  catcherXRef.current = catcherX;
  itemsRef.current = items;

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Multiplier countdown
  useEffect(() => {
    if (multiplierTime > 0) {
      const timer = setInterval(() => {
        setMultiplierTime(prev => {
          if (prev <= 1) {
            setMultiplier(1);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [multiplierTime]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setCatcherX(prev => Math.max(12, prev - 7));
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setCatcherX(prev => Math.min(88, prev + 7));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Pointer / Touch move
  const handlePointerMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
    const relativeX = ((clientX - rect.left) / rect.width) * 100;
    setCatcherX(Math.max(12, Math.min(88, relativeX)));
  };

  // Game Loop
  useEffect(() => {
    let isRunning = true;

    const gameLoop = () => {
      if (!isRunning) return;
      const now = Date.now();

      // Spawn items every 480 - 650ms
      if (now - lastSpawnRef.current > 500) {
        lastSpawnRef.current = now;
        const rand = Math.random();
        let type = 'xp';
        let pts = 10;

        if (rand < 0.45) {
          type = 'xp';
          pts = 10;
        } else if (rand < 0.78) {
          type = 'coin';
          pts = 5;
        } else if (rand < 0.92) {
          type = 'gem';
          pts = 15;
        } else {
          type = 'multiplier';
          pts = 20;
        }

        const newItem = {
          id: Math.random().toString(36).substring(2, 9),
          x: Math.random() * 76 + 12,
          y: -5,
          speed: Math.random() * 0.9 + 1.25,
          type,
          points: pts
        };

        itemsRef.current = [...itemsRef.current, newItem];
      }

      // Collisions
      const basketY = 82;
      const basketWidth = 24;
      const nextItems = [];

      for (let item of itemsRef.current) {
        const nextY = item.y + item.speed;

        if (nextY >= basketY - 3 && nextY <= basketY + 8) {
          const distX = Math.abs(item.x - catcherXRef.current);
          if (distX < basketWidth / 2) {
            // CAUGHT!
            const ptsEarned = item.points * multiplierRef.current;
            const newScore = scoreRef.current + ptsEarned;
            setScore(newScore);

            if (item.type === 'xp') {
              soundEffects.playCatchXP();
            } else if (item.type === 'coin') {
              soundEffects.playCatchCoin();
            } else {
              soundEffects.playCatchGem();
            }

            if (item.type === 'multiplier') {
              setMultiplier(2);
              setMultiplierTime(6);
            }

            let popupText = `+${ptsEarned} XP`;
            let popupColor = '#C084FC';
            if (item.type === 'coin') {
              popupText = `+${item.points} VEs`;
              popupColor = '#FBBF24';
            } else if (item.type === 'gem') {
              popupText = `+${item.points} Gems`;
              popupColor = '#34D399';
            } else if (item.type === 'multiplier') {
              popupText = `2X ACTIVE!`;
              popupColor = '#FDE047';
            }

            const newPopup = {
              id: Math.random().toString(),
              x: item.x,
              y: basketY - 8,
              text: popupText,
              color: popupColor
            };

            setPopups(prev => [...prev.slice(-6), newPopup]);
            continue;
          }
        }

        if (nextY < 105) {
          nextItems.push({ ...item, y: nextY });
        }
      }

      itemsRef.current = nextItems;
      setItems(nextItems);

      animFrameRef.current = requestAnimationFrame(gameLoop);
    };

    animFrameRef.current = requestAnimationFrame(gameLoop);

    return () => {
      isRunning = false;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Time-out trigger
  useEffect(() => {
    if (timeLeft === 0) {
      const finalScore = score;
      const xpEarned = Math.round(finalScore * 0.35) + 15;
      const veEarned = Math.round(finalScore * 0.15) + 5;
      const gemsEarned = finalScore > 100 ? 5 : 2;

      onGameOver({
        score: finalScore,
        xpEarned,
        veEarned,
        gemsEarned
      });
    }
  }, [timeLeft, score, onGameOver]);

  const formatTimer = (sec) => {
    const mins = Math.floor(sec / 60);
    const remainingSecs = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(remainingSecs).padStart(2, '0')}`;
  };

  return (
    <div className={styles.gameWrapper}>
      <div className={styles.gameHeader}>
        <button className={styles.navBtn} onClick={onQuit} title="Exit Game">
          <ArrowLeft size={18} />
        </button>

        <div className={styles.titleArea}>
          <h3 className={styles.gameTitle}>
            XP CATCHER
          </h3>
          <button 
            onClick={onOpenInfo}
            style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 2 }}
            title="Rules & Rewards"
          >
            <Info size={16} />
          </button>
        </div>

        <div className={styles.timerBadge}>
          <Clock size={16} />
          <span>{formatTimer(timeLeft)}</span>
        </div>
      </div>

      <div className={styles.subtitle}>
        Catch XP orbs & coins. Score high for better rewards!
      </div>

      {/* Main Canvas Area */}
      <div 
        className={styles.canvasArea} 
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onTouchMove={handlePointerMove}
      >
        <div className={styles.canvasBgStars} />

        {/* Falling items */}
        {items.map((item) => (
          <div 
            key={item.id} 
            className={styles.fallingItem} 
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            {item.type === 'xp' && <XPOrb size={32} />}
            {item.type === 'coin' && <VECoin size={30} />}
            {item.type === 'gem' && <GemCrystal size={28} variant="emerald" />}
            {item.type === 'multiplier' && (
              <div style={{
                background: 'linear-gradient(135deg, #FDE047 0%, #D97706 100%)',
                color: '#161827',
                fontWeight: 900,
                fontSize: '0.75rem',
                padding: '4px 8px',
                borderRadius: '12px',
                boxShadow: '0 0 14px #FBBF24',
                display: 'flex',
                alignItems: 'center',
                gap: '2px'
              }}>
                <Zap size={12} fill="#161827" /> 2X
              </div>
            )}
          </div>
        ))}

        {/* Floating Catch Popups */}
        {popups.map((popup) => (
          <div 
            key={popup.id} 
            className={styles.catchPopup} 
            style={{ left: `${popup.x}%`, top: `${popup.y}%`, color: popup.color }}
          >
            {popup.text}
          </div>
        ))}

        {/* Catcher Basket / Net */}
        <div 
          className={styles.catcher} 
          style={{ left: `${catcherX}%`, bottom: '16px' }}
        >
          <svg width="88" height="54" viewBox="0 0 88 54" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="basketRimGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFF2A3" />
                <stop offset="35%" stopColor="#F59E0B" />
                <stop offset="70%" stopColor="#FEF08A" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
              <linearGradient id="netGlow2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            <path d="M 10 14 Q 44 55 78 14" fill="url(#netGlow2)" opacity="0.4" />
            <path d="M 18 14 L 44 46 L 70 14" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
            <path d="M 28 14 L 44 46 L 60 14" stroke="#FDE68A" strokeWidth="1" strokeDasharray="2 2" opacity="0.65" />
            <path d="M 10 14 Q 44 48 78 14" stroke="#A855F7" strokeWidth="1.4" opacity="0.8" fill="none" />

            <ellipse cx="44" cy="14" rx="38" ry="9" fill="#161827" stroke="url(#basketRimGrad2)" strokeWidth="3.5" />
            <ellipse cx="44" cy="14" rx="34" ry="6.5" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.6" />

            <circle cx="6" cy="14" r="3" fill="#FBBF24" />
            <circle cx="82" cy="14" r="3" fill="#FBBF24" />
          </svg>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.gameFooter}>
        <div className={styles.scoreBanner}>
          <span className={styles.scoreLabel}>YOUR SCORE</span>
          <span className={styles.scoreValue}>{score}</span>
        </div>

        <div className={styles.badgeRow}>
          <div className={styles.miniPill}>
            <VECoin size={16} glow={false} />
            <span>+5 VEs</span>
          </div>

          <div className={`${styles.miniPill} ${multiplier > 1 ? styles.multiplierActive : ''}`}>
            <Zap size={14} color={multiplier > 1 ? '#FBBF24' : '#94A3B8'} />
            <span>{multiplier}X Boost {multiplierTime > 0 && `(${multiplierTime}s)`}</span>
          </div>
        </div>

        <div className={styles.mobileControls}>
          <button 
            className={styles.touchBtn} 
            onPointerDown={() => setCatcherX(prev => Math.max(12, prev - 12))}
          >
            <ChevronLeft size={18} /> Move Left
          </button>
          <button 
            className={styles.touchBtn} 
            onPointerDown={() => setCatcherX(prev => Math.min(88, prev + 12))}
          >
            Move Right <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
export default GamePlay;
