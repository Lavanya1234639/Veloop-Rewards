import React, { useId } from 'react';

/**
 * VELOOP Rewards - 3D Metallic Gaming Rank Emblems (Levels 01 - 15)
 * Multi-layered 3D extruded bevels, brushed platinum/gold/diamond surfaces,
 * recessed dark enamel cores, faceted crown jewels, and embossed metallic typography.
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
      name: 'Rookie Loop',
      glow: 'rgba(56, 189, 248, 0.42)',
      rim: ['#F1F5F9', '#94A3B8', '#475569', '#1E293B'],
      depth: '#0F172A',
      wing: ['#CBD5E1', '#64748B', '#334155'],
      core: ['#1E293B', '#090E1A'],
      gem: ['#E0F2FE', '#38BDF8', '#0284C7'],
      numGrad: ['#FFFFFF', '#BAE6FD', '#7DD3FC'],
      label: '#7DD3FC',
      stars: 1
    },
    2: {
      name: 'Bronze Scout',
      glow: 'rgba(217, 119, 6, 0.48)',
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
      name: 'Silver Striker',
      glow: 'rgba(148, 163, 184, 0.5)',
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
      name: 'Gold Achiever',
      glow: 'rgba(245, 158, 11, 0.6)',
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
      name: 'Platinum Champion',
      glow: 'rgba(192, 132, 252, 0.58)',
      rim: ['#FFFFFF', '#E2E8F0', '#FDE68A', '#94A3B8'],
      depth: '#2E1A47',
      wing: ['#FFFFFF', '#CBD5E1', '#F59E0B'],
      core: ['#261945', '#0D091C'],
      gem: ['#F5D0FE', '#C084FC', '#7E22CE'],
      numGrad: ['#FFFFFF', '#F8FAFC', '#FDE68A'],
      label: '#FDE68A',
      stars: 3
    },
    6: {
      name: 'Diamond Master',
      glow: 'rgba(56, 189, 248, 0.68)',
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
      name: 'Elite Vanguard',
      glow: 'rgba(16, 185, 129, 0.62)',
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
      name: 'Apex Legend',
      glow: 'rgba(251, 191, 36, 0.75)',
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
      name: 'Nova Architect',
      glow: 'rgba(129, 140, 248, 0.65)',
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
      name: 'Quantum Sentinel',
      glow: 'rgba(192, 132, 252, 0.72)',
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
      name: 'Obsidian Paragon',
      glow: 'rgba(45, 212, 191, 0.68)',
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
      name: 'Aether Monarch',
      glow: 'rgba(251, 113, 133, 0.68)',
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
      name: 'Astral Luminary',
      glow: 'rgba(56, 189, 248, 0.74)',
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
      name: 'Chronos Guardian',
      glow: 'rgba(250, 204, 21, 0.75)',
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
      name: 'VELOOP Immortal',
      glow: 'rgba(251, 191, 36, 0.88)',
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

  // Distinct shield silhouettes across tier groups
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
        filter: showGlow ? `drop-shadow(0 8px 18px ${p.glow})` : 'none',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
        animation: animated ? 'badgeFloat 3.6s ease-in-out infinite' : 'none',
        flexShrink: 0
      }}
      className={`level-badge-container level-${levelNum} ${className}`}
    >
      <svg width={dim.w} height={dim.h} viewBox="0 0 140 156" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Multi-stop 3D Brushed Metal Rim */}
          <linearGradient id={rimId} x1="12%" y1="4%" x2="88%" y2="96%">
            <stop offset="0%" stopColor={p.rim[0]} />
            <stop offset="28%" stopColor={p.rim[1]} />
            <stop offset="68%" stopColor={p.rim[2]} />
            <stop offset="100%" stopColor={p.rim[3]} />
          </linearGradient>

          {/* Left & Right 3D Wing Gradients */}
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

          {/* Deep Recessed Obsidian Enamel Core */}
          <radialGradient id={coreId} cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor={p.core[0]} />
            <stop offset="100%" stopColor={p.core[1]} />
          </radialGradient>

          {/* Faceted Gem Gradient */}
          <linearGradient id={gemId} x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor={p.gem[0]} />
            <stop offset="50%" stopColor={p.gem[1]} />
            <stop offset="100%" stopColor={p.gem[2]} />
          </linearGradient>

          {/* Embossed Number Metallic Fill */}
          <linearGradient id={numId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={p.numGrad[0]} />
            <stop offset="52%" stopColor={p.numGrad[1]} />
            <stop offset="100%" stopColor={p.numGrad[2]} />
          </linearGradient>

          {/* Top Glass Specular Glare */}
          <linearGradient id={glassId} x1="20%" y1="0%" x2="65%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* ============ PLATINUM CHAMPION (LEVEL 05) HERO 3D CREST ============ */}
        {variant === 'platinum-hero' && (
          <g>
            {/* Layered 3D Swept Metallic Wings */}
            <path d="M 28 50 L 4 38 L 14 58 L 6 68 L 18 76 L 12 86 L 28 95 Z" fill={p.depth} transform="translate(0,3)" opacity="0.7" />
            <path d="M 112 50 L 136 38 L 126 58 L 134 68 L 122 76 L 128 86 L 112 95 Z" fill={p.depth} transform="translate(0,3)" opacity="0.7" />

            <path d="M 28 50 L 4 38 L 14 58 L 6 68 L 18 76 L 12 86 L 28 95 Z" fill={`url(#${wingIdL})`} stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.6" strokeLinejoin="round" />
            <path d="M 112 50 L 136 38 L 126 58 L 134 68 L 122 76 L 128 86 L 112 95 Z" fill={`url(#${wingIdR})`} stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.6" strokeLinejoin="round" />
            {/* Gold Wing Accent Blades */}
            <path d="M 25 58 L 10 52 L 22 66 Z" fill="#FDE68A" opacity="0.85" />
            <path d="M 115 58 L 130 52 L 118 66 Z" fill="#FDE68A" opacity="0.85" />

            {/* Sovereign Crown Points */}
            <path d="M 48 26 L 56 10 L 70 18 L 84 10 L 92 26 Z" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="1" strokeLinejoin="round" />

            {/* 3D Extruded Bottom Depth Bevel */}
            <polygon points="70,18 116,42 114,104 70,142 26,104 24,42" fill={p.depth} transform="translate(0,5)" />

            {/* Outer Brushed Platinum & Gold Bevel Frame */}
            <polygon
              points="70,18 116,42 114,104 70,142 26,104 24,42"
              fill={`url(#${rimId})`}
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeOpacity="0.75"
              strokeLinejoin="round"
            />

            {/* Recessed Inner Bevel Shadow */}
            <polygon points="70,25 109,46 107,100 70,134 33,100 31,46" fill="#080614" />

            {/* Enamel Core Plate */}
            <polygon
              points="70,28 106,48 104,98 70,130 36,98 34,48"
              fill={`url(#${coreId})`}
              stroke="#FDE68A"
              strokeWidth="1.4"
              strokeOpacity="0.75"
              strokeLinejoin="round"
            />

            {/* Subtle Etched Tactical Lines */}
            <path d="M 40 60 L 100 60 M 42 102 L 98 102" stroke="#C084FC" strokeWidth="0.8" strokeOpacity="0.25" />

            {/* Top Glass Specular */}
            <polygon points="70,28 106,48 105,68 35,68 34,48" fill={`url(#${glassId})`} />

            {/* Faceted Royal Amethyst Crown Jewel */}
            <polygon points="70,15 78,24 70,34 62,24" fill={`url(#${gemId})`} stroke="#FFFFFF" strokeWidth="1" />
            <polygon points="70,15 74,24 70,29 66,24" fill="#FFFFFF" opacity="0.45" />
          </g>
        )}

        {/* ============ DIAMOND MASTER (LEVEL 06) 3D FACETED OCTAGON ============ */}
        {variant === 'diamond' && (
          <g>
            <path d="M 24 52 L 8 68 L 24 88 Z" fill={`url(#${wingIdL})`} />
            <path d="M 116 52 L 132 68 L 116 88 Z" fill={`url(#${wingIdR})`} />
            <polygon points="70,14 112,34 122,74 108,116 70,142 32,116 18,74 28,34" fill={p.depth} transform="translate(0,5)" />
            <polygon points="70,14 112,34 122,74 108,116 70,142 32,116 18,74 28,34" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.8" strokeLinejoin="round" />
            <polygon points="70,22 105,39 113,74 101,110 70,133 39,110 27,74 35,39" fill="#040D1B" />
            <polygon points="70,25 102,41 110,74 99,108 70,129 41,108 30,74 38,41" fill={`url(#${coreId})`} stroke="#67E8F9" strokeWidth="1.3" strokeOpacity="0.7" />
            <polygon points="70,25 102,41 108,68 32,68 38,41" fill={`url(#${glassId})`} />
            <polygon points="70,11 78,22 70,31 62,22" fill={`url(#${gemId})`} stroke="#FFFFFF" strokeWidth="1" />
          </g>
        )}

        {/* ============ SOVEREIGN CROWNED WINGED CREST (LEVELS 08–15) ============ */}
        {variant === 'sovereign' && (
          <g>
            <path d="M 26 48 L 3 38 L 13 62 L 5 76 L 24 92 Z" fill={`url(#${wingIdL})`} stroke="#FFFFFF" strokeWidth="0.8" strokeOpacity="0.5" />
            <path d="M 114 48 L 137 38 L 127 62 L 135 76 L 116 92 Z" fill={`url(#${wingIdR})`} stroke="#FFFFFF" strokeWidth="0.8" strokeOpacity="0.5" />
            <path d="M 46 26 L 54 9 L 70 18 L 86 9 L 94 26 Z" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="1" />
            <polygon points="70,20 114,42 110,104 70,142 30,104 26,42" fill={p.depth} transform="translate(0,5)" />
            <polygon points="70,20 114,42 110,104 70,142 30,104 26,42" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.7" strokeLinejoin="round" />
            <polygon points="70,28 106,47 102,99 70,132 38,99 34,47" fill={`url(#${coreId})`} stroke={p.label} strokeWidth="1.2" strokeOpacity="0.65" />
            <polygon points="70,28 106,47 104,68 36,68 34,47" fill={`url(#${glassId})`} />
            <polygon points="70,14 77,23 70,32 63,23" fill={`url(#${gemId})`} stroke="#FFFFFF" strokeWidth="1" />
          </g>
        )}

        {/* ============ 3D SHIELD (LEVELS 01–02) ============ */}
        {variant === 'shield' && (
          <g>
            <path d="M 70 16 L 114 34 C 115 76 105 112 70 142 C 35 112 25 76 26 34 Z" fill={p.depth} transform="translate(0,5)" />
            <path d="M 70 16 L 114 34 C 115 76 105 112 70 142 C 35 112 25 76 26 34 Z" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="1.1" strokeOpacity="0.65" strokeLinejoin="round" />
            <path d="M 70 25 L 105 40 C 106 74 97 104 70 130 C 43 104 34 74 35 40 Z" fill={`url(#${coreId})`} stroke={p.label} strokeWidth="1.2" strokeOpacity="0.55" />
            <path d="M 35 40 L 70 25 L 105 40 L 105 66 Q 70 76 35 66 Z" fill={`url(#${glassId})`} />
            <polygon points="70,19 76,27 70,34 64,27" fill={`url(#${gemId})`} stroke="#FFFFFF" strokeWidth="0.9" />
          </g>
        )}

        {/* ============ 3D CREST (LEVELS 03, 04, 07) ============ */}
        {variant === 'crest' && (
          <g>
            <path d="M 20 56 L 8 70 L 20 86" stroke={`url(#${wingIdL})`} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 120 56 L 132 70 L 120 86" stroke={`url(#${wingIdR})`} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <polygon points="70,16 114,36 108,104 70,142 32,104 26,36" fill={p.depth} transform="translate(0,5)" />
            <polygon points="70,16 114,36 108,104 70,142 32,104 26,36" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="1.1" strokeOpacity="0.7" strokeLinejoin="round" />
            <polygon points="70,25 105,42 100,99 70,131 40,99 35,42" fill={`url(#${coreId})`} stroke={p.label} strokeWidth="1.2" strokeOpacity="0.6" />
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

        {/* Shadow layer for embossed depth */}
        <text
          x="70"
          y="99"
          fill="#000000"
          fillOpacity="0.65"
          fontSize="41"
          fontWeight="900"
          letterSpacing="-1.5"
          textAnchor="middle"
          fontFamily="'Outfit', sans-serif"
          transform="translate(0, 2.5)"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {numStr}
        </text>

        {/* Main metallic number face */}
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

        {/* Bottom 3D Star Pips */}
        <g>
          {starPositions.map((cx, i) => (
            <polygon
              key={i}
              points={`${cx},111 ${cx + 2.2},114.5 ${cx},118 ${cx - 2.2},114.5`}
              fill={i === Math.floor(starPositions.length / 2) ? p.rim[0] : p.gem[1]}
            />
          ))}
        </g>
      </svg>
    </div>
  );
};

export default LevelBadge;
