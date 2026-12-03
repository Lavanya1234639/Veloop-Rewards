import React, { useId } from 'react';

export const XPOrb = ({ size = 28, glow = true, animated = false }) => {
  const uid = useId().replace(/:/g, '');
  const orbGradId = `xpOrb-${uid}`;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        filter: glow ? 'drop-shadow(0 0 12px rgba(168, 85, 247, 0.72))' : 'none',
        animation: animated ? 'badgeFloat 3.2s ease-in-out infinite' : 'none',
        flexShrink: 0
      }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id={orbGradId} cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FAF5FF" />
            <stop offset="28%" stopColor="#C084FC" />
            <stop offset="68%" stopColor="#7E22CE" />
            <stop offset="100%" stopColor="#2E1065" />
          </radialGradient>
        </defs>

        <circle cx="20" cy="20" r="18.2" fill="none" stroke="#D8B4FE" strokeWidth="1" opacity="0.55" />
        <circle cx="20" cy="20" r="16.5" fill={`url(#${orbGradId})`} />
        <ellipse cx="15.5" cy="12" rx="6.5" ry="3.2" fill="#FFFFFF" opacity="0.5" transform="rotate(-18 15.5 12)" />

        <text
          x="20"
          y="24.5"
          fill="#FFFFFF"
          fontSize="12.5"
          fontWeight="900"
          letterSpacing="0.4"
          textAnchor="middle"
          fontFamily="'Outfit', sans-serif"
        >
          XP
        </text>
      </svg>
    </div>
  );
};

export default XPOrb;
