import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { achievementBadges } from '../../data/levelData';
import { AchievementEmblem } from '../Badges/AchievementEmblem';
import { Award } from 'lucide-react';

const RARITY_COLORS = {
  Common: '#94A3B8',
  Rare: '#38BDF8',
  Epic: '#C084FC',
  Legendary: '#FBBF24'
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Award size={22} color="#FBBF24" />
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.2rem, 3.6vw, 1.45rem)', fontWeight: 900, margin: 0 }}>
            Achievements
          </h2>
          <span className="tabular-nums" style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FDE68A' }}>
            {unlockedBadgeIds.length} / {achievementBadges.length}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['all', 'unlocked', 'locked', 'Rare', 'Epic', 'Legendary'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                border: filter === f ? '1px solid rgba(245, 158, 11, 0.5)' : '1px solid rgba(255, 255, 255, 0.08)',
                color: filter === f ? '#FDE68A' : '#94A3B8',
                fontSize: '0.72rem',
                fontWeight: 800,
                padding: '5px 11px',
                borderRadius: '999px',
                cursor: 'pointer',
                textTransform: 'capitalize'
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))', gap: '12px' }}>
        {filtered.map((badge, idx) => {
          const isUnlocked = unlockedBadgeIds.includes(badge.id);
          const color = RARITY_COLORS[badge.rarity] || '#94A3B8';
          const pct = Math.round(
            (isUnlocked ? 1 : getProgressRatio(badge, userData, unlockedBadgeIds.length, claimedRewardsCount)) * 100
          );

          return (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: Math.min(idx * 0.025, 0.25) }}
              whileHover={{ y: -3 }}
              style={{
                background: isUnlocked
                  ? 'linear-gradient(155deg, rgba(28, 33, 60, 0.88) 0%, rgba(18, 21, 38, 0.96) 100%)'
                  : 'rgba(20, 23, 41, 0.65)',
                border: `1px solid ${isUnlocked ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: '20px',
                padding: '16px 14px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '10px',
                opacity: isUnlocked ? 1 : 0.72
              }}
            >
              <AchievementEmblem rarity={badge.rarity} iconKey={badge.iconKey} unlocked={isUnlocked} size={62} />

              <div>
                <div style={{ fontSize: '0.62rem', fontWeight: 900, color, textTransform: 'uppercase', letterSpacing: '0.7px' }}>
                  {badge.rarity} • +{badge.xpBonus} XP
                </div>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.96rem', fontWeight: 800, color: '#FFFFFF', margin: '3px 0 2px' }}>
                  {badge.name}
                </h3>
                <div style={{ fontSize: '0.72rem', color: isUnlocked ? '#34D399' : '#94A3B8', fontWeight: 600 }}>
                  {isUnlocked ? 'Unlocked' : badge.conditionLabel}
                </div>
              </div>

              <div style={{ width: '100%', height: '4px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    borderRadius: '999px',
                    background: isUnlocked ? '#10B981' : color,
                    transition: 'width 0.5s ease'
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default AchievementsPanel;
