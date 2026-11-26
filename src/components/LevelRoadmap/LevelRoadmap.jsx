import React, { useState } from 'react';
import { LevelBadge } from '../Badges/LevelBadge';
import { VECoin } from '../Badges/VECoin';
import { 
  Check, 
  Lock, 
  Sparkles, 
  MapPin, 
  Compass, 
  ShieldCheck, 
  X 
} from 'lucide-react';

export const LevelRoadmap = ({ levels = [], currentLevel = 5 }) => {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [filterMode, setFilterMode] = useState('all');

  const displayedLevels = filterMode === 'focus' 
    ? levels.filter(l => l.level >= currentLevel - 1 && l.level <= currentLevel + 2)
    : levels;

  return (
    <div style={{ width: '100%', marginBottom: '24px' }}>
      {/* Header */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '12px',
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
              color: '#161827'
            }}
          >
            <Compass size={15} />
          </div>
          <div>
            <h2 
              style={{ 
                fontFamily: "'Outfit', sans-serif", 
                fontSize: '1.2rem', 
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
              padding: '4px 12px',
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
              padding: '4px 12px',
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
          background: 'rgba(18, 22, 38, 0.75)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '20px',
          padding: '16px 14px',
          overflow: 'hidden',
          boxShadow: '0 8px 24px rgba(0,0,0,0.3)'
        }}
      >
        <div 
          style={{
            display: 'flex',
            gap: '12px',
            overflowX: 'auto',
            paddingBottom: '6px',
            scrollbarWidth: 'thin'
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

            return (
              <div
                key={lvl.level}
                onClick={() => setSelectedLevel(lvl)}
                style={{
                  flex: '0 0 155px',
                  background: isCurrent 
                    ? 'linear-gradient(145deg, rgba(32, 40, 70, 0.95) 0%, rgba(18, 22, 42, 0.95) 100%)'
                    : isNext
                      ? 'linear-gradient(145deg, rgba(22, 30, 56, 0.7) 0%, rgba(14, 18, 34, 0.85) 100%)'
                      : 'rgba(20, 24, 42, 0.55)',
                  border: cardBorder,
                  borderRadius: '16px',
                  padding: '12px 10px',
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
                <div style={{ marginBottom: '8px' }}>
                  {isCurrent && (
                    <span 
                      style={{
                        background: 'linear-gradient(90deg, #F59E0B, #FDE047)',
                        color: '#161827',
                        fontSize: '0.62rem',
                        fontWeight: 900,
                        padding: '2px 7px',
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
                        fontSize: '0.62rem',
                        fontWeight: 800,
                        padding: '2px 6px',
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
                        fontSize: '0.62rem',
                        fontWeight: 800,
                        padding: '2px 6px',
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
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        color: '#64748B',
                        fontSize: '0.62rem',
                        fontWeight: 700,
                        padding: '2px 6px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      <Lock size={9} /> LOCKED
                    </span>
                  )}
                </div>

                {/* Badge Icon */}
                <div style={{ marginBottom: '6px' }}>
                  <LevelBadge 
                    level={lvl.level} 
                    size="small" 
                    showGlow={isCurrent}
                  />
                </div>

                {/* Title */}
                <h4 
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    color: isCurrent ? '#FEF08A' : '#FFFFFF',
                    textAlign: 'center',
                    margin: '0 0 2px',
                    lineHeight: 1.2
                  }}
                >
                  {lvl.name}
                </h4>

                <span style={{ fontSize: '0.7rem', color: '#94A3B8', marginBottom: '8px' }}>
                  {lvl.minXP.toLocaleString()} XP
                </span>

                {/* Reward Pill */}
                <div 
                  style={{
                    width: '100%',
                    background: 'rgba(255, 255, 255, 0.04)',
                    borderRadius: '8px',
                    padding: '4px 6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: isCompleted ? '#34D399' : '#FDE68A'
                  }}
                >
                  <VECoin size={12} glow={false} />
                  <span>{lvl.reward?.text}</span>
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
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(9, 11, 20, 0.88)',
            backdropFilter: 'blur(12px)',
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
              maxWidth: '400px',
              backgroundColor: '#161827',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '24px',
              padding: '24px',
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
                top: '16px',
                right: '16px',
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
            >
              <X size={15} />
            </button>

            <div style={{ margin: '6px 0 12px' }}>
              <LevelBadge 
                level={selectedLevel.level} 
                size="large" 
                showGlow={true}
              />
            </div>

            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#FBBF24', letterSpacing: '1px', textTransform: 'uppercase' }}>
              LEVEL {String(selectedLevel.level).padStart(2, '0')} SPECIFICATION
            </span>

            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.45rem', fontWeight: 900, color: '#FFFFFF', margin: '4px 0 6px' }}>
              {selectedLevel.name}
            </h3>

            <p style={{ color: '#94A3B8', fontSize: '0.84rem', lineHeight: 1.4, margin: '0 0 16px', maxWidth: '320px' }}>
              {selectedLevel.description}
            </p>

            <div 
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '14px',
                padding: '14px',
                marginBottom: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                <span style={{ color: '#94A3B8' }}>XP Threshold:</span>
                <strong style={{ color: '#FFFFFF' }}>{selectedLevel.minXP.toLocaleString()} XP</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                <span style={{ color: '#94A3B8' }}>Milestone Reward:</span>
                <strong style={{ color: '#FDE68A' }}>{selectedLevel.reward?.text}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                <span style={{ color: '#94A3B8' }}>Your Status:</span>
                <strong style={{ 
                  color: selectedLevel.level < currentLevel ? '#34D399' : selectedLevel.level === currentLevel ? '#F59E0B' : '#38BDF8' 
                }}>
                  {selectedLevel.level < currentLevel ? '✓ Completed' : selectedLevel.level === currentLevel ? '★ Current Rank' : '🔒 Upcoming'}
                </strong>
              </div>
            </div>

            <button 
              onClick={() => setSelectedLevel(null)}
              style={{
                width: '100%',
                background: 'var(--gold-sheen)',
                color: '#161827',
                fontFamily: "'Outfit', sans-serif",
                fontSize: '0.92rem',
                fontWeight: 900,
                border: 'none',
                borderRadius: '9999px',
                padding: '11px',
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
