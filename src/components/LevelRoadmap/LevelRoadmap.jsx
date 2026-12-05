import React, { useState, useRef, useEffect } from 'react';
import { LevelBadge } from '../Badges/LevelBadge';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import {
  Check,
  Lock,
  Sparkles,
  MapPin,
  Compass,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crosshair
} from 'lucide-react';

const getLevelColor = (levelNum) => {
  switch (Number(levelNum)) {
    case 1: return '#38BDF8';
    case 2: return '#F59E0B';
    case 3: return '#CBD5E1';
    case 4: return '#FBBF24';
    case 5: return '#C084FC';
    case 6: return '#38BDF8';
    case 7: return '#10B981';
    case 8: return '#F472B6';
    default: return '#F59E0B';
  }
};

export const LevelRoadmap = ({ levels = [], currentLevel = 5, currentXP = 6420 }) => {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [filterMode, setFilterMode] = useState('all');
  const trackRef = useRef(null);

  const displayedLevels =
    filterMode === 'focus'
      ? levels.filter((l) => l.level >= Math.max(1, currentLevel - 1) && l.level <= Math.min(8, currentLevel + 2))
      : levels;

  const centerOnActive = () => {
    if (!trackRef.current) return;
    const activeCard = trackRef.current.querySelector('[data-active-rank="true"]');
    if (activeCard) {
      const container = trackRef.current;
      const targetLeft =
        activeCard.offsetLeft - container.clientWidth / 2 + activeCard.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  };

  // Gently center the horizontal track on current rank on initial mount without scrolling page vertically
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!trackRef.current) return;
      const activeCard = trackRef.current.querySelector('[data-active-rank="true"]');
      if (activeCard) {
        const container = trackRef.current;
        const targetLeft =
          activeCard.offsetLeft - container.clientWidth / 2 + activeCard.clientWidth / 2;
        container.scrollLeft = Math.max(0, targetLeft);
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [filterMode, currentLevel]);

  const scrollTrackBy = (delta) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const unlockedCount = levels.filter((l) => l.level <= currentLevel).length;
  const totalCount = levels.length || 8;

  return (
    <div style={{ width: '100%' }}>
      {/* Header + Mastery Progress */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '9px',
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#161827',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(245, 158, 11, 0.35)'
            }}
          >
            <Compass size={17} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <h2
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 'clamp(1.12rem, 3.5vw, 1.32rem)',
                  fontWeight: 900,
                  color: '#FFFFFF',
                  margin: 0,
                  letterSpacing: '-0.2px'
                }}
              >
                Progression Journey
              </h2>
              <span
                className="tabular-nums"
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  color: '#FDE68A',
                  background: 'rgba(245, 158, 11, 0.14)',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  padding: '2px 8px',
                  borderRadius: '999px'
                }}
              >
                {unlockedCount} / {totalCount} Unlocked
              </span>
            </div>
            <p style={{ color: '#94A3B8', fontSize: '0.76rem', margin: '2px 0 0' }}>
              Click any rank card to inspect its tier perks and unlock rewards.
            </p>
          </div>
        </div>

        {/* Right Controls: Jump to Me + Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={centerOnActive}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              color: '#CBD5E1',
              borderRadius: '10px',
              padding: '5px 10px',
              fontSize: '0.72rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
            title="Scroll to your current rank"
          >
            <Crosshair size={12} color="#FBBF24" />
            <span>My Rank</span>
          </button>

          <div style={{ display: 'flex', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '11px', padding: '2px', border: '1px solid rgba(255, 255, 255, 0.07)' }}>
            <button
              onClick={() => setFilterMode('all')}
              style={{
                background: filterMode === 'all' ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' : 'none',
                color: filterMode === 'all' ? '#161827' : '#94A3B8',
                border: 'none',
                borderRadius: '9px',
                padding: '4px 10px',
                fontSize: '0.72rem',
                fontWeight: 800,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              All 8 Tiers
            </button>
            <button
              onClick={() => setFilterMode('focus')}
              style={{
                background: filterMode === 'focus' ? 'linear-gradient(135deg, #A855F7 0%, #7E22CE 100%)' : 'none',
                color: filterMode === 'focus' ? '#FFFFFF' : '#94A3B8',
                border: 'none',
                borderRadius: '9px',
                padding: '4px 10px',
                fontSize: '0.72rem',
                fontWeight: 800,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Active Zone
            </button>
          </div>
        </div>
      </div>

      {/* 8-Step Mastery Progress Segment Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${totalCount}, 1fr)`, gap: '5px', marginBottom: '12px' }}>
        {levels.map((lvl) => {
          const done = lvl.level < currentLevel;
          const active = lvl.level === currentLevel;
          const next = lvl.level === currentLevel + 1;
          return (
            <div
              key={lvl.level}
              onClick={() => setSelectedLevel(lvl)}
              title={`Level 0${lvl.level}: ${lvl.name}`}
              style={{
                height: '6px',
                borderRadius: '999px',
                cursor: 'pointer',
                background: done
                  ? '#10B981'
                  : active
                    ? 'linear-gradient(90deg, #F59E0B, #FEF08A)'
                    : next
                      ? 'rgba(56, 189, 248, 0.35)'
                      : 'rgba(255, 255, 255, 0.08)',
                boxShadow: active ? '0 0 10px rgba(245, 158, 11, 0.7)' : 'none',
                transition: 'all 0.25s ease'
              }}
            />
          );
        })}
      </div>

      {/* Interactive Horizontal Journey Track */}
      <div
        style={{
          position: 'relative',
          background: 'linear-gradient(180deg, rgba(27, 31, 51, 0.85) 0%, rgba(17, 19, 34, 0.96) 100%)',
          border: '1px solid rgba(255, 255, 255, 0.09)',
          borderRadius: '22px',
          padding: '16px 12px',
          overflow: 'hidden',
          boxShadow: '0 12px 32px rgba(0,0,0,0.42)'
        }}
      >
        {/* Scroll Left / Right Helper Buttons (Desktop) */}
        <button
          onClick={() => scrollTrackBy(-260)}
          className="hide-on-mobile"
          aria-label="Scroll tiers left"
          style={{
            position: 'absolute',
            left: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 5,
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'rgba(22, 24, 39, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#FFFFFF',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
          }}
        >
          <ChevronLeft size={16} />
        </button>

        <button
          onClick={() => scrollTrackBy(260)}
          className="hide-on-mobile"
          aria-label="Scroll tiers right"
          style={{
            position: 'absolute',
            right: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 5,
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'rgba(22, 24, 39, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#FFFFFF',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
          }}
        >
          <ChevronRight size={16} />
        </button>

        {/* Luminous Circuit Rail */}
        <div
          style={{
            position: 'absolute',
            top: '48%',
            left: '24px',
            right: '24px',
            height: '2px',
            background:
              'linear-gradient(90deg, rgba(16, 185, 129, 0.55) 0%, rgba(245, 158, 11, 0.8) 55%, rgba(56, 189, 248, 0.45) 75%, rgba(255, 255, 255, 0.08) 100%)',
            zIndex: 0,
            pointerEvents: 'none'
          }}
        />

        <div
          ref={trackRef}
          style={{
            display: 'flex',
            gap: '12px',
            overflowX: 'auto',
            padding: '4px 6px 8px',
            scrollbarWidth: 'thin',
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            position: 'relative',
            zIndex: 1
          }}
        >
          {displayedLevels.map((lvl) => {
            const isCurrent = lvl.level === currentLevel;
            const isCompleted = lvl.level < currentLevel;
            const isNext = lvl.level === currentLevel + 1;
            const isLocked = lvl.level > currentLevel + 1;

            const cardBorder = isCurrent
              ? '1.5px solid #F59E0B'
              : isNext
                ? '1px solid rgba(56, 189, 248, 0.45)'
                : isCompleted
                  ? '1px solid rgba(16, 185, 129, 0.35)'
                  : '1px solid rgba(255, 255, 255, 0.07)';

            const xpDisplay = lvl.minXP !== undefined ? lvl.minXP.toLocaleString() : '0';
            const tierSpan = Math.max(1, (lvl.maxXP || 8000) - (lvl.minXP || 0));
            const insideTierPct = isCurrent
              ? Math.min(100, Math.max(4, Math.round(((currentXP - (lvl.minXP || 0)) / tierSpan) * 100)))
              : 0;

            return (
              <div
                key={lvl.level}
                data-active-rank={isCurrent ? 'true' : 'false'}
                onClick={() => setSelectedLevel(lvl)}
                className="hud-frame-card"
                style={{
                  flex: '0 0 158px',
                  scrollSnapAlign: 'center',
                  background: isCurrent
                    ? 'linear-gradient(155deg, rgba(48, 38, 78, 0.98) 0%, rgba(20, 22, 42, 0.98) 100%)'
                    : isNext
                      ? 'linear-gradient(155deg, rgba(24, 36, 68, 0.88) 0%, rgba(16, 19, 36, 0.95) 100%)'
                      : 'rgba(20, 23, 41, 0.82)',
                  border: cardBorder,
                  borderRadius: '18px',
                  padding: '13px 10px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  position: 'relative',
                  cursor: 'pointer',
                  boxShadow: isCurrent
                    ? '0 10px 28px rgba(245, 158, 11, 0.34), inset 0 1px 0 rgba(255,255,255,0.16)'
                    : isNext
                      ? '0 6px 18px rgba(56, 189, 248, 0.16)'
                      : 'none',
                  opacity: isLocked ? 0.78 : 1
                }}
              >
                {isCurrent && (
                  <>
                    <span className="hud-corner-tl" aria-hidden="true" />
                    <span className="hud-corner-tr" aria-hidden="true" />
                    <span className="hud-corner-bl" aria-hidden="true" />
                    <span className="hud-corner-br" aria-hidden="true" />
                  </>
                )}
                {/* Status Badge */}
                <div style={{ marginBottom: '6px' }}>
                  {isCurrent && (
                    <span
                      style={{
                        background: 'linear-gradient(90deg, #F59E0B, #FEF08A)',
                        color: '#161827',
                        fontSize: '0.6rem',
                        fontWeight: 900,
                        padding: '3px 8px',
                        borderRadius: '7px',
                        letterSpacing: '0.4px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      <MapPin size={9} fill="#161827" /> YOU ARE HERE
                    </span>
                  )}

                  {isCompleted && (
                    <span
                      style={{
                        background: 'rgba(16, 185, 129, 0.16)',
                        border: '1px solid rgba(16, 185, 129, 0.35)',
                        color: '#34D399',
                        fontSize: '0.6rem',
                        fontWeight: 800,
                        padding: '2px 7px',
                        borderRadius: '7px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      <Check size={9} strokeWidth={3} /> COMPLETED
                    </span>
                  )}

                  {isNext && (
                    <span
                      style={{
                        background: 'rgba(56, 189, 248, 0.16)',
                        border: '1px solid rgba(56, 189, 248, 0.38)',
                        color: '#7DD3FC',
                        fontSize: '0.6rem',
                        fontWeight: 800,
                        padding: '2px 7px',
                        borderRadius: '7px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      <Sparkles size={9} /> NEXT GOAL
                    </span>
                  )}

                  {isLocked && (
                    <span
                      style={{
                        background: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#94A3B8',
                        fontSize: '0.6rem',
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: '7px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      <Lock size={8} /> LOCKED
                    </span>
                  )}
                </div>

                {/* Sculpted Level Badge */}
                <div style={{ margin: '4px 0 6px' }}>
                  <LevelBadge level={lvl.level} size="small" animated={isCurrent} showGlow={!isLocked} />
                </div>

                {/* Rank Title + XP */}
                <div style={{ textAlign: 'center', width: '100%' }}>
                  <div
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: '0.84rem',
                      fontWeight: 800,
                      color: isCurrent ? '#FFFFFF' : '#E2E8F0',
                      lineHeight: 1.2
                    }}
                  >
                    {lvl.name || lvl.title}
                  </div>
                  <div
                    className="tabular-nums"
                    style={{
                      fontSize: '0.69rem',
                      color: isCurrent ? '#FBBF24' : '#94A3B8',
                      marginTop: '2px',
                      fontWeight: 600
                    }}
                  >
                    {xpDisplay} XP
                  </div>
                </div>

                {/* Mini active bar OR reward tag */}
                <div style={{ width: '100%', marginTop: '8px' }}>
                  {isCurrent && (
                    <div style={{ marginBottom: '6px' }}>
                      <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '999px', overflow: 'hidden' }}>
                        <div style={{ width: `${insideTierPct}%`, height: '100%', background: '#FBBF24', borderRadius: '999px' }} />
                      </div>
                    </div>
                  )}

                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '8px',
                      padding: '4px 6px',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      color: isCurrent ? '#FDE68A' : isNext ? '#BAE6FD' : '#CBD5E1',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    <VECoin size={12} glow={false} />
                    <span>{lvl.reward?.veAmount?.toLocaleString() || 50} VEs</span>
                    {lvl.reward?.gemsAmount > 0 && (
                      <span style={{ color: '#C084FC' }}>+{lvl.reward.gemsAmount}G</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tier Inspection Modal */}
      {selectedLevel && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(9, 11, 20, 0.88)',
            backdropFilter: 'blur(12px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            animation: 'fadeIn 0.2s ease-out'
          }}
          onClick={() => setSelectedLevel(null)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '400px',
              maxHeight: '90vh',
              overflowY: 'auto',
              backgroundColor: '#161827',
              border: `1.5px solid ${getLevelColor(selectedLevel.level)}`,
              borderRadius: '24px',
              padding: '24px 20px',
              boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedLevel(null)}
              style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                color: '#94A3B8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              aria-label="Close"
            >
              <X size={16} />
            </button>

            <div style={{ margin: '4px 0 10px' }}>
              <LevelBadge level={selectedLevel.level} size="large" animated={true} />
            </div>

            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.38rem', fontWeight: 900, color: '#FFFFFF', margin: '4px 0 2px' }}>
              {selectedLevel.name || selectedLevel.title}
            </h3>
            <span style={{ fontSize: '0.78rem', color: getLevelColor(selectedLevel.level), fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Level {String(selectedLevel.level).padStart(2, '0')} • {(selectedLevel.minXP ?? 0).toLocaleString()} – {(selectedLevel.maxXP ?? 1000).toLocaleString()} XP
            </span>

            <p style={{ color: '#94A3B8', fontSize: '0.84rem', margin: '10px 0 16px', lineHeight: 1.45 }}>
              {selectedLevel.description || 'Ascend through VELOOP ranks to unlock elite rewards and permanent multipliers.'}
            </p>

            {Array.isArray(selectedLevel.perks) && (
              <div style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '14px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '14px', textAlign: 'left' }}>
                <div style={{ fontSize: '0.68rem', color: '#94A3B8', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.5px' }}>
                  Tier Benefits
                </div>
                {selectedLevel.perks.map((p, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '7px', fontSize: '0.78rem', color: '#E2E8F0' }}>
                    <CheckCircle2 size={14} color="#10B981" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            )}

            <div
              style={{
                width: '100%',
                background: 'rgba(245, 158, 11, 0.08)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                borderRadius: '14px',
                padding: '12px',
                marginBottom: '18px',
                textAlign: 'left'
              }}
            >
              <div style={{ fontSize: '0.68rem', color: '#FBBF24', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 800, marginBottom: '6px' }}>
                Unlock Milestone Bonus
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', color: '#FDE68A', fontWeight: 800, fontSize: '0.88rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <VECoin size={18} glow={false} />
                  {selectedLevel.reward?.text || 'Platform Rewards'}
                </span>
                {selectedLevel.reward?.gemsAmount > 0 && (
                  <GemCrystal size={16} variant="amethyst" glow={false} />
                )}
              </div>
            </div>

            <button
              onClick={() => setSelectedLevel(null)}
              style={{
                width: '100%',
                background: 'var(--gold-sheen)',
                color: '#161827',
                fontFamily: "'Outfit', sans-serif",
                fontSize: '0.95rem',
                fontWeight: 900,
                border: 'none',
                borderRadius: '9999px',
                padding: '12px',
                cursor: 'pointer'
              }}
            >
              Close Tier Overview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LevelRoadmap;
