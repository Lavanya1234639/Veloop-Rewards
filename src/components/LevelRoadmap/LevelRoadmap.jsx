import React, { useState } from 'react';
import { LevelBadge } from '../Badges/LevelBadge';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { 
  Check, 
  Lock, 
  Sparkles, 
  MapPin, 
  ChevronRight, 
  Award, 
  ShieldCheck, 
  Zap, 
  X,
  Compass
} from 'lucide-react';

export const LevelRoadmap = ({ levels = [], currentLevel = 5, onSelectLevel }) => {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'focus'

  const displayedLevels = filterMode === 'focus' 
    ? levels.filter(l => l.level >= currentLevel - 1 && l.level <= currentLevel + 2)
    : levels;

  return (
    <div style={{ width: '100%', marginBottom: '28px' }}>
      {/* Roadmap Section Header */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-end', 
          marginBottom: '16px',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <div 
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#161827'
              }}
            >
              <Compass size={16} />
            </div>
            <h2 
              style={{ 
                fontFamily: "'Outfit', sans-serif", 
                fontSize: '1.35rem', 
                fontWeight: 900, 
                color: '#FFFFFF',
                margin: 0,
                letterSpacing: '0.3px'
              }}
            >
              Progression Journey
            </h2>
          </div>
          <p style={{ color: '#94A3B8', fontSize: '0.85rem', margin: 0 }}>
            Ascend through 8 unique ranks from Rookie Loop to the legendary Apex tier.
          </p>
        </div>

        {/* View Switcher Pill */}
        <div style={{ display: 'flex', background: 'rgba(255, 255, 255, 0.06)', borderRadius: '14px', padding: '3px' }}>
          <button
            onClick={() => setFilterMode('all')}
            style={{
              background: filterMode === 'all' ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' : 'none',
              color: filterMode === 'all' ? '#161827' : '#94A3B8',
              border: 'none',
              borderRadius: '11px',
              padding: '6px 14px',
              fontSize: '0.75rem',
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
              borderRadius: '11px',
              padding: '6px 14px',
              fontSize: '0.75rem',
              fontWeight: 800,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            Current Zone
          </button>
        </div>
      </div>

      {/* Main Illuminated Journey Track */}
      <div 
        style={{
          position: 'relative',
          background: 'radial-gradient(ellipse at 50% 0%, rgba(30, 36, 65, 0.6) 0%, rgba(14, 17, 30, 0.85) 100%)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '24px',
          padding: '24px 18px',
          overflow: 'hidden',
          boxShadow: '0 16px 40px rgba(0,0,0,0.45)'
        }}
      >
        {/* Ambient Top Glow Line */}
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: '20%',
            right: '20%',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #F59E0B, #C084FC, transparent)',
            filter: 'blur(1px)'
          }}
        />

        {/* Scrollable Cards Container */}
        <div 
          style={{
            display: 'flex',
            gap: '16px',
            overflowX: 'auto',
            paddingBottom: '12px',
            paddingTop: '6px',
            position: 'relative',
            scrollbarWidth: 'thin'
          }}
        >
          {displayedLevels.map((lvl, index) => {
            const isCurrent = lvl.level === currentLevel;
            const isCompleted = lvl.level < currentLevel;
            const isNext = lvl.level === currentLevel + 1;
            const isLocked = lvl.level > currentLevel + 1;

            // Border color depending on state
            const cardBorder = isCurrent 
              ? '2px solid #F59E0B'
              : isCompleted
                ? '1px solid rgba(16, 185, 129, 0.4)'
                : isNext
                  ? '1px solid rgba(56, 189, 248, 0.5)'
                  : '1px solid rgba(255, 255, 255, 0.08)';

            return (
              <div
                key={lvl.level}
                onClick={() => setSelectedLevel(lvl)}
                style={{
                  flex: '0 0 185px',
                  background: isCurrent 
                    ? 'linear-gradient(145deg, rgba(38, 46, 80, 0.95) 0%, rgba(20, 24, 48, 0.98) 100%)'
                    : isNext
                      ? 'linear-gradient(145deg, rgba(24, 32, 60, 0.8) 0%, rgba(14, 18, 34, 0.9) 100%)'
                      : 'rgba(20, 24, 44, 0.65)',
                  border: cardBorder,
                  borderRadius: '20px',
                  padding: '18px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
                  boxShadow: isCurrent 
                    ? '0 12px 30px rgba(245, 158, 11, 0.35), inset 0 1px 0 rgba(254, 240, 138, 0.3)' 
                    : isNext
                      ? '0 8px 24px rgba(56, 189, 248, 0.2)'
                      : 'none',
                  opacity: isLocked ? 0.7 : 1,
                  transform: isCurrent ? 'scale(1.02)' : 'none'
                }}
              >
                {/* Active Indicator Top Pulse */}
                {isCurrent && (
                  <div 
                    style={{
                      position: 'absolute',
                      top: '-6px',
                      background: 'linear-gradient(90deg, #F59E0B, #FDE047)',
                      color: '#161827',
                      fontSize: '0.65rem',
                      fontWeight: 900,
                      padding: '2px 10px',
                      borderRadius: '10px',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                      boxShadow: '0 0 12px #F59E0B',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <MapPin size={10} fill="#161827" /> ACTIVE RANK
                  </div>
                )}

                {/* Status Pill */}
                <div style={{ marginBottom: '12px', marginTop: isCurrent ? '6px' : '0' }}>
                  {isCompleted && (
                    <span 
                      style={{
                        background: 'rgba(16, 185, 129, 0.15)',
                        border: '1px solid rgba(16, 185, 129, 0.35)',
                        color: '#34D399',
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        padding: '3px 8px',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <Check size={11} strokeWidth={3} /> COMPLETED
                    </span>
                  )}

                  {isNext && (
                    <span 
                      style={{
                        background: 'rgba(56, 189, 248, 0.15)',
                        border: '1px solid rgba(56, 189, 248, 0.4)',
                        color: '#38BDF8',
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        padding: '3px 8px',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <Sparkles size={11} /> NEXT GOAL
                    </span>
                  )}

                  {isLocked && (
                    <span 
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#94A3B8',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        padding: '3px 8px',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <Lock size={10} /> LOCKED
                    </span>
                  )}
                </div>

                {/* The Unique Tier Badge */}
                <div style={{ marginBottom: '10px' }}>
                  <LevelBadge 
                    level={lvl.level} 
                    size="small" 
                    showGlow={isCurrent || isNext} 
                    animated={isCurrent}
                  />
                </div>

                {/* Level Title */}
                <h4 
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: '0.95rem',
                    fontWeight: 800,
                    color: isCurrent ? '#FEF08A' : '#FFFFFF',
                    textAlign: 'center',
                    margin: '0 0 2px',
                    lineHeight: 1.2
                  }}
                >
                  {lvl.name}
                </h4>

                <span style={{ fontSize: '0.72rem', color: '#94A3B8', marginBottom: '12px' }}>
                  {lvl.minXP.toLocaleString()} XP
                </span>

                {/* Milestone Reward Tag */}
                <div 
                  style={{
                    width: '100%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '12px',
                    padding: '6px 8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: isCompleted ? '#34D399' : '#FDE68A'
                  }}
                >
                  <VECoin size={14} glow={false} />
                  <span>{lvl.reward?.text}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3D Tier Inspection Modal */}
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
              maxWidth: '440px',
              backgroundColor: '#161827',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '28px',
              padding: '28px 24px',
              boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedLevel(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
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
            >
              <X size={16} />
            </button>

            {/* Large Badge Display */}
            <div style={{ margin: '8px 0 16px' }}>
              <LevelBadge 
                level={selectedLevel.level} 
                size="large" 
                showGlow={true} 
                animated={true}
              />
            </div>

            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#FBBF24', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
              LEVEL {String(selectedLevel.level).padStart(2, '0')} SPECIFICATION
            </span>

            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.6rem', fontWeight: 900, color: '#FFFFFF', margin: '4px 0 8px' }}>
              {selectedLevel.name}
            </h3>

            <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.5, margin: '0 0 20px', maxWidth: '340px' }}>
              {selectedLevel.description}
            </p>

            {/* Stats Breakdown */}
            <div 
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '16px',
                marginBottom: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span style={{ color: '#94A3B8' }}>XP Threshold:</span>
                <strong style={{ color: '#FFFFFF' }}>{selectedLevel.minXP.toLocaleString()} XP</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span style={{ color: '#94A3B8' }}>Tier Unlock Reward:</span>
                <strong style={{ color: '#FDE68A' }}>{selectedLevel.reward?.text}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span style={{ color: '#94A3B8' }}>Your Status:</span>
                <strong style={{ 
                  color: selectedLevel.level < currentLevel ? '#34D399' : selectedLevel.level === currentLevel ? '#F59E0B' : '#38BDF8' 
                }}>
                  {selectedLevel.level < currentLevel ? '✓ Completed Rank' : selectedLevel.level === currentLevel ? '★ Current Active Rank' : '🔒 Upcoming Milestone'}
                </strong>
              </div>
            </div>

            {/* Perks Included */}
            <div style={{ width: '100%', textAlign: 'left', marginBottom: '22px' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#CBD5E1', letterSpacing: '0.5px', marginBottom: '8px', textTransform: 'uppercase' }}>
                Tier Exclusive Perks
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedLevel.perks?.map((perk, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#E2E8F0' }}>
                    <ShieldCheck size={15} color="#10B981" />
                    <span>{perk}</span>
                  </div>
                ))}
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
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(245, 158, 11, 0.4)'
              }}
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default LevelRoadmap;
