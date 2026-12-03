import React, { useId } from 'react';

/**
 * 3D-styled Reward Vault Chest with gold bevel trim, amethyst gems, and VE coins
 */
export const RewardChest = ({ size = 96, animated = false }) => {
  const uid = useId().replace(/:/g, '');
  const woodId = `chestWood-${uid}`;
  const goldId = `chestGold-${uid}`;
  const glowId = `chestGlow-${uid}`;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size * 0.85,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: 'drop-shadow(0 8px 18px rgba(245, 158, 11, 0.42))',
        animation: animated ? 'badgeFloat 3.4s ease-in-out infinite' : 'none',
        flexShrink: 0
      }}
    >
      <svg width={size} height={size * 0.85} viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={woodId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#92400E" />
            <stop offset="50%" stopColor="#78350F" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>

          <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF9C3" />
            <stop offset="40%" stopColor="#F59E0B" />
            <stop offset="85%" stopColor="#B45309" />
          </linearGradient>

          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#C084FC" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#3B0764" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="60" cy="46" rx="44" ry="22" fill={`url(#${glowId})`} />

        {/* Chest Base */}
        <path d="M 16 52 L 22 88 L 98 88 L 104 52 Z" fill={`url(#${woodId})`} />

        {/* Gold Trim */}
        <path d="M 16 52 L 22 88 L 30 88 L 24 52 Z" fill={`url(#${goldId})`} />
        <path d="M 96 52 L 90 88 L 98 88 L 104 52 Z" fill={`url(#${goldId})`} />
        <rect x="22" y="82" width="76" height="6" fill={`url(#${goldId})`} />
        <rect x="18" y="52" width="84" height="5" fill={`url(#${goldId})`} />

        {/* Lock Escutcheon */}
        <rect x="54" y="54" width="12" height="15" rx="3" fill={`url(#${goldId})`} stroke="#78350F" strokeWidth="1" />
        <circle cx="60" cy="60" r="2.3" fill="#451A03" />
        <polygon points="59,60 61,60 62,65 58,65" fill="#451A03" />

        {/* Open Vault Lid */}
        <path d="M 12 48 C 15 22 105 22 108 48 L 98 42 C 90 28 30 28 22 42 Z" fill={`url(#${woodId})`} stroke={`url(#${goldId})`} strokeWidth="2.5" />
        <path d="M 52 24 L 56 42 L 64 42 L 68 24 Z" fill={`url(#${goldId})`} opacity="0.88" />

        {/* Coins & Crystals */}
        <circle cx="44" cy="48" r="8" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
        <circle cx="56" cy="45" r="9" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
        <circle cx="72" cy="48" r="8" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
        <circle cx="63" cy="50" r="7" fill="#FEF08A" stroke="#B45309" strokeWidth="1" />

        <polygon points="32,46 38,40 44,46 38,54" fill="#A855F7" stroke="#FFFFFF" strokeWidth="0.6" />
        <polygon points="76,46 82,38 88,46 82,55" fill="#E879F9" stroke="#FFFFFF" strokeWidth="0.7" />
        <polygon points="50,35 55,28 60,35 55,42" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="0.6" />

        {/* Glint Stars */}
        <polygon points="56,31 57.5,34.5 61,34.5 58,36.5 59,40 56,37.8 53,40 54,36.5 51,34.5 54.5,34.5" fill="#FFFFFF" />
        <polygon points="86,28 87,31 90,31 87.5,33 88.5,36 86,34 83.5,36 84.5,33 82,31 85,31" fill="#FDE68A" />
      </svg>
    </div>
  );
};

export default RewardChest;
