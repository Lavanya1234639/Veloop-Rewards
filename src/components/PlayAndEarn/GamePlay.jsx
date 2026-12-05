import React, { useState, useEffect, useRef } from 'react';
import styles from './Game.module.css';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { soundEffects } from '../../utils/audio';
import {
  ArrowLeft,
  Clock,
  Info,
  Zap,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Flame
} from 'lucide-react';

export const GamePlay = ({ onGameOver, onQuit, onOpenInfo }) => {
  const [timeLeft, setTimeLeft] = useState(20);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [multiplierTime, setMultiplierTime] = useState(0);
  const [catcherX, setCatcherX] = useState(50);
  const [tiltDeg, setTiltDeg] = useState(0);
  const [items, setItems] = useState([]);
  const [popups, setPopups] = useState([]);
  const [particles, setParticles] = useState([]);
  const [catches, setCatches] = useState({ orbs: 0, coins: 0, gems: 0, maxCombo: 0 });

  const containerRef = useRef(null);
  const isPausedRef = useRef(false);
  const scoreRef = useRef(0);
  const comboRef = useRef(0);
  const multiplierRef = useRef(1);
  const itemsRef = useRef([]);
  const catcherXRef = useRef(50);
  const targetXRef = useRef(50);
  const keysHeldRef = useRef({ left: false, right: false });
  const catchesRef = useRef({ orbs: 0, coins: 0, gems: 0, maxCombo: 0 });
  const animFrameRef = useRef(null);
  const lastFrameTimeRef = useRef(performance.now());
  const lastSpawnRef = useRef(performance.now());
  const finishedRef = useRef(false);

  isPausedRef.current = isPaused;
  scoreRef.current = score;
  multiplierRef.current = multiplier;

  // Countdown Timer (respects pause)
  useEffect(() => {
    const timer = setInterval(() => {
      if (isPausedRef.current) return;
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

  // 2X Boost Countdown (respects pause)
  useEffect(() => {
    if (multiplierTime <= 0) return;
    const timer = setInterval(() => {
      if (isPausedRef.current) return;
      setMultiplierTime((prev) => {
        if (prev <= 1) {
          setMultiplier(1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [multiplierTime]);

  // Smooth Continuous Keyboard Support (Arrow Keys & A/D + Space Pause)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysHeldRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysHeldRef.current.right = true;
      } else if (e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
    };

    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysHeldRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysHeldRef.current.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Pointer / Touch / Tap Positioning
  const updateTargetFromPointer = (e) => {
    if (isPausedRef.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX =
      typeof e.clientX === 'number'
        ? e.clientX
        : e.touches && e.touches[0]
          ? e.touches[0].clientX
          : null;
    if (clientX === null) return;
    const relativeX = ((clientX - rect.left) / rect.width) * 100;
    targetXRef.current = Math.max(11, Math.min(89, relativeX));
  };

  // Spawn catch particle burst
  const emitParticles = (x, y, color) => {
    const newSparks = Array.from({ length: 6 }).map((_, idx) => {
      const angle = (idx / 6) * Math.PI * 2 + Math.random() * 0.5;
      const dist = 22 + Math.random() * 20;
      return {
        id: `${performance.now()}-${idx}-${Math.random()}`,
        x,
        y,
        dx: `${Math.round(Math.cos(angle) * dist)}px`,
        dy: `${Math.round(Math.sin(angle) * dist)}px`,
        color
      };
    });
    setParticles((prev) => [...prev.slice(-18), ...newSparks]);
  };

  // 60FPS Delta-Time Game Loop
  useEffect(() => {
    let active = true;
    lastFrameTimeRef.current = performance.now();

    const step = (now) => {
      if (!active) return;
      const dt = Math.min(0.05, (now - lastFrameTimeRef.current) / 1000);
      lastFrameTimeRef.current = now;

      if (!isPausedRef.current) {
        // Keyboard / Button Continuous Velocity
        const moveSpeed = 95; // % per second
        if (keysHeldRef.current.left && !keysHeldRef.current.right) {
          targetXRef.current = Math.max(11, catcherXRef.current - moveSpeed * dt);
        } else if (keysHeldRef.current.right && !keysHeldRef.current.left) {
          targetXRef.current = Math.min(89, catcherXRef.current + moveSpeed * dt);
        }

        // Smooth interpolation & dynamic net banking angle
        const diff = targetXRef.current - catcherXRef.current;
        const nextX = catcherXRef.current + diff * Math.min(1, dt * 22);
        const clampedX = Math.max(11, Math.min(89, nextX));
        const banking = Math.max(-14, Math.min(14, diff * 0.9));

        catcherXRef.current = clampedX;
        setCatcherX(clampedX);
        setTiltDeg(banking);

        // Spawn falling items dynamically (380-460ms)
        if (now - lastSpawnRef.current > 430) {
          lastSpawnRef.current = now;
          const rand = Math.random();
          let type = 'xp';
          let pts = 10;

          if (rand < 0.44) {
            type = 'xp';
            pts = 10;
          } else if (rand < 0.76) {
            type = 'coin';
            pts = 5;
          } else if (rand < 0.91) {
            type = 'gem';
            pts = 15;
          } else {
            type = 'multiplier';
            pts = 20;
          }

          itemsRef.current.push({
            id: `${now}-${Math.random().toString(36).slice(2, 7)}`,
            x: Math.random() * 76 + 12,
            y: -6,
            speed: 36 + Math.random() * 20, // % height per second
            type,
            points: pts
          });
        }

        // Physics & Collision Detection
        const basketY = 82;
        const basketHalfWidth = 13.5;
        const surviving = [];

        for (let i = 0; i < itemsRef.current.length; i++) {
          const item = itemsRef.current[i];
          const nextY = item.y + item.speed * dt;

          if (nextY >= basketY - 5 && nextY <= basketY + 7) {
            const distX = Math.abs(item.x - catcherXRef.current);
            if (distX <= basketHalfWidth) {
              // Caught!
              const nextCombo = comboRef.current + 1;
              comboRef.current = nextCombo;
              setCombo(nextCombo);

              const comboFactor = nextCombo >= 8 ? 2 : nextCombo >= 4 ? 1.5 : 1;
              const earnedPts = Math.round(item.points * multiplierRef.current * comboFactor);

              scoreRef.current += earnedPts;
              setScore(scoreRef.current);

              const nextCatches = {
                ...catchesRef.current,
                orbs: catchesRef.current.orbs + (item.type === 'xp' ? 1 : 0),
                coins: catchesRef.current.coins + (item.type === 'coin' ? 1 : 0),
                gems: catchesRef.current.gems + (item.type === 'gem' ? 1 : 0),
                maxCombo: Math.max(catchesRef.current.maxCombo, nextCombo)
              };
              catchesRef.current = nextCatches;
              setCatches(nextCatches);

              if (item.type === 'xp') soundEffects.playCatchXP();
              else if (item.type === 'coin') soundEffects.playCatchCoin();
              else soundEffects.playCatchGem();

              if (item.type === 'multiplier') {
                setMultiplier(2);
                setMultiplierTime(6);
              }

              const sparkColor =
                item.type === 'coin'
                  ? '#FBBF24'
                  : item.type === 'gem'
                    ? '#34D399'
                    : item.type === 'multiplier'
                      ? '#FEF08A'
                      : '#C084FC';

              emitParticles(item.x, basketY, sparkColor);

              const popupText =
                item.type === 'multiplier'
                  ? `2X STAR! +${earnedPts}`
                  : nextCombo >= 4
                    ? `+${earnedPts} (${nextCombo}x)`
                    : `+${earnedPts}`;

              setPopups((prev) => [
                ...prev.slice(-6),
                {
                  id: `${now}-${i}-${Math.random()}`,
                  x: item.x,
                  y: basketY - 8,
                  text: popupText,
                  color: sparkColor
                }
              ]);
              continue;
            }
          }

          if (nextY < 103) {
            surviving.push({ ...item, y: nextY });
          } else {
            // Missed non-star collectible gently resets combo
            if (item.type !== 'multiplier' && comboRef.current > 0) {
              comboRef.current = 0;
              setCombo(0);
            }
          }
        }

        itemsRef.current = surviving;
        setItems(surviving);
      }

      animFrameRef.current = requestAnimationFrame(step);
    };

    animFrameRef.current = requestAnimationFrame(step);
    return () => {
      active = false;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Guarded Game Finish
  useEffect(() => {
    if (timeLeft === 0 && !finishedRef.current) {
      finishedRef.current = true;
      const finalScore = scoreRef.current;
      const xpEarned = Math.max(10, Math.round(finalScore * 0.4) + 12);
      const veEarned = Math.max(4, Math.round(finalScore * 0.18) + 4);
      const gemsEarned = finalScore >= 80 ? 5 : catchesRef.current.gems > 0 ? 2 : 1;

      onGameOver({
        gameName: 'XP Catcher',
        score: finalScore,
        xpEarned,
        veEarned,
        gemsEarned,
        stats: catchesRef.current
      });
    }
  }, [timeLeft, onGameOver]);

  const formatTimer = (sec) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      {/* Top Game Header */}
      <div className={styles.gameHeader}>
        <button className={styles.navBtn} onClick={onQuit} title="Back to Game Intro" aria-label="Exit round">
          <ArrowLeft size={16} />
        </button>

        <div className={styles.titleArea}>
          <h3 className={styles.gameTitle}>XP CATCHER</h3>
          <button
            onClick={onOpenInfo}
            style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 2, display: 'flex' }}
            title="Rules & Payouts"
            aria-label="Rules"
          >
            <Info size={15} />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            className={styles.navBtn}
            onClick={() => setIsPaused((p) => !p)}
            title={isPaused ? 'Resume Game' : 'Pause Game'}
            aria-label={isPaused ? 'Resume' : 'Pause'}
          >
            {isPaused ? <Play size={15} fill="#FFFFFF" /> : <Pause size={15} />}
          </button>

          <div className={`${styles.timerBadge} ${timeLeft <= 5 ? styles.timerUrgent : ''}`}>
            <Clock size={14} />
            <span>{formatTimer(timeLeft)}</span>
          </div>
        </div>
      </div>

      <div className={styles.subtitle}>
        Drag, click, or use Arrow keys / A & D to catch orbs & coins!
      </div>

      {/* Playfield Canvas */}
      <div
        className={`${styles.canvasArea} ${multiplier > 1 || combo >= 4 ? styles.canvasOverdrive : ''}`}
        ref={containerRef}
        onPointerDown={updateTargetFromPointer}
        onPointerMove={updateTargetFromPointer}
        onTouchMove={updateTargetFromPointer}
      >
        <div className={styles.canvasGridLines} />
        <div className={styles.canvasBgStars} />
        <div className={styles.captureRailLine} />

        {/* Falling Objects */}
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
              <div
                style={{
                  background: 'linear-gradient(135deg, #FEF08A 0%, #D97706 100%)',
                  color: '#161827',
                  fontWeight: 900,
                  fontSize: '0.72rem',
                  padding: '4px 9px',
                  borderRadius: '999px',
                  boxShadow: '0 0 14px rgba(251, 191, 36, 0.85)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '2px',
                  border: '1px solid #FFFBEB'
                }}
              >
                <Zap size={11} fill="#161827" /> 2X
              </div>
            )}
          </div>
        ))}

        {/* Spark Particles */}
        {particles.map((pt) => (
          <div
            key={pt.id}
            className={styles.sparkParticle}
            style={{
              left: `${pt.x}%`,
              top: `${pt.y}%`,
              backgroundColor: pt.color,
              boxShadow: `0 0 8px ${pt.color}`,
              '--dx': pt.dx,
              '--dy': pt.dy
            }}
          />
        ))}

        {/* Floating Score Popups */}
        {popups.map((popup) => (
          <div
            key={popup.id}
            className={styles.catchPopup}
            style={{ left: `${popup.x}%`, top: `${popup.y}%`, color: popup.color }}
          >
            {popup.text}
          </div>
        ))}

        {/* Quantum Net Catcher */}
        <div
          className={`${styles.catcher} ${multiplier > 1 ? styles.catcherBoosted : ''}`}
          style={{
            left: `${catcherX}%`,
            bottom: '16px',
            transform: `translateX(-50%) rotate(${tiltDeg.toFixed(1)}deg)`
          }}
        >
          <svg width="92" height="54" viewBox="0 0 88 54" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="basketRimGradLive" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="35%" stopColor="#F59E0B" />
                <stop offset="70%" stopColor="#FEF08A" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
              <linearGradient id="netGlowLive" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={multiplier > 1 ? '#FDE047' : '#38BDF8'} stopOpacity="0.85" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            <path d="M 10 14 Q 44 55 78 14" fill="url(#netGlowLive)" opacity="0.45" />
            <path d="M 18 14 L 44 46 L 70 14" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
            <path d="M 28 14 L 44 46 L 60 14" stroke="#FDE68A" strokeWidth="1" strokeDasharray="2 2" opacity="0.7" />
            <path d="M 10 14 Q 44 48 78 14" stroke={multiplier > 1 ? '#FDE047' : '#A855F7'} strokeWidth="1.6" opacity="0.9" fill="none" />

            <ellipse cx="44" cy="14" rx="38" ry="9" fill="#161827" stroke="url(#basketRimGradLive)" strokeWidth="3.6" />
            <ellipse cx="44" cy="14" rx="34" ry="6.2" fill="none" stroke="#FFFFFF" strokeWidth="1.1" opacity="0.6" />

            <circle cx="6" cy="14" r="3" fill="#FBBF24" />
            <circle cx="82" cy="14" r="3" fill="#FBBF24" />
          </svg>
        </div>

        {/* Pause Overlay */}
        {isPaused && (
          <div className={styles.pauseOverlay}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.45rem', fontWeight: 900, color: '#FFFFFF' }}>
              Round Paused
            </div>
            <p style={{ fontSize: '0.82rem', color: '#94A3B8', maxWidth: '240px' }}>
              Timer and falling orbs are paused. Resume whenever you are ready!
            </p>
            <button className={styles.btnPrimaryGold} onClick={() => setIsPaused(false)}>
              <Play size={16} fill="#161827" /> Resume Round
            </button>
            <button className={styles.btnSecondaryOutline} onClick={onQuit}>
              End & Return
            </button>
          </div>
        )}
      </div>

      {/* Live HUD & Controls Footer */}
      <div className={styles.gameFooter}>
        <div className={styles.liveHudRow}>
          <div className={styles.scoreBanner}>
            <span className={styles.scoreLabel}>SCORE</span>
            <span className={styles.scoreValue}>{score}</span>
          </div>

          <div className={styles.badgeRow}>
            {combo >= 2 && (
              <div className={`${styles.miniPill} ${styles.comboActive}`}>
                <Flame size={13} color="#C084FC" />
                <span>{combo}x Combo</span>
              </div>
            )}

            <div className={`${styles.miniPill} ${multiplier > 1 ? styles.multiplierActive : ''}`}>
              <Zap size={13} color={multiplier > 1 ? '#FBBF24' : '#94A3B8'} />
              <span>{multiplier}X {multiplierTime > 0 ? `(${multiplierTime}s)` : 'Boost'}</span>
            </div>

            <div className={styles.miniPill} title="Caught this round">
              <XPOrb size={13} glow={false} />
              <span>{catches.orbs + catches.coins + catches.gems} Caught</span>
            </div>
          </div>
        </div>

        {/* Hold-to-Move Mobile / Desktop Quick Controls */}
        <div className={styles.mobileControls}>
          <button
            className={styles.touchBtn}
            onPointerDown={() => { keysHeldRef.current.left = true; }}
            onPointerUp={() => { keysHeldRef.current.left = false; }}
            onPointerLeave={() => { keysHeldRef.current.left = false; }}
            onPointerCancel={() => { keysHeldRef.current.left = false; }}
          >
            <ChevronLeft size={18} /> Hold Left
          </button>
          <button
            className={styles.touchBtn}
            onPointerDown={() => { keysHeldRef.current.right = true; }}
            onPointerUp={() => { keysHeldRef.current.right = false; }}
            onPointerLeave={() => { keysHeldRef.current.right = false; }}
            onPointerCancel={() => { keysHeldRef.current.right = false; }}
          >
            Hold Right <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GamePlay;
