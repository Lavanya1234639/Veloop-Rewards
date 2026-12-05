import React, { useState, useMemo } from 'react';
import { leaderboardData, avatarOptions } from '../../data/levelData';
import { Trophy, Flame, Crown, Medal } from 'lucide-react';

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

  const getAvatarGlyph = (avatarId) => {
    const found = avatarOptions.find((a) => a.id === avatarId);
    return found ? found.glyph : '⚡';
  };

  return (
    <section aria-label="Leaderboard" className="section-spacer">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #38BDF8 0%, #0284C7 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0F172A',
              boxShadow: '0 4px 12px rgba(56, 189, 248, 0.35)'
            }}
          >
            <Trophy size={18} />
          </div>
          <div>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.18rem, 3.6vw, 1.45rem)', fontWeight: 900, margin: 0 }}>
              VELOOP Rankings
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '0.78rem', margin: '2px 0 0' }}>
              Live standings updated automatically as you earn XP.
            </p>
          </div>
        </div>

        {/* Global / Weekly / Monthly Switcher */}
        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '3px', gap: '4px' }}>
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
                borderRadius: '9px',
                padding: '5px 12px',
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

      {/* Current User Rank Highlight Banner */}
      {currentUserEntry && (
        <div
          style={{
            background: 'linear-gradient(90deg, rgba(245, 158, 11, 0.14) 0%, rgba(168, 85, 247, 0.14) 100%)',
            border: '1px solid rgba(245, 158, 11, 0.42)',
            borderRadius: '18px',
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.3rem', fontWeight: 900, color: '#FBBF24' }}>
              #{currentUserEntry.rank}
            </div>
            <div>
              <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.92rem' }}>
                Your {period.charAt(0).toUpperCase() + period.slice(1)} Position ({currentUserEntry.username})
              </div>
              <div style={{ fontSize: '0.74rem', color: '#CBD5E1' }}>
                Level {String(currentUserEntry.level).padStart(2, '0')} • {currentUserEntry.tierName}
              </div>
            </div>
          </div>

          <div className="tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.1rem', fontWeight: 900, color: '#FDE68A' }}>
            {currentUserEntry.xp.toLocaleString()} XP
          </div>
        </div>
      )}

      {/* Standings List */}
      <div
        style={{
          background: 'linear-gradient(160deg, rgba(27, 31, 51, 0.88) 0%, rgba(16, 19, 34, 0.98) 100%)',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: '22px',
          padding: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}
      >
        {rankedList.map((player) => {
          const isTop3 = player.rank <= 3;
          const rankColors = { 1: '#FBBF24', 2: '#E2E8F0', 3: '#FB923C' };
          return (
            <div
              key={player.id}
              style={{
                background: player.isCurrentUser
                  ? 'linear-gradient(90deg, rgba(245, 158, 11, 0.16) 0%, rgba(30, 35, 62, 0.95) 100%)'
                  : 'rgba(18, 21, 38, 0.72)',
                border: player.isCurrentUser
                  ? '1px solid rgba(245, 158, 11, 0.55)'
                  : '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '14px',
                padding: '11px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                <div
                  className="tabular-nums"
                  style={{
                    width: '30px',
                    textAlign: 'center',
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 900,
                    fontSize: isTop3 ? '1rem' : '0.86rem',
                    color: isTop3 ? rankColors[player.rank] : '#94A3B8',
                    flexShrink: 0
                  }}
                >
                  {player.rank === 1 ? <Crown size={18} color="#FBBF24" /> : player.rank <= 3 ? <Medal size={17} color={rankColors[player.rank]} /> : `#${player.rank}`}
                </div>

                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '11px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.05rem',
                    flexShrink: 0
                  }}
                >
                  {getAvatarGlyph(player.avatar)}
                </div>

                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '0.9rem', color: '#FFFFFF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '140px' }}>
                      {player.username}
                    </span>
                    {player.isCurrentUser && (
                      <span style={{ fontSize: '0.6rem', fontWeight: 900, color: '#161827', background: '#FBBF24', padding: '1px 6px', borderRadius: '5px' }}>
                        YOU
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>
                    Level {String(player.level).padStart(2, '0')} • {player.tierName}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                <span className="hide-on-mobile" style={{ fontSize: '0.72rem', color: '#FB923C', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                  <Flame size={12} /> {player.streak}d
                </span>
                <span className="tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: '0.94rem', color: player.isCurrentUser ? '#FDE68A' : '#E2E8F0' }}>
                  {player.xp.toLocaleString()} XP
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default LeaderboardPanel;
