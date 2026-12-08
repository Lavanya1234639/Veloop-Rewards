import React, { useId } from 'react';

/**
 * VELOOP Rewards - Premium 3D Collectible Gaming Rank Emblems (Levels 01 - 15)
 * Multi-layered 3D extruded bevels, engraved sunburst enamel core, multi-blade wings,
 * faceted crown jewels, and animated metallic sheen.
 */
export const LevelBadge = ({
  level = 5,
  size = 'default',
  state = 'unlocked', // 'unlocked' | 'current' | 'locked'
  showGlow = true,
  animated = false,
  className = '',
  onClick
}) => {
  const uid = useId().replace(/:/g, '');
  const levelNum = Math.max(1, Math.min(15, Number(level) || 1));
  const numStr = String(levelNum).padStart(2, '0');

  const sizeMap = {
    xs: { w: 48, h: 54 },
    small: { w: 72, h: 80 },
    default: { w: 102, h: 114 },
    large: { w: 138, h: 154 },
    hero: { w: 176, h: 196 }
  };
  const dim = sizeMap[size] || sizeMap.default;

  const palettes = {
    1: {
      glow: 'rgba(56, 189, 248, 0.44)',
      rim: ['#F8FAFC', '#94A3B8', '#475569', '#1E293B'],
      depth: '#0F172A',
      wing: ['#E2E8F0', '#64748B', '#334155'],
      core: ['#1E293B', '#090E1A'],
      gem: ['#E0F2FE', '#38BDF8', '#0284C7'],
      numGrad: ['#FFFFFF', '#BAE6FD', '#7DD3FC'],
      label: '#7DD3FC',
      stars: 1
    },
    2: {
      glow: 'rgba(217, 119, 6, 0.5)',
      rim: ['#FFEDD5', '#F59E0B', '#B45309', '#451A03'],
      depth: '#271002',
      wing: ['#FDBA74', '#C2410C', '#7C2D12'],
      core: ['#2A160B', '#110804'],
      gem: ['#FEF3C7', '#F59E0B', '#92400E'],
      numGrad: ['#FFFBEB', '#FED7AA', '#F59E0B'],
      label: '#FDBA74',
      stars: 2
    },
    3: {
      glow: 'rgba(148, 163, 184, 0.52)',
      rim: ['#FFFFFF', '#E2E8F0', '#94A3B8', '#334155'],
      depth: '#1E293B',
      wing: ['#FFFFFF', '#CBD5E1', '#475569'],
      core: ['#1E293B', '#0B1120'],
      gem: ['#E0F2FE', '#7DD3FC', '#0369A1'],
      numGrad: ['#FFFFFF', '#F1F5F9', '#CBD5E1'],
      label: '#BAE6FD',
      stars: 2
    },
    4: {
      glow: 'rgba(245, 158, 11, 0.62)',
      rim: ['#FEF9C3', '#FBBF24', '#D97706', '#78350F'],
      depth: '#451A03',
      wing: ['#FEF08A', '#F59E0B', '#B45309'],
      core: ['#2C1D08', '#120C03'],
      gem: ['#FFE4E6', '#FB7185', '#BE123C'],
      numGrad: ['#FFFFFF', '#FEF08A', '#F59E0B'],
      label: '#FDE047',
      stars: 3
    },
    5: {
      glow: 'rgba(192, 132, 252, 0.65)',
      rim: ['#FFFFFF', '#F1F5F9', '#FDE68A', '#94A3B8'],
      depth: '#271440',
      wing: ['#FFFFFF', '#E2E8F0', '#F59E0B'],
      core: ['#2A1A4C', '#0C081B'],
      gem: ['#FAF5FF', '#D946EF', '#7E22CE'],
      numGrad: ['#FFFFFF', '#F8FAFC', '#FDE68A'],
      label: '#FDE68A',
      stars: 3
    },
    6: {
      glow: 'rgba(56, 189, 248, 0.72)',
      rim: ['#F0F9FF', '#7DD3FC', '#0EA5E9', '#075985'],
      depth: '#082F49',
      wing: ['#E0F2FE', '#38BDF8', '#0369A1'],
      core: ['#0C2748', '#051022'],
      gem: ['#FFFFFF', '#67E8F9', '#0284C7'],
      numGrad: ['#FFFFFF', '#E0F2FE', '#38BDF8'],
      label: '#A5F3FC',
      stars: 4
    },
    7: {
      glow: 'rgba(16, 185, 129, 0.65)',
      rim: ['#D1FAE5', '#34D399', '#059669', '#064E3B'],
      depth: '#022C22',
      wing: ['#A7F3D0', '#10B981', '#065F46'],
      core: ['#092C23', '#041410'],
      gem: ['#ECFDF5', '#34D399', '#047857'],
      numGrad: ['#FFFFFF', '#D1FAE5', '#34D399'],
      label: '#6EE7B7',
      stars: 4
    },
    8: {
      glow: 'rgba(251, 191, 36, 0.78)',
      rim: ['#FFFBEB', '#FBBF24', '#F472B6', '#7C2D12'],
      depth: '#431407',
      wing: ['#FEF08A', '#F59E0B', '#DB2777'],
      core: ['#2F1242', '#12061D'],
      gem: ['#FCE7F3', '#F472B6', '#BE185D'],
      numGrad: ['#FFFFFF', '#FEF08A', '#FBBF24'],
      label: '#FDE047',
      stars: 5
    },
    9: {
      glow: 'rgba(129, 140, 248, 0.68)',
      rim: ['#EEF2FF', '#A5B4FC', '#6366F1', '#312E81'],
      depth: '#1E1B4B',
      wing: ['#E0E7FF', '#818CF8', '#4338CA'],
      core: ['#171C42', '#0A0D24'],
      gem: ['#E0F2FE', '#38BDF8', '#4F46E5'],
      numGrad: ['#FFFFFF', '#E0E7FF', '#A5B4FC'],
      label: '#C7D2FE',
      stars: 4
    },
    10: {
      glow: 'rgba(192, 132, 252, 0.74)',
      rim: ['#FAF5FF', '#D8B4FE', '#9333EA', '#581C87'],
      depth: '#3B0764',
      wing: ['#F3E8FF', '#C084FC', '#7E22CE'],
      core: ['#25103B', '#10071C'],
      gem: ['#FEF9C3', '#FBBF24', '#D97706'],
      numGrad: ['#FFFFFF', '#F3E8FF', '#D8B4FE'],
      label: '#E9D5FF',
      stars: 5
    },
    11: {
      glow: 'rgba(45, 212, 191, 0.7)',
      rim: ['#CCFBF1', '#5EEAD4', '#0D9488', '#134E4A'],
      depth: '#042F2E',
      wing: ['#99F6E4', '#14B8A6', '#0F766E'],
      core: ['#0B2928', '#051414'],
      gem: ['#F0FDFA', '#2DD4BF', '#0F766E'],
      numGrad: ['#FFFFFF', '#CCFBF1', '#5EEAD4'],
      label: '#99F6E4',
      stars: 4
    },
    12: {
      glow: 'rgba(251, 113, 133, 0.7)',
      rim: ['#FFF1F2', '#FDA4AF', '#E11D48', '#881337'],
      depth: '#4C0519',
      wing: ['#FFE4E6', '#FB7185', '#BE123C'],
      core: ['#2D0F1E', '#15060E'],
      gem: ['#FEF9C3', '#FDE047', '#D97706'],
      numGrad: ['#FFFFFF', '#FFE4E6', '#FDA4AF'],
      label: '#FECDD3',
      stars: 5
    },
    13: {
      glow: 'rgba(56, 189, 248, 0.76)',
      rim: ['#F0F9FF', '#BAE6FD', '#0284C7', '#0C4A6E'],
      depth: '#082F49',
      wing: ['#E0F2FE', '#7DD3FC', '#0369A1'],
      core: ['#102542', '#071121'],
      gem: ['#F5D0FE', '#E879F9', '#A21CAF'],
      numGrad: ['#FFFFFF', '#E0F2FE', '#7DD3FC'],
      label: '#BAE6FD',
      stars: 5
    },
    14: {
      glow: 'rgba(250, 204, 21, 0.78)',
      rim: ['#FEFCE8', '#FDE047', '#CA8A04', '#713F12'],
      depth: '#422006',
      wing: ['#FEF9C3', '#FACC15', '#A16207'],
      core: ['#281F09', '#120E04'],
      gem: ['#E0F2FE', '#38BDF8', '#0284C7'],
      numGrad: ['#FFFFFF', '#FEF08A', '#FACC15'],
      label: '#FEF08A',
      stars: 5
    },
    15: {
      glow: 'rgba(251, 191, 36, 0.9)',
      rim: ['#FFFFFF', '#FEF08A', '#F59E0B', '#92400E'],
      depth: '#3B0764',
      wing: ['#FFFFFF', '#FDE047', '#C084FC'],
      core: ['#2E104D', '#0E071B'],
      gem: ['#FFFFFF', '#C084FC', '#F59E0B'],
      numGrad: ['#FFFFFF', '#FEF9C3', '#FBBF24'],
      label: '#FEF08A',
      stars: 5
    }
  };

  const p = palettes[levelNum];
  const rimId = `rim3d-${uid}`;
  const wingIdL = `wingL-${uid}`;
  const wingIdR = `wingR-${uid}`;
  const coreId = `core3d-${uid}`;
  const gemId = `gem3d-${uid}`;
  const numId = `num3d-${uid}`;
  const glassId = `glass3d-${uid}`;
  const clipId = `coreClip-${uid}`;

  const variant =
    levelNum === 5
      ? 'platinum-hero'
      : levelNum === 6
        ? 'diamond'
        : levelNum >= 8
          ? 'sovereign'
          : levelNum <= 2
            ? 'shield'
            : 'crest';

  const starPositions =
    p.stars === 1
      ? [70]
      : p.stars === 2
        ? [62, 78]
        : p.stars === 3
          ? [56, 70, 84]
          : p.stars === 4
            ? [51, 63, 77, 89]
            : [46, 58, 70, 82, 94];

  const isLocked = state === 'locked';
  const isCurrent = state === 'current';

  const filterStyle = isLocked
    ? 'grayscale(0.68) brightness(0.72) drop-shadow(0 4px 10px rgba(0, 0, 0, 0.5))'
    : showGlow
      ? `drop-shadow(0 ${isCurrent ? '10px 24px' : '8px 18px'} ${p.glow})`
      : 'none';

  return (
    <div
      onClick={onClick}
      style={{
        position: 'relative',
        width: className.includes('responsive-hero-badge') ? undefined : dim.w,
        height: className.includes('responsive-hero-badge') ? undefined : dim.h,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: filterStyle,
        opacity: isLocked ? 0.84 : 1,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.25s ease',
        animation: animated && !isLocked ? 'badgeFloat 3.6s ease-in-out infinite' : 'none',
        flexShrink: 0
      }}
      className={`level-badge-container level-${levelNum} level-state-${state} ${className}`}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 140 156"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block', width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id={rimId} x1="12%" y1="4%" x2="88%" y2="96%">
            <stop offset="0%" stopColor={p.rim[0]} />
            <stop offset="28%" stopColor={p.rim[1]} />
            <stop offset="68%" stopColor={p.rim[2]} />
            <stop offset="100%" stopColor={p.rim[3]} />
          </linearGradient>

          <linearGradient id={wingIdL} x1="0%" y1="10%" x2="100%" y2="90%">
            <stop offset="0%" stopColor={p.wing[0]} />
            <stop offset="55%" stopColor={p.wing[1]} />
            <stop offset="100%" stopColor={p.wing[2]} />
          </linearGradient>
          <linearGradient id={wingIdR} x1="100%" y1="10%" x2="0%" y2="90%">
            <stop offset="0%" stopColor={p.wing[0]} />
            <stop offset="55%" stopColor={p.wing[1]} />
            <stop offset="100%" stopColor={p.wing[2]} />
          </linearGradient>

          <radialGradient id={coreId} cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor={p.core[0]} />
            <stop offset="100%" stopColor={p.core[1]} />
          </radialGradient>

          <linearGradient id={gemId} x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor={p.gem[0]} />
            <stop offset="50%" stopColor={p.gem[1]} />
            <stop offset="100%" stopColor={p.gem[2]} />
          </linearGradient>

          <linearGradient id={numId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={p.numGrad[0]} />
            <stop offset="52%" stopColor={p.numGrad[1]} />
            <stop offset="100%" stopColor={p.numGrad[2]} />
          </linearGradient>

          <linearGradient id={glassId} x1="20%" y1="0%" x2="65%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <clipPath id={clipId}>
            <polygon points="70,28 106,48 104,98 70,130 36,98 34,48" />
          </clipPath>
        </defs>

        {/* Subtle Engraved Sunburst Halo behind Active/Hero Emblems */}
        {animated && (
          <circle
            cx="70"
            cy="78"
            r="56"
            stroke={p.label}
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        )}

        {/* ============ PLATINUM CHAMPION (LEVEL 05) HERO 3D CREST ============ */}
        {variant === 'platinum-hero' && (
          <g>
            {/* Multi-Blade 3D Wing Drop Shadows */}
            <path d="M 30 46 L 2 32 L 12 52 L 3 62 L 16 71 L 8 81 L 28 95 Z" fill={p.depth} transform="translate(0,4)" opacity="0.75" />
            <path d="M 110 46 L 138 32 L 128 52 L 137 62 L 124 71 L 132 81 L 112 95 Z" fill={p.depth} transform="translate(0,4)" opacity="0.75" />

            {/* Multi-Blade Brushed Platinum Wings */}
            <path d="M 30 46 L 2 32 L 12 52 L 3 62 L 16 71 L 8 81 L 28 95 Z" fill={`url(#${wingIdL})`} stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.7" strokeLinejoin="round" />
            <path d="M 110 46 L 138 32 L 128 52 L 137 62 L 124 71 L 132 81 L 112 95 Z" fill={`url(#${wingIdR})`} stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.7" strokeLinejoin="round" />

            {/* Gold Inner Wing Feather Highlights */}
            <path d="M 27 54 L 8 46 L 22 62 Z" fill="#FDE68A" opacity="0.92" />
            <path d="M 113 54 L 132 46 L 118 62 Z" fill="#FDE68A" opacity="0.92" />
            <path d="M 26 70 L 11 67 L 23 79 Z" fill="#C084FC" opacity="0.75" />
            <path d="M 114 70 L 129 67 L 117 79 Z" fill="#C084FC" opacity="0.75" />

            {/* Sovereign Crown Points */}
            <path d="M 46 27 L 55 8 L 70 17 L 85 8 L 94 27 Z" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="1.1" strokeLinejoin="round" />

            {/* 3D Extruded Bottom Depth Rim */}
            <polygon points="70,18 116,42 114,104 70,142 26,104 24,42" fill={p.depth} transform="translate(0,5.5)" />

            {/* Outer Brushed Platinum & Gold Bevel Frame */}
            <polygon
              points="70,18 116,42 114,104 70,142 26,104 24,42"
              fill={`url(#${rimId})`}
              stroke="#FFFFFF"
              strokeWidth="1.3"
              strokeOpacity="0.85"
              strokeLinejoin="round"
            />

            {/* Recessed Inner Bevel Shadow */}
            <polygon points="70,25 109,46 107,100 70,134 33,100 31,46" fill="#070512" />

            {/* Enamel Core Plate */}
            <polygon
              points="70,28 106,48 104,98 70,130 36,98 34,48"
              fill={`url(#${coreId})`}
              stroke="#FDE68A"
              strokeWidth="1.5"
              strokeOpacity="0.82"
              strokeLinejoin="round"
            />

            {/* Engraved Radial Sunburst inside Core */}
            <g clipPath={`url(#${clipId})`} opacity="0.16">
              {[...Array(12)].map((_, idx) => (
                <line
                  key={idx}
                  x1="70"
                  y1="78"
                  x2={70 + 60 * Math.cos((idx * 30 * Math.PI) / 180)}
                  y2={78 + 60 * Math.sin((idx * 30 * Math.PI) / 180)}
                  stroke="#FDE68A"
                  strokeWidth="1.2"
                />
              ))}
            </g>

            {/* Top Glass Specular */}
            <polygon points="70,28 106,48 105,68 35,68 34,48" fill={`url(#${glassId})`} />

            {/* Faceted Royal Amethyst Crown Jewel */}
            <polygon points="70,14 79,24 70,35 61,24" fill={`url(#${gemId})`} stroke="#FFFFFF" strokeWidth="1.1" />
            <polygon points="70,14 74.5,24 70,30 65.5,24" fill="#FFFFFF" opacity="0.52" />
          </g>
        )}

        {/* ============ DIAMOND MASTER (LEVEL 06) 3D FACETED OCTAGON ============ */}
        {variant === 'diamond' && (
          <g>
            <path d="M 24 52 L 6 68 L 24 88 Z" fill={`url(#${wingIdL})`} stroke="#FFFFFF" strokeWidth="0.8" strokeOpacity="0.6" />
            <path d="M 116 52 L 134 68 L 116 88 Z" fill={`url(#${wingIdR})`} stroke="#FFFFFF" strokeWidth="0.8" strokeOpacity="0.6" />
            <polygon points="70,14 112,34 122,74 108,116 70,142 32,116 18,74 28,34" fill={p.depth} transform="translate(0,5.5)" />
            <polygon points="70,14 112,34 122,74 108,116 70,142 32,116 18,74 28,34" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="1.3" strokeOpacity="0.85" strokeLinejoin="round" />
            <polygon points="70,22 105,39 113,74 101,110 70,133 39,110 27,74 35,39" fill="#040D1B" />
            <polygon points="70,25 102,41 110,74 99,108 70,129 41,108 30,74 38,41" fill={`url(#${coreId})`} stroke="#67E8F9" strokeWidth="1.4" strokeOpacity="0.75" />
            <polygon points="70,25 102,41 108,68 32,68 38,41" fill={`url(#${glassId})`} />
            <polygon points="70,10 79,22 70,32 61,22" fill={`url(#${gemId})`} stroke="#FFFFFF" strokeWidth="1.1" />
          </g>
        )}

        {/* ============ SOVEREIGN CROWNED WINGED CREST (LEVELS 08–15) ============ */}
        {variant === 'sovereign' && (
          <g>
            <path d="M 26 48 L 3 38 L 13 62 L 5 76 L 24 92 Z" fill={`url(#${wingIdL})`} stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.55" />
            <path d="M 114 48 L 137 38 L 127 62 L 135 76 L 116 92 Z" fill={`url(#${wingIdR})`} stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.55" />
            <path d="M 46 26 L 54 9 L 70 18 L 86 9 L 94 26 Z" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="1" />
            <polygon points="70,20 114,42 110,104 70,142 30,104 26,42" fill={p.depth} transform="translate(0,5.5)" />
            <polygon points="70,20 114,42 110,104 70,142 30,104 26,42" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.75" strokeLinejoin="round" />
            <polygon points="70,28 106,47 102,99 70,132 38,99 34,47" fill={`url(#${coreId})`} stroke={p.label} strokeWidth="1.3" strokeOpacity="0.7" />
            <polygon points="70,28 106,47 104,68 36,68 34,47" fill={`url(#${glassId})`} />
            <polygon points="70,14 77,23 70,32 63,23" fill={`url(#${gemId})`} stroke="#FFFFFF" strokeWidth="1" />
          </g>
        )}

        {/* ============ 3D SHIELD (LEVELS 01–02) ============ */}
        {variant === 'shield' && (
          <g>
            <path d="M 70 16 L 114 34 C 115 76 105 112 70 142 C 35 112 25 76 26 34 Z" fill={p.depth} transform="translate(0,5.5)" />
            <path d="M 70 16 L 114 34 C 115 76 105 112 70 142 C 35 112 25 76 26 34 Z" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.7" strokeLinejoin="round" />
            <path d="M 70 25 L 105 40 C 106 74 97 104 70 130 C 43 104 34 74 35 40 Z" fill={`url(#${coreId})`} stroke={p.label} strokeWidth="1.2" strokeOpacity="0.6" />
            <path d="M 35 40 L 70 25 L 105 40 L 105 66 Q 70 76 35 66 Z" fill={`url(#${glassId})`} />
            <polygon points="70,19 76,27 70,34 64,27" fill={`url(#${gemId})`} stroke="#FFFFFF" strokeWidth="0.9" />
          </g>
        )}

        {/* ============ 3D CREST (LEVELS 03, 04, 07) ============ */}
        {variant === 'crest' && (
          <g>
            <path d="M 20 56 L 8 70 L 20 86" stroke={`url(#${wingIdL})`} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 120 56 L 132 70 L 120 86" stroke={`url(#${wingIdR})`} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
            <polygon points="70,16 114,36 108,104 70,142 32,104 26,36" fill={p.depth} transform="translate(0,5.5)" />
            <polygon points="70,16 114,36 108,104 70,142 32,104 26,36" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.75" strokeLinejoin="round" />
            <polygon points="70,25 105,42 100,99 70,131 40,99 35,42" fill={`url(#${coreId})`} stroke={p.label} strokeWidth="1.2" strokeOpacity="0.65" />
            <polygon points="70,25 105,42 103,66 37,66 35,42" fill={`url(#${glassId})`} />
            <polygon points="70,18 76,26 70,33 64,26" fill={`url(#${gemId})`} stroke="#FFFFFF" strokeWidth="0.9" />
          </g>
        )}

        {/* ============ 3D EMBOSSED TYPOGRAPHY ============ */}
        <text
          x="70"
          y="58"
          fill={p.label}
          fontSize="9"
          fontWeight="900"
          letterSpacing="2.8"
          textAnchor="middle"
          fontFamily="'Outfit', sans-serif"
        >
          LEVEL
        </text>

        <text
          x="70"
          y="99"
          fill="#000000"
          fillOpacity="0.72"
          fontSize="41"
          fontWeight="900"
          letterSpacing="-1.5"
          textAnchor="middle"
          fontFamily="'Outfit', sans-serif"
          transform="translate(0, 2.8)"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {numStr}
        </text>

        <text
          x="70"
          y="99"
          fill={`url(#${numId})`}
          fontSize="41"
          fontWeight="900"
          letterSpacing="-1.5"
          textAnchor="middle"
          fontFamily="'Outfit', sans-serif"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {numStr}
        </text>

        <g>
          {starPositions.map((cx, i) => (
            <polygon
              key={i}
              points={`${cx},111 ${cx + 2.3},114.8 ${cx},118.5 ${cx - 2.3},114.8`}
              fill={i === Math.floor(starPositions.length / 2) ? p.rim[0] : p.gem[1]}
            />
          ))}
        </g>
      </svg>
    </div>
  );
};

export default LevelBadge;
