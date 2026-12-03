import React, { useId } from 'react';

/**
 * VELOOP Rewards - Sculpted Fintech-Luxury Level Badges (Tiers 01 - 08)
 * Balanced heraldic silhouettes, multi-stop metallic bevels, recessed dark enamel cores,
 * and centered optical typography with isolated SVG gradient IDs.
 */
export const LevelBadge = ({
  level = 5,
  size = 'default',
  showGlow = true,
  animated = false,
  className = '',
  onClick
}) => {
  const uid = useId().replace(/:/g, '');
  const levelNum = Math.max(1, Math.min(8, Number(level) || 1));
  const numStr = String(levelNum).padStart(2, '0');

  const sizeMap = {
    xs: { w: 46, h: 52 },
    small: { w: 66, h: 75 },
    default: { w: 94, h: 108 },
    large: { w: 132, h: 150 },
    hero: { w: 168, h: 192 }
  };
  const dim = sizeMap[size] || sizeMap.default;

  const tierPalette = {
    1: {
      glow: 'rgba(56, 189, 248, 0.38)',
      rim1: '#E2E8F0',
      rim2: '#64748B',
      rim3: '#1E293B',
      accent: '#38BDF8',
      core1: '#1E293B',
      core2: '#0B1120',
      labelColor: '#7DD3FC',
      numColor: '#F8FAFC'
    },
    2: {
      glow: 'rgba(217, 119, 6, 0.45)',
      rim1: '#FED7AA',
      rim2: '#D97706',
      rim3: '#451A03',
      accent: '#F59E0B',
      core1: '#291509',
      core2: '#120804',
      labelColor: '#FDBA74',
      numColor: '#FEF3C7'
    },
    3: {
      glow: 'rgba(148, 163, 184, 0.48)',
      rim1: '#FFFFFF',
      rim2: '#CBD5E1',
      rim3: '#334155',
      accent: '#38BDF8',
      core1: '#1E293B',
      core2: '#090F1D',
      labelColor: '#BAE6FD',
      numColor: '#FFFFFF'
    },
    4: {
      glow: 'rgba(245, 158, 11, 0.55)',
      rim1: '#FEF9C3',
      rim2: '#F59E0B',
      rim3: '#78350F',
      accent: '#FBBF24',
      core1: '#291D09',
      core2: '#130D05',
      labelColor: '#FDE047',
      numColor: '#FFFFFF'
    },
    5: {
      glow: 'rgba(245, 158, 11, 0.62)',
      rim1: '#FFFBEB',
      rim2: '#FBBF24',
      rim3: '#92400E',
      accent: '#C084FC',
      core1: '#1F1638',
      core2: '#0D0B1A',
      labelColor: '#FDE68A',
      numColor: '#FFFFFF'
    },
    6: {
      glow: 'rgba(56, 189, 248, 0.65)',
      rim1: '#F0F9FF',
      rim2: '#38BDF8',
      rim3: '#075985',
      accent: '#67E8F9',
      core1: '#0B2342',
      core2: '#050F20',
      labelColor: '#A5F3FC',
      numColor: '#FFFFFF'
    },
    7: {
      glow: 'rgba(16, 185, 129, 0.6)',
      rim1: '#D1FAE5',
      rim2: '#10B981',
      rim3: '#064E3B',
      accent: '#34D399',
      core1: '#092B22',
      core2: '#041410',
      labelColor: '#6EE7B7',
      numColor: '#FFFFFF'
    },
    8: {
      glow: 'rgba(251, 191, 36, 0.8)',
      rim1: '#FFFBEB',
      rim2: '#F59E0B',
      rim3: '#7C2D12',
      accent: '#F472B6',
      core1: '#2A103D',
      core2: '#11061D',
      labelColor: '#FDE047',
      numColor: '#FFFFFF'
    }
  }[levelNum];

  const rimGradId = `rim-${uid}`;
  const coreGradId = `core-${uid}`;
  const sheenGradId = `sheen-${uid}`;
  const accentGradId = `accent-${uid}`;

  // Clean star count by tier
  const starY = 98;

  return (
    <div
      onClick={onClick}
      style={{
        position: 'relative',
        width: dim.w,
        height: dim.h,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: showGlow ? `drop-shadow(0 6px 16px ${tierPalette.glow})` : 'none',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
        animation: animated ? 'badgeFloat 3.6s ease-in-out infinite' : 'none',
        flexShrink: 0
      }}
      className={`level-badge-container level-${levelNum} ${className}`}
    >
      <svg
        width={dim.w}
        height={dim.h}
        viewBox="0 0 120 136"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={rimGradId} x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor={tierPalette.rim1} />
            <stop offset="42%" stopColor={tierPalette.rim2} />
            <stop offset="100%" stopColor={tierPalette.rim3} />
          </linearGradient>

          <radialGradient id={coreGradId} cx="50%" cy="35%" r="68%">
            <stop offset="0%" stopColor={tierPalette.core1} />
            <stop offset="100%" stopColor={tierPalette.core2} />
          </radialGradient>

          <linearGradient id={sheenGradId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={accentGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={tierPalette.rim1} />
            <stop offset="100%" stopColor={tierPalette.accent} />
          </linearGradient>
        </defs>

        {/* LEVEL 1: Sleek Precision Octagon Medallion */}
        {levelNum === 1 && (
          <g>
            <polygon
              points="60,12 96,28 106,68 96,108 60,124 24,108 14,68 24,28"
              fill={`url(#${coreGradId})`}
              stroke={`url(#${rimGradId})`}
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <polygon
              points="60,20 89,33 97,68 89,103 60,116 31,103 23,68 31,33"
              fill="none"
              stroke={tierPalette.accent}
              strokeWidth="1.2"
              strokeOpacity="0.55"
            />
            <path d="M 31 33 L 60 20 L 89 33 L 94 56 Q 60 66 26 56 Z" fill={`url(#${sheenGradId})`} />
            <circle cx="60" cy="20" r="2.5" fill={tierPalette.accent} />
          </g>
        )}

        {/* LEVEL 2: Sculpted Bronze Heraldic Shield */}
        {levelNum === 2 && (
          <g>
            <path
              d="M 60 12 L 100 28 C 101 66 92 98 60 124 C 28 98 19 66 20 28 Z"
              fill={`url(#${coreGradId})`}
              stroke={`url(#${rimGradId})`}
              strokeWidth="4.8"
              strokeLinejoin="round"
            />
            <path
              d="M 60 21 L 91 34 C 92 64 84 91 60 113 C 36 91 28 64 29 34 Z"
              fill="none"
              stroke={tierPalette.rim1}
              strokeWidth="1.2"
              strokeOpacity="0.45"
            />
            <path d="M 29 34 L 60 21 L 91 34 L 91 58 Q 60 68 29 58 Z" fill={`url(#${sheenGradId})`} />
            <polygon points="60,16 64,23 56,23" fill={tierPalette.rim1} />
          </g>
        )}

        {/* LEVEL 3: Sterling Silver Crest with Precision Side Chevrons */}
        {levelNum === 3 && (
          <g>
            <path d="M 15 54 L 7 68 L 15 82" stroke={`url(#${rimGradId})`} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 105 54 L 113 68 L 105 82" stroke={`url(#${rimGradId})`} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d="M 60 12 L 99 30 L 94 92 L 60 124 L 26 92 L 21 30 Z"
              fill={`url(#${coreGradId})`}
              stroke={`url(#${rimGradId})`}
              strokeWidth="4.8"
              strokeLinejoin="round"
            />
            <path
              d="M 60 21 L 90 36 L 86 87 L 60 113 L 34 87 L 30 36 Z"
              fill="none"
              stroke={tierPalette.accent}
              strokeWidth="1.3"
              strokeOpacity="0.6"
            />
            <path d="M 30 36 L 60 21 L 90 36 L 88 58 Q 60 68 32 58 Z" fill={`url(#${sheenGradId})`} />
          </g>
        )}

        {/* LEVEL 4: Royal Gold Crowned Escutcheon */}
        {levelNum === 4 && (
          <g>
            {/* Refined Architectural Crown */}
            <path
              d="M 42 22 L 48 10 L 60 17 L 72 10 L 78 22 Z"
              fill={`url(#${rimGradId})`}
              stroke="#FFFBEB"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path
              d="M 60 16 L 102 32 C 101 70 90 100 60 125 C 30 100 19 70 18 32 Z"
              fill={`url(#${coreGradId})`}
              stroke={`url(#${rimGradId})`}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d="M 60 24 L 93 38 C 92 69 83 94 60 115 C 37 94 28 69 27 38 Z"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="1.3"
              strokeOpacity="0.55"
            />
            <path d="M 27 38 L 60 24 L 93 38 L 91 58 Q 60 68 29 58 Z" fill={`url(#${sheenGradId})`} />
          </g>
        )}

        {/* LEVEL 5: Platinum Champion — Sculpted Gold-Trimmed Hex Crest (Hero Active Tier) */}
        {levelNum === 5 && (
          <g>
            {/* Sleek Aerodynamic Side Wings */}
            <path
              d="M 18 48 L 4 42 L 10 58 L 2 66 L 14 78 L 20 84 Z"
              fill={`url(#${rimGradId})`}
              opacity="0.92"
            />
            <path
              d="M 102 48 L 116 42 L 110 58 L 118 66 L 106 78 L 100 84 Z"
              fill={`url(#${rimGradId})`}
              opacity="0.92"
            />
            {/* Primary Beveled Hexagon Frame */}
            <polygon
              points="60,11 102,35 102,94 60,124 18,94 18,35"
              fill={`url(#${coreGradId})`}
              stroke={`url(#${rimGradId})`}
              strokeWidth="5.2"
              strokeLinejoin="round"
            />
            {/* Inner Gold & Amethyst Hairline Frame */}
            <polygon
              points="60,19 94,39 94,89 60,115 26,89 26,39"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="1.4"
              strokeOpacity="0.7"
              strokeLinejoin="round"
            />
            {/* Recessed Diagonal Top Glass Specular */}
            <polygon points="60,19 94,39 94,58 26,58 26,39" fill={`url(#${sheenGradId})`} />
            {/* Crown Apex Jewel */}
            <polygon points="60,16 65,23 60,29 55,23" fill="#C084FC" stroke="#FFFBEB" strokeWidth="1" />
          </g>
        )}

        {/* LEVEL 6: Diamond Master — Faceted Prismatic Shield */}
        {levelNum === 6 && (
          <g>
            <polygon
              points="60,10 100,32 106,68 92,104 60,125 28,104 14,68 20,32"
              fill={`url(#${coreGradId})`}
              stroke={`url(#${rimGradId})`}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <polygon
              points="60,19 92,37 97,68 85,97 60,115 35,97 23,68 28,37"
              fill="none"
              stroke="#A5F3FC"
              strokeWidth="1.4"
              strokeOpacity="0.65"
            />
            <polygon points="60,19 92,37 97,58 23,58 28,37" fill={`url(#${sheenGradId})`} />
            {/* Top Diamond Crown Gem */}
            <polygon points="60,16 66,23 60,28 54,23" fill="#67E8F9" stroke="#FFFFFF" strokeWidth="1" />
          </g>
        )}

        {/* LEVEL 7: Elite Vanguard — Stealth Titanium Emerald Shield */}
        {levelNum === 7 && (
          <g>
            <path d="M 16 44 L 5 52 L 10 74 L 18 82" stroke={`url(#${rimGradId})`} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 104 44 L 115 52 L 110 74 L 102 82" stroke={`url(#${rimGradId})`} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <polygon
              points="60,12 101,32 95,94 60,125 25,94 19,32"
              fill={`url(#${coreGradId})`}
              stroke={`url(#${rimGradId})`}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <polygon
              points="60,20 92,37 87,89 60,115 33,89 28,37"
              fill="none"
              stroke="#34D399"
              strokeWidth="1.3"
              strokeOpacity="0.65"
            />
            <polygon points="60,20 92,37 90,57 30,57 28,37" fill={`url(#${sheenGradId})`} />
            <circle cx="60" cy="24" r="2.8" fill="#6EE7B7" />
          </g>
        )}

        {/* LEVEL 8: Apex Legend — Sovereign Crowned Solar Emblem */}
        {levelNum === 8 && (
          <g>
            {/* Sovereign Triple-Point Crown */}
            <path
              d="M 38 24 L 46 8 L 60 16 L 74 8 L 82 24 Z"
              fill={`url(#${rimGradId})`}
              stroke="#FFFBEB"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <circle cx="60" cy="10" r="3" fill="#F472B6" stroke="#FFFBEB" strokeWidth="1" />
            {/* Dual Solar Crest Wings */}
            <path d="M 17 48 L 3 40 L 9 60 L 2 70 L 16 84 Z" fill={`url(#${rimGradId})`} />
            <path d="M 103 48 L 117 40 L 111 60 L 118 70 L 104 84 Z" fill={`url(#${rimGradId})`} />
            {/* Sovereign Hexagon Core */}
            <polygon
              points="60,18 100,38 96,95 60,125 24,95 20,38"
              fill={`url(#${coreGradId})`}
              stroke={`url(#${rimGradId})`}
              strokeWidth="5.2"
              strokeLinejoin="round"
            />
            <polygon
              points="60,25 91,42 88,90 60,115 32,90 29,42"
              fill="none"
              stroke="#FDE047"
              strokeWidth="1.4"
              strokeOpacity="0.7"
            />
            <polygon points="60,25 91,42 90,60 30,60 29,42" fill={`url(#${sheenGradId})`} />
          </g>
        )}

        {/* ================= OPTICALLY CENTERED TYPOGRAPHY ================= */}
        {/* Safe Recessed Plate ensures zero collision with any frame lines */}
        <text
          x="60"
          y="50"
          fill={tierPalette.labelColor}
          fontSize="8.5"
          fontWeight="800"
          letterSpacing="2.4"
          textAnchor="middle"
          fontFamily="'Outfit', sans-serif"
        >
          LEVEL
        </text>

        <text
          x="60"
          y="83"
          fill={tierPalette.numColor}
          fontSize="35"
          fontWeight="900"
          letterSpacing="-1"
          textAnchor="middle"
          fontFamily="'Outfit', sans-serif"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {numStr}
        </text>

        {/* Bottom Prestige Pips */}
        {levelNum >= 3 && (
          <g opacity="0.9">
            <circle cx="60" cy={starY} r="2.2" fill={tierPalette.rim1} />
            {levelNum >= 5 && (
              <>
                <circle cx="51" cy={starY - 1} r="1.6" fill={tierPalette.accent} />
                <circle cx="69" cy={starY - 1} r="1.6" fill={tierPalette.accent} />
              </>
            )}
            {levelNum >= 7 && (
              <>
                <circle cx="43" cy={starY - 3} r="1.3" fill={tierPalette.rim1} opacity="0.7" />
                <circle cx="77" cy={starY - 3} r="1.3" fill={tierPalette.rim1} opacity="0.7" />
              </>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};

export default LevelBadge;
