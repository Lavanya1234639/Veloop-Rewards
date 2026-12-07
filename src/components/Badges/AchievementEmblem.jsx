import React, { useId } from 'react';
import {
  Trophy,
  Zap,
  CheckCircle2,
  Flame,
  Users,
  Target,
  Brain,
  Gauge,
  Sparkles,
  Crown,
  Gem,
  Gift,
  Shield,
  Coins,
  Star,
  Award,
  Lock
} from 'lucide-react';

const ICONS = {
  trophy: Trophy,
  zap: Zap,
  check: CheckCircle2,
  flame: Flame,
  users: Users,
  target: Target,
  brain: Brain,
  gauge: Gauge,
  sparkles: Sparkles,
  crown: Crown,
  gem: Gem,
  gift: Gift,
  shield: Shield,
  coins: Coins,
  star: Star,
  award: Award
};

const RARITY_PALETTE = {
  Common: {
    rim: ['#F1F5F9', '#94A3B8', '#475569'],
    core: ['#1E293B', '#0B1120'],
    glow: 'rgba(148, 163, 184, 0.3)',
    icon: '#E2E8F0'
  },
  Rare: {
    rim: ['#E0F2FE', '#38BDF8', '#0369A1'],
    core: ['#0E2442', '#061121'],
    glow: 'rgba(56, 189, 248, 0.42)',
    icon: '#7DD3FC'
  },
  Epic: {
    rim: ['#F3E8FF', '#C084FC', '#7E22CE'],
    core: ['#261242', '#0E071D'],
    glow: 'rgba(168, 85, 247, 0.5)',
    icon: '#E9D5FF'
  },
  Legendary: {
    rim: ['#FEF9C3', '#F59E0B', '#92400E'],
    core: ['#2B1B08', '#120B03'],
    glow: 'rgba(245, 158, 11, 0.58)',
    icon: '#FDE68A'
  }
};

/**
 * 3D Sculpted Metallic Achievement Badge matching the LevelBadge 3D language.
 */
export const AchievementEmblem = ({ rarity = 'Common', iconKey = 'award', unlocked = true, size = 62 }) => {
  const uid = useId().replace(/:/g, '');
  const pal = RARITY_PALETTE[rarity] || RARITY_PALETTE.Common;
  const IconComp = ICONS[iconKey] || Award;
  const rimId = `achRim-${uid}`;
  const coreId = `achCore-${uid}`;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: unlocked ? `drop-shadow(0 6px 14px ${pal.glow})` : 'grayscale(0.75) opacity(0.65)',
        flexShrink: 0
      }}
    >
      <svg width={size} height={size} viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={rimId} x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor={pal.rim[0]} />
            <stop offset="50%" stopColor={pal.rim[1]} />
            <stop offset="100%" stopColor={pal.rim[2]} />
          </linearGradient>
          <radialGradient id={coreId} cx="50%" cy="32%" r="70%">
            <stop offset="0%" stopColor={pal.core[0]} />
            <stop offset="100%" stopColor={pal.core[1]} />
          </radialGradient>
        </defs>

        {/* 3D Depth Offset */}
        <polygon points="36,4 64,20 64,50 36,66 8,50 8,20" fill="#090B14" transform="translate(0, 3)" />
        {/* Brushed Metal Outer Hex */}
        <polygon points="36,4 64,20 64,50 36,66 8,50 8,20" fill={`url(#${rimId})`} stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.6" strokeLinejoin="round" />
        {/* Recessed Core */}
        <polygon points="36,10 58,23 58,47 36,60 14,47 14,23" fill={`url(#${coreId})`} />
        {/* Specular Top Reflection */}
        <polygon points="36,10 58,23 58,34 14,34 14,23" fill="#FFFFFF" opacity="0.1" />
      </svg>

      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: unlocked ? pal.icon : '#64748B' }}>
        <IconComp size={Math.round(size * 0.37)} strokeWidth={2.2} />
      </div>

      {!unlocked && (
        <div
          style={{
            position: 'absolute',
            bottom: '-2px',
            right: '-2px',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            background: '#161827',
            border: '1px solid rgba(255,255,255,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Lock size={10} color="#94A3B8" />
        </div>
      )}
    </div>
  );
};

export default AchievementEmblem;
