import React, { useState, useRef, useEffect } from 'react';
import { LevelBadge } from '../Badges/LevelBadge';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import {
  Check,
  Lock,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Map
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

export const LevelRoadmap = ({ levels = [], currentLevel = 5 }) => {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [filterMode, setFilterMode] = useState('all');
  const trackRef = useRef(null);

  const displayedLevels =
    filterMode === 'focus'
      ? levels.filter((l) => l.level >= Math.max(1, currentLevel - 1) && l.level <= Math.min(levels.length || 15, currentLevel + 3))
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
  const totalCount = levels.length || 15;

  return (
    <div style={{ width: '100%' }}>
      {/* Sleek Minimal Header */}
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
          <Map size={20} color="#FBBF24" />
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
            Rank Path
          </h2>
          <span className="tabular-nums" style={{ fontSize: '0.76rem', fontWeight: 800, color: '#FDE68A' }}>
            {unlockedCount}/{totalCount}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={centerOnActive}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#CBD5E1',
              borderRadius: '999px',
              padding: '5px 10px',
              fontSize: '0.72rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <Crosshair size={12} color="#FBBF24" />
            <span>My Rank</span>
          </button>

          <div style={{ display: 'flex', background: 'rgba(255, 255, 255, 0.04)', borderRadius: '999px', padding: '2px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <button
              onClick={() => setFilterMode('all')}
              style={{
                background: filterMode === 'all' ? 'rgba(245, 158, 11, 0.25)' : 'none',
                color: filterMode === 'all' ? '#FDE68A' : '#94A3B8',
                border: 'none',
                borderRadius: '999px',
                padding: '4px 10px',
                fontSize: '0.72rem',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              All {totalCount}
            </button>
            <button
              onClick={() => setFilterMode('focus')}
              style={{
                background: filterMode === 'focus' ? 'rgba(168, 85, 247, 0.28)' : 'none',
                color: filterMode === 'focus' ? '#E9D5FF' : '#94A3B8',
                border: 'none',
                borderRadius: '999px',
                padding: '4px 10px',
                fontSize: '0.72rem',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              Nearby
            </button>
          </div>
        </div>
      </div>

      {/* Open Illuminated Emblem Journey Rail (Zero Boxy Card Clutter) */}
      <div style={{ position: 'relative', padding: '12px 0' }}>
        <button
          onClick={() => scrollTrackBy(-260)}
          className="hide-on-mobile"
          aria-label="Scroll tiers left"
          style={{
            position: 'absolute',
            left: '2px',
            top: '42%',
            transform: 'translateY(-50%)',
            zIndex: 5,
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            background: 'rgba(22, 24, 39, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#FFFFFF',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <ChevronLeft size={15} />
        </button>

        <button
          onClick={() => scrollTrackBy(260)}
          className="hide-on-mobile"
          aria-label="Scroll tiers right"
          style={{
            position: 'absolute',
            right: '2px',
            top: '42%',
            transform: 'translateY(-50%)',
            zIndex: 5,
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            background: 'rgba(22, 24, 39, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#FFFFFF',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <ChevronRight size={15} />
        </button>

        {/* Glowing Energy Conduit Rail behind Badges */}
        <div
          style={{
            position: 'absolute',
            top: '56px',
            left: '16px',
            right: '16px',
            height: '3px',
            borderRadius: '999px',
            background:
              'linear-gradient(90deg, rgba(16, 185, 129, 0.7) 0%, rgba(245, 158, 11, 0.9) 45%, rgba(56, 189, 248, 0.5) 70%, rgba(255, 255, 255, 0.1) 100%)',
            zIndex: 0,
            pointerEvents: 'none'
          }}
        />

        <div
          ref={trackRef}
          style={{
            display: 'flex',
            gap: '14px',
            overflowX: 'auto',
            padding: '8px 10px 10px',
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

            return (
              <button
                key={lvl.level}
                type="button"
                data-active-rank={isCurrent ? 'true' : 'false'}
                onClick={() => setSelectedLevel(lvl)}
                className="interactive-hover-card"
                style={{
                  flex: '0 0 118px',
                  scrollSnapAlign: 'center',
                  background: isCurrent
                    ? 'radial-gradient(circle at 50% 35%, rgba(245, 158, 11, 0.22) 0%, rgba(22, 24, 39, 0.65) 75%)'
                    : 'transparent',
                  border: isCurrent ? '1px solid rgba(245, 158, 11, 0.45)' : '1px solid transparent',
                  borderRadius: '20px',
                  padding: '10px 6px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  cursor: 'pointer',
                  position: 'relative',
                  opacity: isLocked ? 0.65 : 1
                }}
              >
                {/* Floating Status Corner Dot */}
                <div
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '14px',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: isCurrent
                      ? '#F59E0B'
                      : isCompleted
                        ? '#10B981'
                        : isNext
                          ? '#38BDF8'
                          : '#1E293B',
                    color: isCurrent || isNext ? '#0F172A' : '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 3,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.5)'
                  }}
                >
                  {isCompleted ? <Check size={11} strokeWidth={3} /> : isLocked ? <Lock size={10} /> : <span style={{ fontSize: '0.58rem', fontWeight: 900 }}>{isCurrent ? '★' : '→'}</span>}
                </div>

                {/* 3D Emblem */}
                <div style={{ marginBottom: '6px' }}>
                  <LevelBadge
                    level={lvl.level}
                    size="small"
                    state={isCurrent ? 'current' : isLocked ? 'locked' : 'unlocked'}
                    animated={isCurrent}
                    showGlow={!isLocked}
                  />
                </div>

                {/* Minimal Rank Name + Reward */}
                <div
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: '0.78rem',
                    fontWeight: isCurrent ? 900 : 700,
                    color: isCurrent ? '#FDE68A' : '#E2E8F0',
                    lineHeight: 1.15,
                    marginBottom: '4px',
                    textAlign: 'center'
                  }}
                >
                  {lvl.name}
                </div>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    fontSize: '0.67rem',
                    fontWeight: 800,
                    color: isCurrent ? '#FBBF24' : '#94A3B8'
                  }}
                >
                  <VECoin size={11} glow={false} />
                  <span>{lvl.reward?.veAmount?.toLocaleString() || 50}</span>
                  {lvl.reward?.gemsAmount > 0 && <span style={{ color: '#C084FC' }}>+{lvl.reward.gemsAmount}G</span>}
                </div>
              </button>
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
              Level {String(selectedLevel.level).padStart(2, '0')} • {(selectedLevel.minXP ?? 0).toLocaleString()} XP
            </span>

            <p style={{ color: '#94A3B8', fontSize: '0.84rem', margin: '10px 0 16px', lineHeight: 1.45 }}>
              {selectedLevel.description}
            </p>

            {Array.isArray(selectedLevel.perks) && (
              <div style={{ width: '100%', background: 'rgba(255,255,255,0.03)', borderRadius: '14px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '14px', textAlign: 'left' }}>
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
                borderRadius: '14px',
                padding: '12px',
                marginBottom: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                color: '#FDE68A',
                fontWeight: 800,
                fontSize: '0.9rem'
              }}
            >
              <VECoin size={18} glow={false} />
              <span>{selectedLevel.reward?.text || 'Platform Rewards'}</span>
              {selectedLevel.reward?.gemsAmount > 0 && <GemCrystal size={16} variant="amethyst" glow={false} />}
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
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LevelRoadmap;
