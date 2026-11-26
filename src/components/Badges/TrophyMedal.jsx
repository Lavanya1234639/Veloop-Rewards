import React from 'react';

/**
 * Challenge Complete Laurel Star Medal Trophy
 * Features radiant sunburst halo, golden laurel wreath, 3D faceted center star, and folded ribbon
 */
export const TrophyMedal = ({ size = 160 }) => {
  return (
    <div 
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: 'drop-shadow(0 0 28px rgba(245, 158, 11, 0.65))',
        animation: 'badgeFloat 3.5s ease-in-out infinite'
      }}
    >
      <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="trophyGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="30%" stopColor="#FBBF24" />
            <stop offset="65%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>

          <linearGradient id="trophyStarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#FEF08A" />
            <stop offset="70%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>

          <radialGradient id="trophySunburst" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#B45309" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#161827" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Halo */}
        <circle cx="100" cy="100" r="95" fill="url(#trophySunburst)" />

        {/* Sunburst Rays */}
        <g opacity="0.4">
          {[...Array(20)].map((_, i) => (
            <line 
              key={i}
              x1="100" 
              y1="100" 
              x2={100 + 88 * Math.cos((i * 18 * Math.PI) / 180)} 
              y2={100 + 88 * Math.sin((i * 18 * Math.PI) / 180)} 
              stroke="#FDE68A" 
              strokeWidth="1.5" 
              strokeDasharray="4 6"
            />
          ))}
        </g>

        {/* Outer Circular Medal Body */}
        <circle cx="100" cy="95" r="56" fill="#0C0E1C" stroke="url(#trophyGoldGrad)" strokeWidth="6" />
        <circle cx="100" cy="95" r="49" fill="#181B2D" stroke="url(#trophyGoldGrad)" strokeWidth="1.8" />

        {/* Left Laurel Wreath Branch */}
        <g stroke="url(#trophyGoldGrad)" fill="url(#trophyGoldGrad)">
          <path d="M 52 142 C 38 116 40 74 65 50" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 64 52 C 54 46 48 40 44 34 C 46 43 50 50 58 54 Z" />
          <path d="M 52 65 C 42 61 36 56 30 50 C 35 58 40 64 47 67 Z" />
          <path d="M 45 80 C 34 78 28 73 22 68 C 28 76 34 81 41 82 Z" />
          <path d="M 41 97 C 30 97 24 94 18 90 C 25 96 32 100 39 100 Z" />
          <path d="M 42 113 C 32 115 26 115 21 113 C 28 118 35 120 42 118 Z" />
          <path d="M 46 128 C 38 132 33 134 28 133 C 35 137 42 137 48 133 Z" />
        </g>

        {/* Right Laurel Wreath Branch */}
        <g stroke="url(#trophyGoldGrad)" fill="url(#trophyGoldGrad)">
          <path d="M 148 142 C 162 116 160 74 135 50" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 136 52 C 146 46 152 40 156 34 C 154 43 150 50 142 54 Z" />
          <path d="M 148 65 C 158 61 164 56 170 50 C 165 58 160 64 153 67 Z" />
          <path d="M 155 80 C 166 78 172 73 178 68 C 172 76 166 81 159 82 Z" />
          <path d="M 159 97 C 170 97 176 94 182 90 C 175 96 168 100 161 100 Z" />
          <path d="M 158 113 C 168 115 174 115 179 113 C 172 118 165 120 158 118 Z" />
          <path d="M 154 128 C 162 132 167 134 172 133 C 165 137 158 137 152 133 Z" />
        </g>

        {/* Faceted 5-Point Center Star */}
        <polygon 
          points="100,64 109,85 132,85 114,99 121,121 100,107 79,121 86,99 68,85 91,85" 
          fill="url(#trophyStarGrad)" 
          stroke="#FFFBEB" 
          strokeWidth="1.8"
          filter="drop-shadow(0 3px 6px rgba(0,0,0,0.7))"
        />

        {/* Center Star Bevel Shading */}
        <polygon points="100,64 100,107 121,121 100,107" fill="#FDE68A" opacity="0.45" />
        <polygon points="100,64 100,107 79,121 100,107" fill="#92400E" opacity="0.35" />

        {/* Folded Gold Ribbon */}
        <g filter="drop-shadow(0 4px 8px rgba(0,0,0,0.6))">
          <path d="M 66 150 L 50 176 L 72 166 L 86 152 Z" fill="#92400E" />
          <path d="M 134 150 L 150 176 L 128 166 L 114 152 Z" fill="#78350F" />
          <path d="M 78 144 C 90 140 110 140 122 144 L 116 159 C 105 156 95 156 84 159 Z" fill="url(#trophyGoldGrad)" />
          <circle cx="100" cy="149" r="6.5" fill="#FEF08A" stroke="#78350F" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
};
export default TrophyMedal;
