import React from 'react';

/**
 * Ultra-Premium Distinct Level Badges (Levels 01 - 08)
 * Each level possesses its own unique silhouette, metal finish, gemstone core, and heraldic embellishments.
 */
export const LevelBadge = ({ 
  level = 5, 
  size = 'default', 
  showGlow = true, 
  animated = false,
  className = '',
  onClick
}) => {
  const levelNum = Number(level) || 1;
  const numStr = String(levelNum).padStart(2, '0');

  // Dimension scaling
  const sizeMap = {
    small: { w: 64, h: 74, numSize: 18, labelSize: 7 },
    default: { w: 96, h: 110, numSize: 26, labelSize: 9 },
    large: { w: 140, h: 160, numSize: 36, labelSize: 12 },
    hero: { w: 185, h: 215, numSize: 48, labelSize: 14 }
  };
  const dim = sizeMap[size] || sizeMap.default;

  // Glow colors per tier
  const tierGlow = {
    1: 'rgba(56, 189, 248, 0.45)', // Steel / Cyan
    2: 'rgba(217, 119, 6, 0.5)',   // Bronze / Amber
    3: 'rgba(148, 163, 184, 0.55)', // Sterling Silver
    4: 'rgba(245, 158, 11, 0.65)',  // Royal Gold
    5: 'rgba(168, 85, 247, 0.75)',  // Platinum / Amethyst
    6: 'rgba(34, 211, 238, 0.75)',  // Prismatic Diamond
    7: 'rgba(16, 185, 129, 0.75)',  // Cyber Vanguard Emerald
    8: 'rgba(251, 191, 36, 0.9)'    // Mythic Apex Celestial
  }[levelNum] || 'rgba(245, 158, 11, 0.6)';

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
        filter: showGlow ? `drop-shadow(0 0 20px ${tierGlow})` : 'none',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        animation: animated ? 'badgeFloat 3.5s ease-in-out infinite' : 'none'
      }}
      className={`level-badge-container level-${levelNum} ${className}`}
    >
      <svg 
        width={dim.w} 
        height={dim.h} 
        viewBox="0 0 120 140" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ================= GLOBAL DEFS & FILTERS ================= */}
        <defs>
          {/* Specular Lighting Filter */}
          <filter id={`specular-${levelNum}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
            <feSpecularLighting in="blur" surfaceScale="3" specularConstant="1.2" specularExponent="20" lightingColor="#ffffff" result="spec">
              <fePointLight x="60" y="20" z="80" />
            </feSpecularLighting>
            <feComposite in="SourceGraphic" in2="spec" operator="arithmetic" k1="0" k2="1" k3="0.8" k4="0" />
          </filter>

          {/* Level 1: Steel & Cyan Gradients */}
          <linearGradient id="l1Steel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="l1CyanCore" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0369A1" />
          </linearGradient>

          {/* Level 2: Bronze Gradients */}
          <linearGradient id="l2BronzeRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDBA74" />
            <stop offset="35%" stopColor="#EA580C" />
            <stop offset="70%" stopColor="#9A3412" />
            <stop offset="100%" stopColor="#431407" />
          </linearGradient>
          <linearGradient id="l2AmberCore" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>

          {/* Level 3: Silver & Frostbite Gradients */}
          <linearGradient id="l3SilverRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#CBD5E1" />
            <stop offset="65%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="l3CyanIce" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="50%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>

          {/* Level 4: Royal Gold & Crimson Gradients */}
          <linearGradient id="l4GoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="25%" stopColor="#F59E0B" />
            <stop offset="60%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
          <linearGradient id="l4RubyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDA4AF" />
            <stop offset="40%" stopColor="#E11D48" />
            <stop offset="100%" stopColor="#4C0519" />
          </linearGradient>

          {/* Level 5: Platinum Champion Gradients */}
          <linearGradient id="l5PlatRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="20%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#E2E8F0" />
            <stop offset="80%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="l5AmethystHeart" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3E8FF" />
            <stop offset="30%" stopColor="#C084FC" />
            <stop offset="70%" stopColor="#7E22CE" />
            <stop offset="100%" stopColor="#2E1065" />
          </linearGradient>

          {/* Level 6: Diamond Master Gradients */}
          <linearGradient id="l6DiamondRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#67E8F9" />
            <stop offset="60%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#082F49" />
          </linearGradient>
          <linearGradient id="l6PrismGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#CFFAFE" />
            <stop offset="50%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>

          {/* Level 7: Elite Vanguard Titanium Gradients */}
          <linearGradient id="l7TitaniumRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6EE7B7" />
            <stop offset="35%" stopColor="#10B981" />
            <stop offset="75%" stopColor="#064E3B" />
            <stop offset="100%" stopColor="#022C22" />
          </linearGradient>
          <linearGradient id="l7DarkCarbon" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#090D16" />
          </linearGradient>

          {/* Level 8: Apex Legend Solar Gradients */}
          <linearGradient id="l8SolarGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="20%" stopColor="#FDE047" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="75%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#7C2D12" />
          </linearGradient>
          <linearGradient id="l8CosmicHeart" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDF4FF" />
            <stop offset="30%" stopColor="#F472B6" />
            <stop offset="70%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#3B0764" />
          </linearGradient>
        </defs>

        {/* ================= TIER-SPECIFIC BADGE GEOMETRIES ================= */}

        {/* LEVEL 1: ROOKIE LOOP - Steel Armored Loop Gear with Dual Wings */}
        {levelNum === 1 && (
          <g>
            {/* Wing Feathers Left & Right */}
            <path d="M 12 60 L 2 46 L 24 50 L 8 68 L 26 62 Z" fill="url(#l1Steel)" />
            <path d="M 108 60 L 118 46 L 96 50 L 112 68 L 94 62 Z" fill="url(#l1Steel)" />
            {/* Outer Circular Steel Armored Gear */}
            <circle cx="60" cy="70" r="46" fill="#0B0D17" stroke="url(#l1Steel)" strokeWidth="6" />
            {/* Gear Teeth / Notches */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => (
              <rect
                key={idx}
                x="56"
                y="18"
                width="8"
                height="8"
                rx="2"
                fill="#94A3B8"
                transform={`rotate(${angle} 60 70)`}
              />
            ))}
            {/* Inner Ring with Cyan Ambient Glow */}
            <circle cx="60" cy="70" r="36" fill="#131728" stroke="#38BDF8" strokeWidth="2" strokeDasharray="6 3" />
            <circle cx="60" cy="70" r="28" fill="url(#l1Steel)" opacity="0.4" />
            {/* Crown Chevron Accent */}
            <path d="M 50 28 L 60 16 L 70 28 Z" fill="#38BDF8" />
          </g>
        )}

        {/* LEVEL 2: BRONZE SCOUT - 4-Point Compass Shield with Citrine Gem */}
        {levelNum === 2 && (
          <g>
            {/* Corner Compass Spikes */}
            <polygon points="60,8 65,30 55,30" fill="url(#l2BronzeRim)" />
            <polygon points="60,132 65,110 55,110" fill="url(#l2BronzeRim)" />
            <polygon points="10,70 30,65 30,75" fill="url(#l2BronzeRim)" />
            <polygon points="110,70 90,65 90,75" fill="url(#l2BronzeRim)" />
            {/* Outer Bronze Shield */}
            <polygon points="60,20 102,45 88,112 60,126 32,112 18,45" fill="#120A04" stroke="url(#l2BronzeRim)" strokeWidth="5" />
            {/* Inner Beveled Plate */}
            <polygon points="60,28 94,49 82,104 60,116 38,104 26,49" fill="url(#l2AmberCore)" opacity="0.35" stroke="#FDBA74" strokeWidth="1.5" />
            {/* Bronze Filigree Scrollwork */}
            <circle cx="60" cy="70" r="28" fill="#1A0D06" stroke="url(#l2BronzeRim)" strokeWidth="2.5" />
            <circle cx="60" cy="70" r="24" fill="#381E0C" />
          </g>
        )}

        {/* LEVEL 3: SILVER STRIKER - Razor Apex Chevron Shield with Silver Laurels */}
        {levelNum === 3 && (
          <g>
            {/* Silver Laurel Leaves Left */}
            <path d="M 28 40 C 14 60 18 90 32 108" stroke="url(#l3SilverRim)" strokeWidth="3" fill="none" strokeLinecap="round" />
            <ellipse cx="20" cy="54" rx="4" ry="8" transform="rotate(-30 20 54)" fill="url(#l3SilverRim)" />
            <ellipse cx="16" cy="74" rx="4" ry="8" transform="rotate(-15 16 74)" fill="url(#l3SilverRim)" />
            <ellipse cx="22" cy="94" rx="4" ry="8" transform="rotate(15 22 94)" fill="url(#l3SilverRim)" />
            {/* Silver Laurel Leaves Right */}
            <path d="M 92 40 C 106 60 102 90 88 108" stroke="url(#l3SilverRim)" strokeWidth="3" fill="none" strokeLinecap="round" />
            <ellipse cx="100" cy="54" rx="4" ry="8" transform="rotate(30 100 54)" fill="url(#l3SilverRim)" />
            <ellipse cx="104" cy="74" rx="4" ry="8" transform="rotate(15 104 74)" fill="url(#l3SilverRim)" />
            <ellipse cx="98" cy="94" rx="4" ry="8" transform="rotate(-15 98 94)" fill="url(#l3SilverRim)" />
            {/* Sleek Razor Shield */}
            <polygon points="60,18 96,38 90,92 60,124 30,92 24,38" fill="#0B111E" stroke="url(#l3SilverRim)" strokeWidth="5" />
            {/* Inner Ice Chevron */}
            <polygon points="60,28 86,44 80,86 60,112 40,86 34,44" fill="url(#l3CyanIce)" opacity="0.25" stroke="#38BDF8" strokeWidth="1.5" />
            {/* Center Polished Silver Diamond Crest */}
            <polygon points="60,42 82,70 60,98 38,70" fill="#131B2E" stroke="url(#l3SilverRim)" strokeWidth="2.5" />
          </g>
        )}

        {/* LEVEL 4: GOLD ACHIEVER - Heraldic Spiked Crown Shield with Ruby Gem Core */}
        {levelNum === 4 && (
          <g>
            {/* Gilded Triple-Spike Crown Top */}
            <path d="M 40 28 L 48 10 L 60 22 L 72 10 L 80 28 Z" fill="url(#l4GoldRim)" stroke="#FEF08A" strokeWidth="1" />
            <circle cx="48" cy="10" r="3" fill="#E11D48" stroke="#FEF08A" strokeWidth="1" />
            <circle cx="60" cy="6" r="3.5" fill="#FEF08A" />
            <circle cx="72" cy="10" r="3" fill="#E11D48" stroke="#FEF08A" strokeWidth="1" />
            {/* Grand Golden Shield */}
            <polygon points="60,22 104,36 96,98 60,128 24,98 16,36" fill="#181206" stroke="url(#l4GoldRim)" strokeWidth="6" />
            {/* Ruby Gem Rim */}
            <polygon points="60,30 94,42 86,92 60,116 34,92 26,42" fill="url(#l4RubyGrad)" opacity="0.35" stroke="#FDE047" strokeWidth="1.5" />
            {/* Embossed Sunburst Arc */}
            <circle cx="60" cy="74" r="30" fill="#241407" stroke="url(#l4GoldRim)" strokeWidth="2.5" />
            <circle cx="60" cy="74" r="24" fill="#3D1D09" />
          </g>
        )}

        {/* LEVEL 5: PLATINUM CHAMPION (Active Tier!) - Majestic Winged Champion Star-Hex with Amethyst Crystal */}
        {levelNum === 5 && (
          <g>
            {/* Majestic Tiered Outer Wings Left */}
            <path d="M 22 55 L 2 34 L 16 54 L 0 52 L 14 70 L 2 76 L 20 86 Z" fill="url(#l5PlatRim)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.6))" />
            {/* Majestic Tiered Outer Wings Right */}
            <path d="M 98 55 L 118 34 L 104 54 L 120 52 L 106 70 L 118 76 L 100 86 Z" fill="url(#l5PlatRim)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.6))" />
            {/* Grand Hexagon Frame */}
            <polygon points="60,12 104,38 104,90 60,118 16,90 16,38" fill="#0C0E1C" stroke="url(#l5PlatRim)" strokeWidth="6" />
            {/* Outer Gold Bevel Groove */}
            <polygon points="60,18 97,41 97,85 60,110 23,85 23,41" fill="#19152B" stroke="#F59E0B" strokeWidth="1.5" />
            {/* Deep Royal Amethyst Crystal Surface */}
            <polygon points="60,22 92,43 92,82 60,104 28,82 28,43" fill="url(#l5AmethystHeart)" />
            {/* Specular Facet Crystals */}
            <polygon points="60,22 92,43 60,56 28,43" fill="#FFFFFF" opacity="0.35" />
            <polygon points="28,43 60,56 60,104 28,82" fill="#7E22CE" opacity="0.4" />
            <polygon points="92,43 60,56 60,104 92,82" fill="#3B0764" opacity="0.6" />
            {/* Triad of Champion Stars */}
            <circle cx="60" cy="36" r="3" fill="#FDE047" />
            <circle cx="50" cy="38" r="2" fill="#FDE047" opacity="0.75" />
            <circle cx="70" cy="38" r="2" fill="#FDE047" opacity="0.75" />
          </g>
        )}

        {/* LEVEL 6: DIAMOND MASTER (Next Goal!) - Prismatic Faceted Diamond Shield with Hyper-Star */}
        {levelNum === 6 && (
          <g>
            {/* 8-Point Radiant Hyper-Starburst Rays */}
            <line x1="60" y1="6" x2="60" y2="128" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" opacity="0.7" />
            <line x1="10" y1="67" x2="110" y2="67" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" opacity="0.7" />
            <line x1="22" y1="29" x2="98" y2="105" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
            <line x1="98" y1="29" x2="22" y2="105" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
            {/* Prismatic Octagonal Diamond Frame */}
            <polygon points="60,14 100,32 108,72 88,110 60,122 32,110 12,72 20,32" fill="#061224" stroke="url(#l6DiamondRim)" strokeWidth="6" />
            {/* Inner Prismatic Glow */}
            <polygon points="60,22 92,37 98,69 82,100 60,111 38,100 22,69 28,37" fill="url(#l6PrismGlow)" opacity="0.3" stroke="#67E8F9" strokeWidth="1.5" />
            {/* Central Diamond Crystal Cut */}
            <polygon points="60,32 86,67 60,102 34,67" fill="#0C2548" stroke="#FFFFFF" strokeWidth="2.5" />
            {/* Diamond Table Facets */}
            <polygon points="60,32 74,48 46,48" fill="#E0F2FE" opacity="0.7" />
            <polygon points="74,48 86,67 60,67" fill="#38BDF8" opacity="0.6" />
            <polygon points="46,48 34,67 60,67" fill="#0284C7" opacity="0.6" />
            <polygon points="60,67 86,67 60,102" fill="#0369A1" opacity="0.8" />
            <polygon points="60,67 34,67 60,102" fill="#075985" opacity="0.9" />
          </g>
        )}

        {/* LEVEL 7: ELITE VANGUARD - Obsidian Titanium Cyber-Sigil with Emerald Reactor Core */}
        {levelNum === 7 && (
          <g>
            {/* Tactical Cyber Mecha-Wings Left & Right */}
            <path d="M 20 45 L 2 28 L 14 48 L 0 52 L 12 70 L 22 62 Z" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
            <path d="M 100 45 L 118 28 L 106 48 L 120 52 L 108 70 L 98 62 Z" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
            {/* Angular Stealth Tactical Shield */}
            <polygon points="60,16 102,34 92,94 60,126 28,94 18,34" fill="url(#l7DarkCarbon)" stroke="url(#l7TitaniumRim)" strokeWidth="6" />
            {/* Neon Green Circuit Tracks */}
            <path d="M 32 40 L 48 40 L 54 48 L 54 82 L 60 92 L 66 82 L 66 48 L 72 40 L 88 40" stroke="#10B981" strokeWidth="1.5" fill="none" opacity="0.75" />
            {/* Quantum Emerald Core Hexagon */}
            <polygon points="60,42 82,56 82,82 60,96 38,82 38,56" fill="#064E3B" stroke="#6EE7B7" strokeWidth="2.5" />
            <polygon points="60,46 76,57 76,80 60,90 44,80 44,57" fill="#022C22" />
          </g>
        )}

        {/* LEVEL 8: APEX LEGEND (The Supreme Tier!) - Crowned Solar Sunburst with Phoenix Wings */}
        {levelNum === 8 && (
          <g>
            {/* Radiant Celestial Sunburst Corona */}
            {[...Array(12)].map((_, i) => (
              <polygon
                key={i}
                points="60,8 63,22 57,22"
                fill="url(#l8SolarGold)"
                transform={`rotate(${i * 30} 60 68)`}
              />
            ))}
            {/* Blazing Phoenix Wings */}
            <path d="M 20 62 L 0 34 L 14 56 L 2 64 L 16 80 L 4 92 L 24 96 Z" fill="url(#l8SolarGold)" filter="drop-shadow(0 2px 6px rgba(245,158,11,0.6))" />
            <path d="M 100 62 L 120 34 L 106 56 L 118 64 L 104 80 L 116 92 L 96 96 Z" fill="url(#l8SolarGold)" filter="drop-shadow(0 2px 6px rgba(245,158,11,0.6))" />
            {/* Supreme Crowned Shield */}
            <polygon points="60,16 102,36 94,98 60,126 26,98 18,36" fill="#180728" stroke="url(#l8SolarGold)" strokeWidth="6" />
            {/* Cosmic Heart Surface */}
            <polygon points="60,24 92,42 86,92 60,114 34,92 28,42" fill="url(#l8CosmicHeart)" opacity="0.85" />
            {/* 4 Orbiting Celestial Spheres */}
            <circle cx="60" cy="24" r="4" fill="#FDE047" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="94" cy="58" r="3.5" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="26" cy="58" r="3.5" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="60" cy="114" r="3.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
          </g>
        )}

        {/* ================= TYPOGRAPHY & NUMERALS ================= */}
        {/* "LEVEL" Label Header */}
        <text 
          x="60" 
          y={levelNum === 4 ? 54 : levelNum === 8 ? 56 : 52} 
          fill={
            levelNum === 1 ? '#38BDF8' :
            levelNum === 2 ? '#FDBA74' :
            levelNum === 3 ? '#E0F2FE' :
            levelNum === 4 ? '#FEF08A' :
            levelNum === 5 ? '#FEF08A' :
            levelNum === 6 ? '#CFFAFE' :
            levelNum === 7 ? '#6EE7B7' : '#FDE047'
          } 
          fontSize="8.5" 
          fontWeight="900" 
          letterSpacing="2.5" 
          textAnchor="middle" 
          fontFamily="'Outfit', sans-serif"
          filter="drop-shadow(0 1px 2px rgba(0,0,0,0.8))"
          style={{ textTransform: 'uppercase' }}
        >
          LEVEL
        </text>

        {/* High-Impact Digits */}
        <text 
          x="60" 
          y={levelNum === 4 ? 86 : levelNum === 8 ? 88 : 84} 
          fill={
            levelNum === 1 ? '#FFFFFF' :
            levelNum === 2 ? '#FEF08A' :
            levelNum === 3 ? '#FFFFFF' :
            levelNum === 4 ? '#FFFFFF' :
            levelNum === 5 ? '#FFFFFF' :
            levelNum === 6 ? '#FFFFFF' :
            levelNum === 7 ? '#FFFFFF' : '#FFFFFF'
          } 
          fontSize="36" 
          fontWeight="900" 
          letterSpacing="-1.5" 
          textAnchor="middle" 
          fontFamily="'Outfit', sans-serif"
          filter="drop-shadow(0 3px 6px rgba(0,0,0,0.9))"
        >
          {numStr}
        </text>

        {/* Bottom Accent / Stars */}
        {levelNum === 5 && (
          <g>
            <circle cx="60" cy="95" r="2.5" fill="#FBBF24" />
            <circle cx="52" cy="94" r="1.5" fill="#D97706" />
            <circle cx="68" cy="94" r="1.5" fill="#D97706" />
          </g>
        )}
        {levelNum === 8 && (
          <path d="M 52 98 L 60 92 L 68 98 Z" fill="#FDE047" />
        )}
      </svg>
    </div>
  );
};

export default LevelBadge;
