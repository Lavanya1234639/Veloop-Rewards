import React from 'react';

/**
 * 3D-styled Reward Treasure Chest with gold trim, purple gems, and gold coins
 */
export const RewardChest = ({ size = 96 }) => {
  return (
    <div 
      style={{
        position: 'relative',
        width: size,
        height: size * 0.85,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: 'drop-shadow(0 10px 22px rgba(245, 158, 11, 0.45))'
      }}
    >
      <svg width={size} height={size * 0.85} viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="chestWoodGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#92400E" />
            <stop offset="50%" stopColor="#78350F" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>

          <linearGradient id="chestGoldRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="40%" stopColor="#F59E0B" />
            <stop offset="80%" stopColor="#B45309" />
          </linearGradient>

          <radialGradient id="chestInteriorGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#C084FC" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#3B0764" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Interior Magic Gold & Violet Flare */}
        <ellipse cx="60" cy="46" rx="44" ry="22" fill="url(#chestInteriorGlowGrad)" />

        {/* Chest Base */}
        <path d="M 16 52 L 22 88 L 98 88 L 104 52 Z" fill="url(#chestWoodGrad)" />
        
        {/* Metal Trim */}
        <path d="M 16 52 L 22 88 L 30 88 L 24 52 Z" fill="url(#chestGoldRimGrad)" />
        <path d="M 96 52 L 90 88 L 98 88 L 104 52 Z" fill="url(#chestGoldRimGrad)" />
        <rect x="22" y="82" width="76" height="6" fill="url(#chestGoldRimGrad)" />
        <rect x="18" y="52" width="84" height="5" fill="url(#chestGoldRimGrad)" />

        {/* Lock Plate */}
        <rect x="54" y="54" width="12" height="15" rx="3" fill="url(#chestGoldRimGrad)" stroke="#78350F" strokeWidth="1" />
        <circle cx="60" cy="60" r="2.5" fill="#451A03" />
        <polygon points="59,60 61,60 62,65 58,65" fill="#451A03" />

        {/* Lid (Tilted Open) */}
        <path d="M 12 48 C 15 22 105 22 108 48 L 98 42 C 90 28 30 28 22 42 Z" fill="url(#chestWoodGrad)" stroke="url(#chestGoldRimGrad)" strokeWidth="2.5" />
        <path d="M 52 24 L 56 42 L 64 42 L 68 24 Z" fill="url(#chestGoldRimGrad)" opacity="0.85" />

        {/* Sparkling Coins & Gems Inside */}
        <circle cx="44" cy="48" r="8" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
        <circle cx="56" cy="45" r="9" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
        <circle cx="72" cy="48" r="8" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
        <circle cx="63" cy="50" r="7" fill="#FEF08A" stroke="#B45309" strokeWidth="1" />

        {/* Purple Gems */}
        <polygon points="82,42 90,42 86,52" fill="#C084FC" stroke="#FFFFFF" strokeWidth="0.5" />
        <polygon points="32,46 38,40 44,46 38,54" fill="#A855F7" stroke="#FFFFFF" strokeWidth="0.5" />
        <polygon points="76,46 82,38 88,46 82,56" fill="#E879F9" stroke="#FFFFFF" strokeWidth="0.75" />

        {/* Specular Sparkles */}
        <polygon points="56,34 58,38 62,38 58,40 60,44 56,41 52,44 54,40 50,38 54,38" fill="#FFFFFF" />
        <polygon points="86,30 87,33 90,33 87,35 88,38 86,36 84,38 85,35 82,33 85,33" fill="#FDE68A" />
      </svg>
    </div>
  );
};
export default RewardChest;
