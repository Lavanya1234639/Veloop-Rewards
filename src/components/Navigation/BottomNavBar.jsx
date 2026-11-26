import React from 'react';
import { Home, DollarSign, Gift, Wallet, Gamepad2, History } from 'lucide-react';

export const BottomNavBar = ({ activeTab = 'home', onTabChange }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'earn', label: 'Earn', icon: DollarSign },
    { id: 'game', label: 'Arcade', icon: Gamepad2 },
    { id: 'rewards', label: 'Roadmap', icon: Gift },
    { id: 'activity', label: 'Activity', icon: History }
  ];

  return (
    <div 
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(14, 17, 32, 0.96)',
        backdropFilter: 'blur(18px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        zIndex: 100,
        display: 'flex',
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
          padding: '10px 12px 14px'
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
                gap: '4px',
                color: isActive ? '#FBBF24' : '#64748B',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                padding: '4px 10px',
                position: 'relative'
              }}
            >
              {isActive && (
                <div 
                  style={{
                    position: 'absolute',
                    top: '-10px',
                    width: '20px',
                    height: '3px',
                    backgroundColor: '#F59E0B',
                    borderRadius: '2px',
                    boxShadow: '0 0 10px #F59E0B'
                  }}
                />
              )}
              <Icon size={20} color={isActive ? '#FBBF24' : '#94A3B8'} />
              <span style={{ fontSize: '0.72rem', fontWeight: isActive ? 900 : 500 }}>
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
