import React, { useState, useMemo } from 'react';
import { leaderboardData, avatarOptions } from '../../data/levelData';
import { Trophy, Flame, Crown } from 'lucide-react';

export const LeaderboardPanel = ({ userData }) => {
  const [period, setPeriod] = useState('global');

  const rankedList = useMemo(() => {
    const base = leaderboardData[period] || leaderboardData.global;
    const userXPForPeriod =
      period === 'global'
        ? userData.currentXP
        : period === 'weekly'
          ? Math.max(userData.todayXPEarned, 1140 + (userData.todayXPEarned - 215))
          : Math.max(userData.todayXPEarned, 3420 + (userData.todayXPEarned - 215));

    const currentUserRow = {
      id: 'current-user',
      username: userData.name || 'VeLooper',
      level: userData.currentLevel,
      tierName: userData.currentTierName || 'Platinum Champion',
      xp: userXPForPeriod,
      streak: userData.streakDays || 7,
      avatar: userData.avatarId || 'cyber-falcon',
      isCurrentUser: true
    };

    return [...base, currentUserRow]
      .sort((a, b) => b.xp - a.xp)
      .map((entry, idx) => ({ ...entry, rank: idx + 1 }));
  }, [period, userData]);

  const currentUserEntry = rankedList.find((r) => r.isCurrentUser);
  const top3 = rankedList.slice(0, 3);
  const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean);

  const getAvatarGlyph = (avatarId) => {
    const found = avatarOptions.find((a) => a.id === avatarId);
    return found ? found.glyph : '⚡';
  };

  return (
    <section aria-label="Leaderboard" className="section-spacer">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
          <Trophy size={22} color="#38BDF8" />
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.18rem, 3.6vw, 1.45rem)', fontWeight: 900, margin: 0 }}>
            Leaderboard
          </h2>
        </div>

        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '999px', padding: '3px', gap: '4px' }}>
          {[
            { id: 'global', label: 'Global' },
            { id: 'weekly', label: 'Weekly' },
            { id: 'monthly', label: 'Monthly' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setPeriod(tab.id)}
              style={{
                background: period === tab.id ? 'linear-gradient(135deg, #F59E0B, #D97706)' : 'none',
                color: period === tab.id ? '#161827' : '#94A3B8',
                border: 'none',
                borderRadius: '999px',
                padding: '5px 13px',
                fontSize: '0.74rem',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top-3 Visual Esports Podium */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px', alignItems: 'end', marginBottom: '20px' }}>
        {podiumOrder.map((player) => {
          const isFirst = player.rank === 1;
          const accent = player.rank === 1 ? '#FBBF24' : player.rank === 2 ? '#CBD5E1' : '#FB923C';
          return (
            <div
              key={player.id}
              style={{
                background: isFirst
                  ? 'linear-gradient(180deg, rgba(245,158,11,0.2) 0%, rgba(20,23,41,0.95) 100%)'
                  : 'linear-gradient(180deg, rgba(30,35,62,0.75) 0%, rgba(16,19,34,0.95) 100%)',
                border: `1px solid ${isFirst ? 'rgba(245,158,11,0.5)' : 'rgba(255,255,255,0.09)'}`,
                borderRadius: '20px',
                padding: isFirst ? '18px 8px 16px' : '14px 8px 12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '6px'
              }}
            >
              {isFirst && <Crown size={18} color="#FBBF24" />}
              <div
                style={{
                  width: isFirst ? '52px' : '42px',
                  height: isFirst ? '52px' : '42px',
                  borderRadius: '15px',
                  background: 'rgba(255,255,255,0.08)',
                  border: `2px solid ${accent}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isFirst ? '1.4rem' : '1.15rem'
                }}
              >
                {getAvatarGlyph(player.avatar)}
              </div>
              <div style={{ fontSize: '0.68rem', fontWeight: 900, color: accent }}>#{player.rank}</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '0.82rem', color: '#FFFFFF', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {player.username}
              </div>
              <div className="tabular-nums" style={{ fontSize: '0.74rem', fontWeight: 900, color: accent }}>
                {player.xp.toLocaleString()} XP
              </div>
            </div>
          );
        })}
      </div>

      {/* Current User Highlight */}
      {currentUserEntry && (
        <div
          style={{
            background: 'rgba(245, 158, 11, 0.12)',
            border: '1px solid rgba(245, 158, 11, 0.42)',
            borderRadius: '16px',
            padding: '11px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '14px'
          }}
        >
          <span style={{ fontWeight: 800, fontSize: '0.86rem', color: '#FFFFFF' }}>
            Your Rank: <strong style={{ color: '#FBBF24' }}>#{currentUserEntry.rank}</strong> ({currentUserEntry.username})
          </span>
          <span className="tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, color: '#FDE68A' }}>
            {currentUserEntry.xp.toLocaleString()} XP
          </span>
        </div>
      )}

      {/* Clean Borderless Standings Rows */}
      <div
        style={{
          background: 'rgba(20, 23, 41, 0.78)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '22px',
          padding: '8px 14px'
        }}
      >
        {rankedList.map((player, idx) => (
          <div
            key={player.id}
            style={{
              padding: '11px 4px',
              borderBottom: idx < rankedList.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
              <span className="tabular-nums" style={{ width: '28px', fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: '0.84rem', color: player.isCurrentUser ? '#FBBF24' : '#94A3B8' }}>
                #{player.rank}
              </span>
              <span style={{ fontSize: '1.05rem' }}>{getAvatarGlyph(player.avatar)}</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '0.88rem', color: player.isCurrentUser ? '#FDE68A' : '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '150px' }}>
                  {player.username}
                </div>
                <div style={{ fontSize: '0.68rem', color: '#64748B' }}>
                  Lvl {String(player.level).padStart(2, '0')} • {player.tierName}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
              <span className="hide-on-mobile" style={{ fontSize: '0.72rem', color: '#FB923C', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                <Flame size={12} /> {player.streak}d
              </span>
              <span className="tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: '0.9rem', color: player.isCurrentUser ? '#FDE68A' : '#E2E8F0' }}>
                {player.xp.toLocaleString()} XP
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LeaderboardPanel;
