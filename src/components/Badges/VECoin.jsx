import React, { useId } from 'react';

export const VECoin = ({ size = 28, glow = true, animated = false }) => {
  const uid = useId().replace(/:/g, '');
  const outerId = `veOuter-${uid}`;
  const innerId = `veInner-${uid}`;
  const letterId = `veLetter-${uid}`;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        filter: glow ? 'drop-shadow(0 0 10px rgba(245, 158, 11, 0.55))' : 'none',
        animation: animated ? 'badgeFloat 3s ease-in-out infinite' : 'none',
        flexShrink: 0
      }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={outerId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF9C3" />
            <stop offset="35%" stopColor="#F59E0B" />
            <stop offset="75%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>

          <linearGradient id={innerId} x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#92400E" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FEF08A" />
          </linearGradient>

          <linearGradient id={letterId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>

        <circle cx="20" cy="20" r="18.5" fill={`url(#${outerId})`} stroke="#78350F" strokeWidth="0.8" />
        <circle cx="20" cy="20" r="15.5" fill={`url(#${innerId})`} />
        <circle cx="20" cy="20" r="12.5" fill={`url(#${outerId})`} stroke="#FEF08A" strokeOpacity="0.45" strokeWidth="0.6" />

        <path
          d="M 13 13.5 L 17.6 26.8 L 22.4 26.8 L 27 13.5 L 23.4 13.5 L 20 23.2 L 16.6 13.5 Z"
          fill={`url(#${letterId})`}
          stroke="#78350F"
          strokeWidth="0.7"
        />

        <path d="M 9.5 14.5 C 11.5 9.5 16.5 7.5 22 7.8" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
      </svg>
    </div>
  );
};

export default VECoin;
