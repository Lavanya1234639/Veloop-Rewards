import React, { useId } from 'react';

/**
 * PDF Section 36 - Meaningful Fintech Illustrations:
 * 1. RewardTowerIllustration: Character ascending a luminous reward tower toward the next tier orb.
 * 2. WalletCoinFlowIllustration: Coins & XP orbs flowing into a sleek fintech digital wallet.
 */
export const RewardTowerIllustration = ({ size = 84 }) => {
  const uid = useId().replace(/:/g, '');
  const gradGold = `towerGold-${uid}`;
  const gradOrb = `towerOrb-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={gradGold} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <radialGradient id={gradOrb} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="50%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </radialGradient>
      </defs>

      {/* Ambient Glow */}
      <circle cx="82" cy="24" r="18" fill="#38BDF8" opacity="0.18" />

      {/* Ascending Stepped Tower */}
      <rect x="12" y="78" width="24" height="18" rx="4" fill="#1E2442" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
      <rect x="34" y="62" width="24" height="34" rx="4" fill="#252C52" stroke="rgba(245,158,11,0.45)" strokeWidth="1.2" />
      <rect x="56" y="46" width="24" height="50" rx="4" fill="#2C3566" stroke="rgba(168,85,247,0.48)" strokeWidth="1.2" />
      <rect x="78" y="34" width="20" height="62" rx="4" fill="#1D2B4F" stroke="#38BDF8" strokeWidth="1.4" />

      {/* Progress Trail */}
      <path d="M 24 72 L 46 56 L 68 40 L 84 26" stroke={`url(#${gradGold})`} strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />

      {/* Stylized Climber Silhouette on Step 2 -> 3 */}
      <circle cx="46" cy="46" r="4.5" fill="#FDE68A" />
      <path d="M 41 60 L 44 51 L 49 51 L 52 57 L 57 52" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Pinnacle Tier Orb */}
      <circle cx="88" cy="21" r="8.5" fill={`url(#${gradOrb})`} stroke="#FFFFFF" strokeWidth="1.2" />
      <path d="M 88 15 L 89.5 19.5 L 94 21 L 89.5 22.5 L 88 27 L 86.5 22.5 L 82 21 L 86.5 19.5 Z" fill="#FFFFFF" />
    </svg>
  );
};

export const WalletCoinFlowIllustration = ({ size = 72 }) => {
  const uid = useId().replace(/:/g, '');
  const walletGrad = `walletBody-${uid}`;
  const coinGrad = `walletCoin-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={walletGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2A3158" />
          <stop offset="100%" stopColor="#14182D" />
        </linearGradient>
        <linearGradient id={coinGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      {/* Flowing Energy Arcs */}
      <path d="M 18 22 Q 46 14 58 46" stroke="#FBBF24" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.7" />
      <path d="M 82 18 Q 74 30 68 46" stroke="#C084FC" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.7" />

      {/* Falling Coins & XP Orb */}
      <circle cx="24" cy="24" r="8" fill={`url(#${coinGrad})`} stroke="#FEF08A" strokeWidth="1" />
      <text x="24" y="27.5" fill="#161827" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="'Outfit', sans-serif">V</text>

      <circle cx="52" cy="20" r="7" fill="#9333EA" stroke="#E9D5FF" strokeWidth="1" />
      <text x="52" y="23" fill="#FFFFFF" fontSize="6.5" fontWeight="900" textAnchor="middle" fontFamily="'Outfit', sans-serif">XP</text>

      <circle cx="80" cy="22" r="7.5" fill={`url(#${coinGrad})`} stroke="#FEF08A" strokeWidth="1" />
      <text x="80" y="25.5" fill="#161827" fontSize="8.5" fontWeight="900" textAnchor="middle" fontFamily="'Outfit', sans-serif">V</text>

      {/* Sleek Fintech Wallet */}
      <rect x="20" y="46" width="70" height="46" rx="11" fill={`url(#${walletGrad})`} stroke="#F59E0B" strokeWidth="2" />
      <path d="M 20 58 H 90" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
      <rect x="64" y="63" width="28" height="16" rx="7" fill="#1E2442" stroke="#FBBF24" strokeWidth="1.4" />
      <circle cx="73" cy="71" r="3" fill="#FBBF24" />
    </svg>
  );
};
