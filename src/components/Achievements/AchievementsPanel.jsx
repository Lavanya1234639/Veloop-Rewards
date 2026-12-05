import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { achievementBadges } from '../../data/levelData';
import {
  Trophy,
  Zap,
  CheckCircle2,
  Flame,
  Users,
  Target,
  Brain,
  Gauge,
  Sparkles,
  Crown,
  Gem,
  Gift,
  Shield,
  Coins,
  Star,
  Award,
  Lock
} from 'lucide-react';

const RARITY_STYLES = {
  Common: {
    border: 'rgba(148, 163, 184, 0.35)',
    bg: 'rgba(148, 163, 184, 0.14)',
    text: '#CBD5E1',
    glow: 'rgba(148, 163, 184, 0.2)'
  },
  Rare: {
    border: 'rgba(56, 189, 248, 0.45)',
    bg: 'rgba(56, 189, 248, 0.16)',
    text: '#7DD3FC',
    glow: 'rgba(56, 189, 248, 0.25)'
  },
  Epic: {
    border: 'rgba(168, 85, 247, 0.5)',
    bg: 'rgba(168, 85, 247, 0.18)',
    text: '#E9D5FF',
    glow: 'rgba(168, 85, 247, 0.3)'
  },
  Legendary: {
    border: 'rgba(245, 158, 11, 0.6)',
    bg: 'rgba(245, 158, 11, 0.18)',
    text: '#FDE68A',
    glow: 'rgba(245, 158, 11, 0.35)'
  }
};

const BADGE_ICONS = {
  trophy: Trophy,
  zap: Zap,
  check: CheckCircle2,
  flame: Flame,
  users: Users,
  target: Target,
  brain: Brain,
  gauge: Gauge,
  sparkles: Sparkles,
  crown: Crown,
  gem: Gem,
  gift: Gift,
  shield: Shield,
  coins: Coins,
  star: Star,
  award: Award
};

const getProgressRatio = (badge, userData, unlockedCount, claimedCount) => {
  switch (badge.metric) {
    case 'gamesPlayed':
      return Math.min(1, (userData.gamesPlayed || 0) / badge.target);
    case 'currentXP':
      return Math.min(1, (userData.currentXP || 0) / badge.target);
    case 'dailyTasksCompleted':
      return Math.min(1, (userData.dailyTasksCompleted || 0) / badge.target);
    case 'streakDays':
      return Math.min(1, (userData.streakDays || 0) / badge.target);
    case 'referralsCount':
      return Math.min(1, (userData.referralsCount || 0) / badge.target);
    case 'bestMemoryMovesInv':
      return (userData.bestMemoryMoves || 99) <= badge.target ? 1 : Math.min(0.85, badge.target / Math.max(1, userData.bestMemoryMoves || 30));
    case 'bestReactionMsInv':
      return (userData.bestReactionMs || 999) <= badge.target ? 1 : Math.min(0.85, badge.target / Math.max(1, userData.bestReactionMs || 400));
    case 'maxComboReached':
      return Math.min(1, (userData.maxComboReached || 0) / badge.target);
    case 'highScoreXPGame':
      return Math.min(1, (userData.highScoreXPGame || 0) / badge.target);
    case 'gemsBalance':
      return Math.min(1, (userData.gemsBalance || 0) / badge.target);
    case 'claimedRewardsCount':
      return Math.min(1, claimedCount / badge.target);
    case 'currentLevel':
      return Math.min(1, (userData.currentLevel || 1) / badge.target);
    case 'veBalance':
      return Math.min(1, (userData.veBalance || 0) / badge.target);
    case 'unlockedBadgesCount':
      return Math.min(1, unlockedCount / badge.target);
    default:
      return 0;
  }
};

export const AchievementsPanel = ({ userData, unlockedBadgeIds = [], claimedRewardsCount = 0 }) => {
  const [filter, setFilter] = useState('all');

  const filtered = achievementBadges.filter((b) => {
    const isUnlocked = unlockedBadgeIds.includes(b.id);
    if (filter === 'unlocked') return isUnlocked;
    if (filter === 'locked') return !isUnlocked;
    if (['Common', 'Rare', 'Epic', 'Legendary'].includes(filter)) return b.rarity === filter;
    return true;
  });

  return (
    <section aria-label="Achievement Badges" className="section-spacer">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#161827',
              boxShadow: '0 4px 12px rgba(245, 158, 11, 0.35)'
            }}
          >
            <Award size={18} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.18rem, 3.6vw, 1.45rem)', fontWeight: 900, margin: 0 }}>
                Achievement Vault
              </h2>
              <span className="tabular-nums" style={{ fontSize: '0.72rem', fontWeight: 800, color: '#FDE68A', background: 'rgba(245, 158, 11, 0.16)', border: '1px solid rgba(245, 158, 11, 0.34)', padding: '2px 9px', borderRadius: '999px' }}>
                {unlockedBadgeIds.length} / {achievementBadges.length} Unlocked
              </span>
            </div>
            <p style={{ color: '#94A3B8', fontSize: '0.78rem', margin: '2px 0 0' }}>
              Collectible prestige seals unlocked automatically through skill, streaks, and progression.
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['all', 'unlocked', 'locked', 'Common', 'Rare', 'Epic', 'Legendary'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? 'rgba(245, 158, 11, 0.22)' : 'rgba(255, 255, 255, 0.05)',
                border: filter === f ? '1px solid rgba(245, 158, 11, 0.6)' : '1px solid rgba(255, 255, 255, 0.1)',
                color: filter === f ? '#FDE68A' : '#94A3B8',
                fontSize: '0.72rem',
                fontWeight: 800,
                padding: '5px 11px',
                borderRadius: '10px',
                cursor: 'pointer',
                textTransform: 'capitalize'
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Badge Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: '12px' }}>
        {filtered.map((badge, idx) => {
          const isUnlocked = unlockedBadgeIds.includes(badge.id);
          const style = RARITY_STYLES[badge.rarity] || RARITY_STYLES.Common;
          const IconComp = BADGE_ICONS[badge.iconKey] || Award;
          const pct = Math.round(
            (isUnlocked ? 1 : getProgressRatio(badge, userData, unlockedBadgeIds.length, claimedRewardsCount)) * 100
          );

          return (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.35) }}
              whileHover={{ y: -3 }}
              className="hud-frame-card"
              style={{
                background: isUnlocked
                  ? 'linear-gradient(150deg, rgba(31, 36, 68, 0.92) 0%, rgba(18, 21, 38, 0.98) 100%)'
                  : 'rgba(20, 23, 41, 0.72)',
                border: `1px solid ${isUnlocked ? style.border : 'rgba(255,255,255,0.08)'}`,
                borderRadius: '20px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
                boxShadow: isUnlocked ? `0 10px 26px ${style.glow}` : 'none',
                opacity: isUnlocked ? 1 : 0.78
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  {/* 3D Crest Emblem */}
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '15px',
                      background: isUnlocked
                        ? `linear-gradient(135deg, ${style.bg}, rgba(15,17,29,0.9))`
                        : 'rgba(255,255,255,0.04)',
                      border: `1.5px solid ${isUnlocked ? style.border : 'rgba(255,255,255,0.12)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isUnlocked ? style.text : '#64748B',
                      boxShadow: isUnlocked ? `inset 0 1px 0 rgba(255,255,255,0.2), 0 0 16px ${style.glow}` : 'none',
                      flexShrink: 0,
                      position: 'relative'
                    }}
                  >
                    <IconComp size={23} />
                    {!isUnlocked && (
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '-4px',
                          right: '-4px',
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: '#161827',
                          border: '1px solid rgba(255,255,255,0.16)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Lock size={10} color="#94A3B8" />
                      </div>
                    )}
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontSize: '0.62rem',
                          fontWeight: 900,
                          color: style.text,
                          background: style.bg,
                          border: `1px solid ${style.border}`,
                          padding: '1px 7px',
                          borderRadius: '6px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.4px'
                        }}
                      >
                        {badge.rarity}
                      </span>
                      <span style={{ fontSize: '0.66rem', fontWeight: 800, color: '#C084FC' }}>
                        +{badge.xpBonus} XP
                      </span>
                    </div>
                    <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.96rem', fontWeight: 800, color: '#FFFFFF', margin: '4px 0 0' }}>
                      {badge.name}
                    </h3>
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '0.76rem', color: '#94A3B8', margin: 0, lineHeight: 1.45 }}>
                {badge.description}
              </p>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px', fontSize: '0.69rem' }}>
                  <span style={{ color: isUnlocked ? '#34D399' : '#CBD5E1', fontWeight: 700 }}>
                    {isUnlocked ? '✓ Unlocked' : badge.conditionLabel}
                  </span>
                  <span className="tabular-nums" style={{ color: isUnlocked ? '#34D399' : '#94A3B8', fontWeight: 800 }}>
                    {pct}%
                  </span>
                </div>
                <div style={{ width: '100%', height: '5px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${pct}%`,
                      height: '100%',
                      borderRadius: '999px',
                      background: isUnlocked
                        ? 'linear-gradient(90deg, #10B981, #34D399)'
                        : `linear-gradient(90deg, ${style.text}, rgba(255,255,255,0.4))`,
                      transition: 'width 0.5s ease'
                    }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default AchievementsPanel;
