import React, { useState, useEffect, useRef } from 'react';
import styles from './Game.module.css';
import { soundEffects } from '../../utils/audio';
import { ArrowLeft, Info, Zap, Gauge, AlertTriangle } from 'lucide-react';

const TOTAL_ROUNDS = 5;

export const ReactionSpeedPlay = ({ onGameOver, onQuit, onOpenInfo }) => {
  const [phase, setPhase] = useState('waiting'); // 'waiting' | 'ready' | 'early' | 'scored'
  const [round, setRound] = useState(1);
  const [times, setTimes] = useState([]);
  const [lastMs, setLastMs] = useState(null);

  const signalTimeRef = useRef(0);
  const timeoutRef = useRef(null);
  const finishedRef = useRef(false);

  const scheduleSignal = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setPhase('waiting');
    const delay = 1100 + Math.floor(Math.random() * 1900);
    timeoutRef.current = setTimeout(() => {
      signalTimeRef.current = performance.now();
      setPhase('ready');
    }, delay);
  };

  useEffect(() => {
    scheduleSignal();
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handlePadTap = () => {
    if (finishedRef.current) return;

    if (phase === 'waiting') {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setPhase('early');
      return;
    }

    if (phase === 'early') {
      scheduleSignal();
      return;
    }

    if (phase === 'ready') {
      const reaction = Math.max(95, Math.round(performance.now() - signalTimeRef.current));
      soundEffects.playCatchXP();
      const updatedTimes = [...times, reaction];
      setTimes(updatedTimes);
      setLastMs(reaction);
      setPhase('scored');

      if (updatedTimes.length >= TOTAL_ROUNDS) {
        finishedRef.current = true;
        const avgMs = Math.round(updatedTimes.reduce((a, b) => a + b, 0) / updatedTimes.length);
        const finalScore = Math.max(35, Math.min(150, Math.round(520 - avgMs * 1.35)));
        const xpEarned = Math.max(24, Math.round(finalScore * 0.42));
        const veEarned = Math.max(8, Math.round(finalScore * 0.18));
        const gemsEarned = avgMs <= 230 ? 6 : avgMs <= 280 ? 4 : 2;

        setTimeout(() => {
          onGameOver({
            gameName: 'Reaction Speed',
            score: finalScore,
            xpEarned,
            veEarned,
            gemsEarned,
            reactionMs: avgMs,
            stats: { orbs: TOTAL_ROUNDS, coins: updatedTimes.length, gems: gemsEarned, maxCombo: avgMs <= 260 ? 5 : 3 }
          });
        }, 700);
      } else {
        setTimeout(() => {
          setRound((r) => r + 1);
          scheduleSignal();
        }, 850);
      }
    }
  };

  const avgSoFar =
    times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div className={styles.gameHeader}>
        <button className={styles.navBtn} onClick={onQuit} title="Back to Arcade Lobby" aria-label="Exit reaction speed">
          <ArrowLeft size={16} />
        </button>

        <div className={styles.titleArea}>
          <h3 className={styles.gameTitle}>REACTION SPEED</h3>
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
          <Gauge size={14} />
          <span>{round} / {TOTAL_ROUNDS}</span>
        </div>
      </div>

      <div className={styles.subtitle}>
        Wait for the emerald telemetry pulse, then tap as fast as possible!
      </div>

      <div style={{ padding: '12px 18px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <button
          onPointerDown={handlePadTap}
          className={`${styles.reactionPad} ${
            phase === 'ready'
              ? styles.reactionPadReady
              : phase === 'early'
                ? styles.reactionPadEarly
                : phase === 'scored'
                  ? styles.reactionPadScored
                  : ''
          }`}
        >
          {phase === 'waiting' && (
            <>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '2px dashed rgba(245, 158, 11, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
                <Zap size={22} color="#F59E0B" />
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.35rem', fontWeight: 900, color: '#FDE68A' }}>
                STEADY... WAIT FOR GREEN
              </div>
              <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '4px' }}>
                Hold focus. Do not tap prematurely.
              </div>
            </>
          )}

          {phase === 'ready' && (
            <>
              <div style={{ width: '58px', height: '58px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.28)', border: '2px solid #34D399', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
                <Zap size={28} color="#34D399" fill="#34D399" />
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.7rem', fontWeight: 900, color: '#FFFFFF', letterSpacing: '1px' }}>
                TAP NOW!
              </div>
              <div style={{ fontSize: '0.8rem', color: '#A7F3D0', marginTop: '4px' }}>
                Capture precision signal
              </div>
            </>
          )}

          {phase === 'early' && (
            <>
              <AlertTriangle size={34} color="#FB7185" style={{ marginBottom: '8px' }} />
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.25rem', fontWeight: 900, color: '#FDA4AF' }}>
                TOO EARLY!
              </div>
              <div style={{ fontSize: '0.78rem', color: '#E2E8F0', marginTop: '4px' }}>
                Tap to reset Round {round}.
              </div>
            </>
          )}

          {phase === 'scored' && (
            <>
              <div className="tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '2.4rem', fontWeight: 900, color: '#38BDF8' }}>
                {lastMs} ms
              </div>
              <div style={{ fontSize: '0.82rem', color: '#CBD5E1', marginTop: '4px', fontWeight: 700 }}>
                {lastMs <= 220 ? 'Lightning Reflex!' : lastMs <= 290 ? 'Sharp Precision!' : 'Solid Lock-in!'}
              </div>
            </>
          )}
        </button>
      </div>

      <div className={styles.gameFooter}>
        <div className={styles.liveHudRow}>
          <div className={styles.scoreBanner}>
            <span className={styles.scoreLabel}>AVG</span>
            <span className={styles.scoreValue}>{avgSoFar ? `${avgSoFar}ms` : '--'}</span>
          </div>

          <div className={styles.badgeRow}>
            {times.map((t, i) => (
              <div key={i} className={styles.miniPill}>
                <span>R{i + 1}: {t}ms</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReactionSpeedPlay;
