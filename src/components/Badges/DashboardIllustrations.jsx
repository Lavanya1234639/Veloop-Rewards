import React, { useId } from 'react';

/**
 * Custom Gaming Rewards Illustrations:
 * 1. RewardTowerIllustration: Character ascending a luminous stepped reward spire toward the next rank orb.
 * 2. WalletCoinFlowIllustration: Gold VEs & XP orbs arcing into a sleek cyber-fintech vault wallet.
 * 3. ArcadeArenaIllustration: Futuristic metallic game controller with floating XP/Gem energy particles.
 */
export const RewardTowerIllustration = ({ size = 90 }) => {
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

      <circle cx="84" cy="24" r="22" fill="#38BDF8" opacity="0.16" />
      <rect x="12" y="78" width="22" height="18" rx="4" fill="#1E2442" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
      <rect x="34" y="62" width="22" height="34" rx="4" fill="#252C52" stroke="rgba(245,158,11,0.45)" strokeWidth="1.2" />
      <rect x="56" y="46" width="22" height="50" rx="4" fill="#2C3566" stroke="rgba(168,85,247,0.48)" strokeWidth="1.2" />
      <rect x="78" y="34" width="20" height="62" rx="4" fill="#1D2B4F" stroke="#38BDF8" strokeWidth="1.4" />

      <path d="M 23 72 L 45 56 L 67 40 L 84 26" stroke={`url(#${gradGold})`} strokeWidth="2.2" strokeDasharray="3 3" strokeLinecap="round" />
      <circle cx="45" cy="46" r="4.5" fill="#FDE68A" />
      <path d="M 40 60 L 43 51 L 48 51 L 51 57 L 56 52" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      <circle cx="88" cy="21" r="9" fill={`url(#${gradOrb})`} stroke="#FFFFFF" strokeWidth="1.2" />
      <path d="M 88 15 L 89.5 19.5 L 94 21 L 89.5 22.5 L 88 27 L 86.5 22.5 L 82 21 L 86.5 19.5 Z" fill="#FFFFFF" />
    </svg>
  );
};

export const WalletCoinFlowIllustration = ({ size = 64 }) => {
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

      <path d="M 18 22 Q 46 14 58 46" stroke="#FBBF24" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.7" />
      <path d="M 82 18 Q 74 30 68 46" stroke="#C084FC" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.7" />

      <circle cx="24" cy="24" r="8" fill={`url(#${coinGrad})`} stroke="#FEF08A" strokeWidth="1" />
      <text x="24" y="27.5" fill="#161827" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="'Outfit', sans-serif">V</text>

      <circle cx="52" cy="20" r="7" fill="#9333EA" stroke="#E9D5FF" strokeWidth="1" />
      <text x="52" y="23" fill="#FFFFFF" fontSize="6.5" fontWeight="900" textAnchor="middle" fontFamily="'Outfit', sans-serif">XP</text>

      <circle cx="80" cy="22" r="7.5" fill={`url(#${coinGrad})`} stroke="#FEF08A" strokeWidth="1" />
      <text x="80" y="25.5" fill="#161827" fontSize="8.5" fontWeight="900" textAnchor="middle" fontFamily="'Outfit', sans-serif">V</text>

      <rect x="20" y="46" width="70" height="46" rx="11" fill={`url(#${walletGrad})`} stroke="#F59E0B" strokeWidth="2" />
      <path d="M 20 58 H 90" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
      <rect x="64" y="63" width="28" height="16" rx="7" fill="#1E2442" stroke="#FBBF24" strokeWidth="1.4" />
      <circle cx="73" cy="71" r="3" fill="#FBBF24" />
    </svg>
  );
};

export const ArcadeArenaIllustration = ({ size = 96 }) => {
  const uid = useId().replace(/:/g, '');
  const padGrad = `padGrad-${uid}`;
  const glowGrad = `padGlow-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={padGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="50%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <radialGradient id={glowGrad} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#A855F7" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#161827" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="60" cy="60" r="54" fill={`url(#${glowGrad})`} />

      {/* Floating Game Drops */}
      <circle cx="24" cy="28" r="7" fill="#9333EA" stroke="#E9D5FF" strokeWidth="1.2" />
      <text x="24" y="30.5" fill="#FFFFFF" fontSize="6.5" fontWeight="900" textAnchor="middle" fontFamily="'Outfit', sans-serif">XP</text>
      <circle cx="96" cy="26" r="7" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.2" />
      <text x="96" y="29" fill="#161827" fontSize="7.5" fontWeight="900" textAnchor="middle" fontFamily="'Outfit', sans-serif">V</text>
      <polygon points="60,12 67,19 60,28 53,19" fill="#34D399" stroke="#FFFFFF" strokeWidth="0.9" />

      {/* Sleek 3D Gamepad */}
      <path
        d="M 28 52 C 28 42 40 38 60 38 C 80 38 92 42 92 52 L 99 78 C 101 86 95 92 88 90 C 82 88 77 78 72 74 L 48 74 C 43 78 38 88 32 90 C 25 92 19 86 21 78 Z"
        fill="#090D16"
        transform="translate(0, 4)"
      />
      <path
        d="M 28 52 C 28 42 40 38 60 38 C 80 38 92 42 92 52 L 99 78 C 101 86 95 92 88 90 C 82 88 77 78 72 74 L 48 74 C 43 78 38 88 32 90 C 25 92 19 86 21 78 Z"
        fill={`url(#${padGrad})`}
        stroke="#38BDF8"
        strokeWidth="2"
      />

      {/* D-Pad */}
      <rect x="36" y="54" width="14" height="5" rx="2" fill="#94A3B8" />
      <rect x="40.5" y="49.5" width="5" height="14" rx="2" fill="#94A3B8" />

      {/* Action Buttons */}
      <circle cx="80" cy="51" r="3.2" fill="#FBBF24" />
      <circle cx="87" cy="57" r="3.2" fill="#34D399" />
      <circle cx="80" cy="63" r="3.2" fill="#38BDF8" />
      <circle cx="73" cy="57" r="3.2" fill="#C084FC" />

      {/* Center Emblem */}
      <circle cx="60" cy="57" r="5.5" fill="#161827" stroke="#FBBF24" strokeWidth="1.5" />
    </svg>
  );
};
