import React from 'react';

export const VECoin = ({ size = 28, glow = true, animated = false }) => {
  return (
    <div 
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        filter: glow ? 'drop-shadow(0 0 10px rgba(245, 158, 11, 0.6))' : 'none',
        flexShrink: 0
      }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="veOuterRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="35%" stopColor="#F59E0B" />
            <stop offset="70%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>

          <linearGradient id="veInnerFace" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#B45309" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FEF08A" />
          </linearGradient>

          <linearGradient id="veLetterGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        <circle cx="20" cy="20" r="19" fill="url(#veOuterRim)" stroke="#451A03" strokeWidth="0.5" />
        <circle cx="20" cy="20" r="16" fill="url(#veInnerFace)" />
        <circle cx="20" cy="20" r="13" fill="url(#veOuterRim)" />

        <path 
          d="M 13 13 L 17.5 27 L 22.5 27 L 27 13 L 23.5 13 L 20 23.5 L 16.5 13 Z" 
          fill="url(#veLetterGrad2)" 
          stroke="#78350F" 
          strokeWidth="0.8"
          filter="drop-shadow(0 1px 2px rgba(0,0,0,0.6))"
        />

        <path d="M 9 15 C 11 10 16 8 21 8" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </svg>
    </div>
  );
};
export default VECoin;
