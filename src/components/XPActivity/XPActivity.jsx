import React, { useState } from 'react';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import {
  Users,
  CheckCircle,
  Gamepad2,
  Flame,
  Play,
  Calendar,
  Sparkles,
  ArrowRight,
  Activity
} from 'lucide-react';

export const XPActivity = ({
  activities = [],
  todayXP = 215,
  todayVEs = 35,
  onStartEarning
}) => {
  const [filter, setFilter] = useState('all');

  const filteredActivities = activities.filter((act) => {
    if (filter === 'all') return true;
    if (filter === 'tasks') return act.category === 'Tasks';
    if (filter === 'games') return act.category === 'Games';
    if (filter === 'referrals') return act.category === 'Referral';
    if (filter === 'empty-preview') return false;
    return true;
  });

  const getActivityIcon = (iconName) => {
    switch (iconName) {
      case 'users': return <Users size={16} color="#F59E0B" />;
      case 'check-circle': return <CheckCircle size={16} color="#10B981" />;
      case 'gamepad': return <Gamepad2 size={16} color="#A855F7" />;
      case 'coins': return <VECoin size={18} glow={false} />;
      case 'flame': return <Flame size={16} color="#F97316" />;
      case 'play': return <Play size={16} color="#38BDF8" />;
      default: return <Sparkles size={16} color="#FBBF24" />;
    }
  };

  return (
    <div
      style={{
        width: '100%',
        background: 'linear-gradient(145deg, rgba(27, 31, 51, 0.85) 0%, rgba(17, 19, 34, 0.95) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.09)',
        borderRadius: '24px',
        padding: '18px 16px',
        boxShadow: '0 14px 36px rgba(0,0,0,0.45)'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
          <div
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '9px',
              background: 'linear-gradient(135deg, #A855F7 0%, #7E22CE 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              flexShrink: 0
            }}
          >
            <Activity size={16} />
          </div>
          <div>
            <h2
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 'clamp(1.08rem, 3.3vw, 1.25rem)',
                fontWeight: 900,
                color: '#FFFFFF',
                margin: 0,
                letterSpacing: '-0.2px'
              }}
            >
              Recent XP Activity
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '0.74rem', margin: 0 }}>
              Real-time ledger of XP & VE earnings.
            </p>
          </div>
        </div>

        {/* Category Filters */}
        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'All' },
            { id: 'games', label: 'Games' },
            { id: 'tasks', label: 'Tasks' },
            { id: 'referrals', label: 'Referrals' }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{
                background: filter === f.id ? 'rgba(245, 158, 11, 0.22)' : 'rgba(255, 255, 255, 0.05)',
                border: filter === f.id ? '1px solid rgba(245, 158, 11, 0.6)' : '1px solid rgba(255, 255, 255, 0.1)',
                color: filter === f.id ? '#FDE68A' : '#94A3B8',
                fontSize: '0.7rem',
                fontWeight: 800,
                padding: '4px 10px',
                borderRadius: '10px',
                cursor: 'pointer'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filteredActivities.length === 0 ? (
        <div
          style={{
            background: 'rgba(15, 17, 29, 0.55)',
            border: '1px dashed rgba(255, 255, 255, 0.15)',
            borderRadius: '18px',
            padding: '30px 18px',
            textAlign: 'center',
            marginBottom: '14px'
          }}
        >
          <div style={{ margin: '0 auto 10px' }}>
            <XPOrb size={42} />
          </div>
          <h4 style={{ fontFamily: "'Outfit', sans-serif", color: '#FFFFFF', margin: '0 0 5px', fontSize: '1.1rem', fontWeight: 800 }}>
            Your XP journey starts here.
          </h4>
          <p style={{ color: '#94A3B8', fontSize: '0.8rem', margin: '0 0 14px' }}>
            No entries in this category yet. Complete a challenge or play XP Catcher to earn rewards.
          </p>
          <button
            onClick={onStartEarning}
            style={{
              background: 'var(--gold-sheen)',
              color: '#161827',
              border: 'none',
              borderRadius: '9999px',
              padding: '9px 20px',
              fontSize: '0.82rem',
              fontWeight: 900,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span>Start Earning XP</span>
            <ArrowRight size={14} />
          </button>
        </div>
      ) : (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            marginBottom: '16px',
            maxHeight: '345px',
            overflowY: 'auto',
            paddingRight: '2px'
          }}
        >
          {filteredActivities.slice(0, 8).map((act) => (
            <div
              key={act.id}
              style={{
                background: 'rgba(22, 24, 39, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.07)',
                borderRadius: '14px',
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {getActivityIcon(act.icon)}
                </div>

                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: '0.86rem',
                      fontWeight: 800,
                      color: '#FFFFFF',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {act.title}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '1px' }}>
                    <Calendar size={10} />
                    <span>{act.time}</span>
                    <span>•</span>
                    <span>{act.category}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                {act.xp && (
                  <span
                    style={{
                      background: 'rgba(16, 185, 129, 0.14)',
                      border: '1px solid rgba(16, 185, 129, 0.34)',
                      color: '#34D399',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      padding: '3px 7px',
                      borderRadius: '8px',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {act.xp}
                  </span>
                )}

                {act.ves && (
                  <span
                    style={{
                      background: 'rgba(245, 158, 11, 0.14)',
                      border: '1px solid rgba(245, 158, 11, 0.34)',
                      color: '#FBBF24',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      padding: '3px 7px',
                      borderRadius: '8px',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {act.ves}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Today's Aggregated Gains Footer */}
      <div
        style={{
          background: 'rgba(15, 17, 29, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          padding: '12px 14px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '9px' }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
            Today&apos;s Summary
          </div>
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {['Tasks', 'Referrals', 'Games', 'Streaks', 'Bonuses', 'Challenges'].map((src) => (
              <span
                key={src}
                style={{
                  fontSize: '0.6rem',
                  fontWeight: 700,
                  color: '#94A3B8',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  padding: '2px 6px',
                  borderRadius: '6px'
                }}
              >
                {src}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div
            style={{
              background: 'rgba(168, 85, 247, 0.12)',
              border: '1px solid rgba(168, 85, 247, 0.28)',
              borderRadius: '13px',
              padding: '10px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '9px'
            }}
          >
            <XPOrb size={24} glow={false} />
            <div>
              <div className="tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.08rem', fontWeight: 900, color: '#FFFFFF' }}>
                {todayXP} XP
              </div>
              <div style={{ fontSize: '0.68rem', color: '#C084FC', fontWeight: 700 }}>Earned Today</div>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(245, 158, 11, 0.12)',
              border: '1px solid rgba(245, 158, 11, 0.28)',
              borderRadius: '13px',
              padding: '10px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '9px'
            }}
          >
            <VECoin size={24} glow={false} />
            <div>
              <div className="tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.08rem', fontWeight: 900, color: '#FFFFFF' }}>
                {todayVEs} VEs
              </div>
              <div style={{ fontSize: '0.68rem', color: '#FDE68A', fontWeight: 700 }}>Earned Today</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default XPActivity;
