import React from 'react';

export const XPOrb = ({ size = 28, glow = true }) => {
  return (
    <div 
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        filter: glow ? 'drop-shadow(0 0 12px rgba(168, 85, 247, 0.75))' : 'none',
        flexShrink: 0
      }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="xpOrbGrad2" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#F3E8FF" />
            <stop offset="25%" stopColor="#C084FC" />
            <stop offset="65%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#3B0764" />
          </radialGradient>
        </defs>

        <circle cx="20" cy="20" r="18.5" fill="none" stroke="#C084FC" strokeWidth="1" opacity="0.6" />
        <circle cx="20" cy="20" r="17" fill="url(#xpOrbGrad2)" />
        <ellipse cx="16" cy="12" rx="7" ry="3.5" fill="#FFFFFF" opacity="0.5" />

        <text 
          x="20" 
          y="25" 
          fill="#FFFFFF" 
          fontSize="13" 
          fontWeight="900" 
          letterSpacing="0.5" 
          textAnchor="middle" 
          fontFamily="'Outfit', sans-serif"
          filter="drop-shadow(0 1px 2px rgba(0,0,0,0.8))"
        >
          XP
        </text>
      </svg>
    </div>
  );
};
export default XPOrb;
