import React, { useState } from 'react';
import { XPOrb } from '../Badges/XPOrb';
import { VECoin } from '../Badges/VECoin';
import { 
  Users, 
  CheckCircle, 
  Gamepad2, 
  Flame, 
  Play, 
  Filter, 
  ChevronRight, 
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

  const filteredActivities = activities.filter(act => {
    if (filter === 'all') return true;
    if (filter === 'tasks') return act.category === 'Tasks';
    if (filter === 'games') return act.category === 'Games';
    if (filter === 'referrals') return act.category === 'Referral';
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
    <div style={{ width: '100%', marginBottom: '26px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div 
            style={{
              width: '26px',
              height: '26px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #A855F7 0%, #7E22CE 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              flexShrink: 0
            }}
          >
            <Activity size={15} />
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
              Recent XP Activity
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '0.78rem', margin: 0 }}>
              Live audit of your recent rewards and level milestones.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '5px' }}>
          {['all', 'tasks', 'games'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? 'rgba(245, 158, 11, 0.25)' : 'rgba(255, 255, 255, 0.05)',
                border: filter === f ? '1px solid #F59E0B' : '1px solid rgba(255, 255, 255, 0.1)',
                color: filter === f ? '#FBBF24' : '#94A3B8',
                fontSize: '0.7rem',
                fontWeight: 800,
                padding: '4px 10px',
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

      {/* Empty State */}
      {filteredActivities.length === 0 ? (
        <div 
          style={{
            background: 'rgba(22, 27, 46, 0.65)',
            border: '1px dashed rgba(255, 255, 255, 0.15)',
            borderRadius: '22px',
            padding: '38px 20px',
            textAlign: 'center',
            marginBottom: '16px'
          }}
        >
          <div style={{ margin: '0 auto 12px' }}>
            <XPOrb size={46} />
          </div>
          <h4 style={{ fontFamily: "'Outfit', sans-serif", color: '#FFFFFF', margin: '0 0 6px', fontSize: '1.2rem', fontWeight: 800 }}>
            Your XP journey starts here.
          </h4>
          <p style={{ color: '#94A3B8', fontSize: '0.88rem', margin: '0 0 18px' }}>
            Complete your first daily challenge or play XP Catcher to earn rewards.
          </p>
          <button 
            onClick={onStartEarning}
            style={{
              background: 'var(--gold-sheen)',
              color: '#161827',
              border: 'none',
              borderRadius: '9999px',
              padding: '10px 24px',
              fontSize: '0.88rem',
              fontWeight: 900,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 14px rgba(245, 158, 11, 0.4)'
            }}
          >
            <span>Start Earning XP</span>
            <ArrowRight size={15} />
          </button>
        </div>
      ) : (
        /* Activity List */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '18px' }}>
          {filteredActivities.map((act) => (
            <div 
              key={act.id}
              style={{
                background: 'rgba(22, 27, 46, 0.75)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'background 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div 
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {getActivityIcon(act.icon)}
                </div>

                <div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.92rem', fontWeight: 800, color: '#FFFFFF' }}>
                    {act.title}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                    <Calendar size={11} />
                    <span>{act.time}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {act.xp && (
                  <span 
                    style={{
                      background: 'rgba(16, 185, 129, 0.15)',
                      border: '1px solid rgba(16, 185, 129, 0.35)',
                      color: '#34D399',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '10px'
                    }}
                  >
                    {act.xp}
                  </span>
                )}

                {act.ves && (
                  <span 
                    style={{
                      background: 'rgba(245, 158, 11, 0.15)',
                      border: '1px solid rgba(245, 158, 11, 0.35)',
                      color: '#FBBF24',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '10px'
                    }}
                  >
                    {act.ves}
                  </span>
                )}

                <ChevronRight size={14} color="#64748B" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Today's Summary Card */}
      <div 
        style={{
          background: 'linear-gradient(135deg, rgba(20, 25, 46, 0.85) 0%, rgba(14, 18, 34, 0.95) 100%)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          padding: '16px 20px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.35)'
        }}
      >
        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
          Today's Aggregated Gains
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {/* Total XP Earned */}
          <div 
            style={{
              background: 'rgba(168, 85, 247, 0.12)',
              border: '1px solid rgba(168, 85, 247, 0.3)',
              borderRadius: '16px',
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <XPOrb size={28} />
            <div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.25rem', fontWeight: 900, color: '#FFFFFF' }}>
                {todayXP} XP
              </div>
              <div style={{ fontSize: '0.72rem', color: '#C084FC', fontWeight: 700 }}>Total XP Today</div>
            </div>
          </div>

          {/* Total VEs Earned */}
          <div 
            style={{
              background: 'rgba(245, 158, 11, 0.12)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              borderRadius: '16px',
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <VECoin size={28} />
            <div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.25rem', fontWeight: 900, color: '#FFFFFF' }}>
                {todayVEs} VEs
              </div>
              <div style={{ fontSize: '0.72rem', color: '#FDE68A', fontWeight: 700 }}>Total VEs Today</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default XPActivity;
