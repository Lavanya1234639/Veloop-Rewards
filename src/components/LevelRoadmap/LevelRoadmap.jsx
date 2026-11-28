import React, { useState } from 'react';
import { LevelBadge } from '../Badges/LevelBadge';
import { VECoin } from '../Badges/VECoin';
import { 
  Check, 
  Lock, 
  Sparkles, 
  MapPin, 
  Compass, 
  X,
  CheckCircle2
} from 'lucide-react';

const getLevelColor = (levelNum) => {
  switch (Number(levelNum)) {
    case 1: return '#94A3B8';
    case 2: return '#CD7F32';
    case 3: return '#CBD5E1';
    case 4: return '#F59E0B';
    case 5: return '#A855F7';
    case 6: return '#38BDF8';
    case 7: return '#10B981';
    case 8: return '#EC4899';
    default: return '#F59E0B';
  }
};

export const LevelRoadmap = ({ levels = [], currentLevel = 5 }) => {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [filterMode, setFilterMode] = useState('all');

  const displayedLevels = filterMode === 'focus' 
    ? levels.filter(l => l.level >= currentLevel - 1 && l.level <= currentLevel + 2)
    : levels;

  return (
    <div style={{ width: '100%', marginBottom: '22px' }}>
      {/* Header */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '10px',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div 
            style={{
              width: '26px',
              height: '26px',
              borderRadius: '6px',
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#161827',
              flexShrink: 0
            }}
          >
            <Compass size={15} />
          </div>
          <div>
            <h2 
              style={{ 
                fontFamily: "'Outfit', sans-serif", 
                fontSize: 'clamp(1.1rem, 3.5vw, 1.25rem)', 
                fontWeight: 900, 
                color: '#FFFFFF',
                margin: 0,
                letterSpacing: '-0.2px'
              }}
            >
              Progression Journey
            </h2>
          </div>
        </div>

        {/* View Switcher Pill */}
        <div style={{ display: 'flex', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px', padding: '2px' }}>
          <button
            onClick={() => setFilterMode('all')}
            style={{
              background: filterMode === 'all' ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' : 'none',
              color: filterMode === 'all' ? '#161827' : '#94A3B8',
              border: 'none',
              borderRadius: '10px',
              padding: '4px 10px',
              fontSize: '0.72rem',
              fontWeight: 800,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            All 8 Ranks
          </button>
          <button
            onClick={() => setFilterMode('focus')}
            style={{
              background: filterMode === 'focus' ? 'linear-gradient(135deg, #A855F7 0%, #7E22CE 100%)' : 'none',
              color: filterMode === 'focus' ? '#FFFFFF' : '#94A3B8',
              border: 'none',
              borderRadius: '10px',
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

      {/* Sleek Journey Track */}
      <div 
        style={{
          position: 'relative',
          background: 'linear-gradient(180deg, rgba(20, 25, 46, 0.85) 0%, rgba(14, 18, 34, 0.95) 100%)',
          border: '1px solid rgba(255, 255, 255, 0.09)',
          borderRadius: '22px',
          padding: '16px 14px',
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)'
        }}
      >
        {/* Luminous Circuit Rail behind tier cards */}
        <div 
          style={{
            position: 'absolute',
            top: '50%',
            left: '20px',
            right: '20px',
            height: '2px',
            background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.5) 0%, rgba(245, 158, 11, 0.7) 55%, rgba(168, 85, 247, 0.4) 80%, rgba(255, 255, 255, 0.06) 100%)',
            zIndex: 0,
            pointerEvents: 'none'
          }}
        />

        <div 
          style={{
            display: 'flex',
            gap: '10px',
            overflowX: 'auto',
            paddingBottom: '6px',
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
                ? '1px solid rgba(56, 189, 248, 0.4)'
                : isCompleted
                  ? '1px solid rgba(16, 185, 129, 0.3)'
                  : '1px solid rgba(255, 255, 255, 0.06)';

            const xpDisplay = lvl.minXP !== undefined ? lvl.minXP.toLocaleString() : '0';

            return (
              <div
                key={lvl.level}
                onClick={() => setSelectedLevel(lvl)}
                style={{
                  flex: '0 0 138px',
                  scrollSnapAlign: 'start',
                  background: isCurrent 
                    ? 'linear-gradient(145deg, rgba(32, 40, 70, 0.95) 0%, rgba(18, 22, 42, 0.95) 100%)'
                    : isNext
                      ? 'linear-gradient(145deg, rgba(22, 30, 56, 0.7) 0%, rgba(14, 18, 34, 0.85) 100%)'
                      : 'rgba(20, 24, 42, 0.55)',
                  border: cardBorder,
                  borderRadius: '16px',
                  padding: '10px 8px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: isCurrent ? '0 6px 20px rgba(245, 158, 11, 0.3)' : 'none',
                  opacity: isLocked ? 0.65 : 1
                }}
              >
                {/* Status Tag */}
                <div style={{ marginBottom: '6px' }}>
                  {isCurrent && (
                    <span 
                      style={{
                        background: 'linear-gradient(90deg, #F59E0B, #FDE047)',
                        color: '#161827',
                        fontSize: '0.6rem',
                        fontWeight: 900,
                        padding: '2px 6px',
                        borderRadius: '6px',
                        letterSpacing: '0.4px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      <MapPin size={9} fill="#161827" /> ACTIVE
                    </span>
                  )}

                  {isCompleted && (
                    <span 
                      style={{
                        background: 'rgba(16, 185, 129, 0.15)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        color: '#34D399',
                        fontSize: '0.6rem',
                        fontWeight: 800,
                        padding: '2px 5px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      <Check size={9} strokeWidth={3} /> DONE
                    </span>
                  )}

                  {isNext && (
                    <span 
                      style={{
                        background: 'rgba(56, 189, 248, 0.15)',
                        border: '1px solid rgba(56, 189, 248, 0.35)',
                        color: '#38BDF8',
                        fontSize: '0.6rem',
                        fontWeight: 800,
                        padding: '2px 5px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      <Sparkles size={9} /> NEXT
                    </span>
                  )}

                  {isLocked && (
                    <span 
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        color: '#64748B',
                        fontSize: '0.6rem',
                        fontWeight: 700,
                        padding: '2px 5px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      <Lock size={8} /> LOCKED
                    </span>
                  )}
                </div>

                {/* Badge Icon */}
                <div style={{ margin: '4px 0 6px', transform: 'scale(0.85)' }}>
                  <LevelBadge level={lvl.level} size="small" animated={isCurrent} />
                </div>

                {/* Rank Title & XP */}
                <span 
                  style={{ 
                    fontFamily: "'Outfit', sans-serif", 
                    fontSize: '0.78rem', 
                    fontWeight: 800, 
                    color: isCurrent ? '#FFFFFF' : '#CBD5E1', 
                    textAlign: 'center',
                    lineHeight: 1.2
                  }}
                >
                  {lvl.name || lvl.title}
                </span>

                <span style={{ fontSize: '0.68rem', color: isCurrent ? '#FBBF24' : '#64748B', marginTop: '2px' }}>
                  {xpDisplay} XP
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Level Inspection Modal */}
      {selectedLevel && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(9, 11, 20, 0.88)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
          onClick={() => setSelectedLevel(null)}
        >
          <div 
            style={{
              width: '100%',
              maxWidth: '380px',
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
                width: '30px',
                height: '30px',
                color: '#94A3B8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              aria-label="Close"
            >
              <X size={15} />
            </button>

            <div style={{ margin: '6px 0 10px', transform: 'scale(0.95)' }}>
              <LevelBadge level={selectedLevel.level} size="default" animated={true} />
            </div>

            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.35rem', fontWeight: 900, color: '#FFFFFF', margin: '4px 0 2px' }}>
              {selectedLevel.name || selectedLevel.title}
            </h3>
            <span style={{ fontSize: '0.8rem', color: getLevelColor(selectedLevel.level), fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Level {String(selectedLevel.level).padStart(2, '0')} • {(selectedLevel.minXP ?? 0).toLocaleString()} XP
            </span>

            <p style={{ color: '#94A3B8', fontSize: '0.82rem', margin: '10px 0 14px', lineHeight: 1.4 }}>
              {selectedLevel.description || 'Ascend through the VELOOP ranks to unlock premium benefits.'}
            </p>

            {/* Perks list */}
            {Array.isArray(selectedLevel.perks) && (
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px', textAlign: 'left' }}>
                {selectedLevel.perks.map((p, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '0.76rem', color: '#CBD5E1' }}>
                    <CheckCircle2 size={13} color="#10B981" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Rewards Card */}
            <div 
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '14px',
                padding: '12px',
                marginBottom: '16px',
                textAlign: 'left'
              }}
            >
              <div style={{ fontSize: '0.7rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>
                Tier Rewards
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FDE68A', fontWeight: 800, fontSize: '0.85rem' }}>
                <VECoin size={18} />
                <span>{selectedLevel.reward?.text || 'Platform Rewards'}</span>
              </div>
            </div>

            <button 
              onClick={() => setSelectedLevel(null)}
              style={{
                width: '100%',
                background: 'var(--gold-sheen)',
                color: '#161827',
                fontFamily: "'Outfit', sans-serif",
                fontSize: '0.9rem',
                fontWeight: 900,
                border: 'none',
                borderRadius: '9999px',
                padding: '10px',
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
