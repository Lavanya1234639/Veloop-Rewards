import React, { useState } from 'react';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import {
  Users,
  CheckCircle,
  Gamepad2,
  Flame,
  Play,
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
    return true;
  });

  const getActivityIcon = (iconName) => {
    switch (iconName) {
      case 'users': return <Users size={15} color="#F59E0B" />;
      case 'check-circle': return <CheckCircle size={15} color="#10B981" />;
      case 'gamepad': return <Gamepad2 size={15} color="#A855F7" />;
      case 'coins': return <VECoin size={16} glow={false} />;
      case 'flame': return <Flame size={15} color="#F97316" />;
      case 'play': return <Play size={15} color="#38BDF8" />;
      default: return <Sparkles size={15} color="#FBBF24" />;
    }
  };

  return (
    <div
      style={{
        width: '100%',
        background: 'linear-gradient(155deg, rgba(24, 28, 48, 0.8) 0%, rgba(16, 18, 34, 0.94) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '24px',
        padding: '18px'
      }}
    >
      {/* Header + Minimal Filter */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={18} color="#C084FC" />
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.15rem', fontWeight: 900, color: '#FFFFFF', margin: 0 }}>
            Recent Activity
          </h2>
        </div>

        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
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
                background: filter === f.id ? 'rgba(245, 158, 11, 0.2)' : 'transparent',
                border: filter === f.id ? '1px solid rgba(245, 158, 11, 0.45)' : '1px solid transparent',
                color: filter === f.id ? '#FDE68A' : '#94A3B8',
                fontSize: '0.7rem',
                fontWeight: 800,
                padding: '4px 9px',
                borderRadius: '999px',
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
        <div style={{ padding: '28px 16px', textAlign: 'center' }}>
          <div style={{ margin: '0 auto 10px' }}>
            <XPOrb size={40} />
          </div>
          <h4 style={{ fontFamily: "'Outfit', sans-serif", color: '#FFFFFF', margin: '0 0 8px', fontSize: '1.05rem', fontWeight: 800 }}>
            Your XP journey starts here.
          </h4>
          <button
            onClick={onStartEarning}
            style={{
              background: 'var(--gold-sheen)',
              color: '#161827',
              border: 'none',
              borderRadius: '9999px',
              padding: '9px 20px',
              fontSize: '0.8rem',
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
        <div style={{ maxHeight: '320px', overflowY: 'auto', marginBottom: '14px' }}>
          {filteredActivities.slice(0, 7).map((act, idx) => (
            <div
              key={act.id}
              style={{
                padding: '10px 2px',
                borderBottom: idx < Math.min(filteredActivities.length, 7) - 1 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {getActivityIcon(act.icon)}
                </div>

                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.84rem', fontWeight: 800, color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {act.title}
                  </div>
                  <div style={{ fontSize: '0.68rem', color: '#64748B' }}>{act.time}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                {act.xp && <span style={{ color: '#34D399', fontSize: '0.76rem', fontWeight: 800 }}>{act.xp}</span>}
                {act.ves && <span style={{ color: '#FBBF24', fontSize: '0.76rem', fontWeight: 800 }}>{act.ves}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Compact Summary Footer */}
      <div
        style={{
          paddingTop: '12px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          flexWrap: 'wrap'
        }}
      >
        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase' }}>
          Today
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <span className="tabular-nums" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 900, fontSize: '0.9rem', color: '#E9D5FF' }}>
            <XPOrb size={17} glow={false} /> +{todayXP} XP
          </span>
          <span className="tabular-nums" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 900, fontSize: '0.9rem', color: '#FDE68A' }}>
            <VECoin size={17} glow={false} /> +{todayVEs} VEs
          </span>
        </div>
      </div>
    </div>
  );
};

export default XPActivity;
