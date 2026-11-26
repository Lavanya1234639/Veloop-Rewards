import React from 'react';
import { Home, DollarSign, Gift, Gamepad2, History } from 'lucide-react';

export const BottomNavBar = ({ activeTab = 'home', onTabChange, isInsideMockup = false }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'earn', label: 'Earn', icon: DollarSign },
    { id: 'game', label: 'Arcade', icon: Gamepad2 },
    { id: 'rewards', label: 'Roadmap', icon: Gift },
    { id: 'activity', label: 'Activity', icon: History }
  ];

  return (
    <div 
      className={`bottom-nav-bar ${isInsideMockup ? 'mockup-bottom-nav' : 'mobile-only-nav'}`}
      style={{
        position: isInsideMockup ? 'absolute' : 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(14, 17, 32, 0.96)',
        backdropFilter: 'blur(18px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        zIndex: 100,
        justifyContent: 'center'
      }}
    >
      <div 
        style={{
          width: '100%',
          maxWidth: '540px',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          padding: '8px 12px 10px'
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
                gap: '3px',
                color: isActive ? '#FBBF24' : '#64748B',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                padding: '4px 8px',
                position: 'relative'
              }}
            >
              {isActive && (
                <div 
                  style={{
                    position: 'absolute',
                    top: '-8px',
                    width: '18px',
                    height: '2.5px',
                    backgroundColor: '#F59E0B',
                    borderRadius: '2px',
                    boxShadow: '0 0 8px #F59E0B'
                  }}
                />
              )}
              <Icon size={19} color={isActive ? '#FBBF24' : '#94A3B8'} />
              <span style={{ fontSize: '0.7rem', fontWeight: isActive ? 800 : 500 }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default BottomNavBar;
