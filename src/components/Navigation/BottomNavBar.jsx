import React from 'react';
import { Home, Award, Gift, Trophy, User } from 'lucide-react';

export const BottomNavBar = ({ activeTab = 'dashboard', onTabChange, isInsideMockup = false }) => {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'badges', label: 'Badges', icon: Award },
    { id: 'rewards', label: 'Rewards', icon: Gift },
    { id: 'leaderboard', label: 'Ranks', icon: Trophy },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <nav
      className={`bottom-nav-bar ${isInsideMockup ? 'mockup-bottom-nav' : 'mobile-only-nav'}`}
      style={{
        position: isInsideMockup ? 'absolute' : 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(14, 17, 32, 0.97)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        zIndex: 500,
        justifyContent: 'center'
      }}
      aria-label="Mobile Bottom Navigation"
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          padding: '6px 6px calc(6px + env(safe-area-inset-bottom, 0px))'
        }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              style={{
                background: 'none',
                border: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2px',
                color: isActive ? '#FBBF24' : '#64748B',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                padding: '4px 6px',
                position: 'relative',
                flex: 1,
                minWidth: '48px'
              }}
            >
              {isActive && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    width: '20px',
                    height: '2.5px',
                    backgroundColor: '#F59E0B',
                    borderRadius: '2px',
                    boxShadow: '0 0 8px #F59E0B'
                  }}
                />
              )}
              <Icon size={18} color={isActive ? '#FBBF24' : '#94A3B8'} />
              <span style={{ fontSize: '0.67rem', fontWeight: isActive ? 800 : 500, letterSpacing: '0.1px' }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavBar;
