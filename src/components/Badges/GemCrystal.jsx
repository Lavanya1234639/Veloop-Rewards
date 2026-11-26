import React from 'react';

export const GemCrystal = ({ size = 28, variant = 'emerald', glow = true }) => {
  const isEmerald = variant === 'emerald';

  const colors = isEmerald ? {
    top: '#A7F3D0',
    mid: '#34D399',
    base: '#059669',
    dark: '#064E3B',
    glowColor: 'rgba(16, 185, 129, 0.75)'
  } : {
    top: '#F3E8FF',
    mid: '#C084FC',
    base: '#9333EA',
    dark: '#581C87',
    glowColor: 'rgba(168, 85, 247, 0.75)'
  };

  return (
    <div 
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        filter: glow ? `drop-shadow(0 0 12px ${colors.glowColor})` : 'none',
        flexShrink: 0
      }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="12,10 28,10 23,17 17,17" fill={colors.top} />
        <polygon points="6,17 12,10 17,17" fill={colors.mid} />
        <polygon points="28,10 34,17 23,17" fill={colors.base} />
        <polygon points="17,17 23,17 20,32" fill={colors.top} opacity="0.9" />
        <polygon points="6,17 17,17 20,32" fill={colors.mid} />
        <polygon points="23,17 34,17 20,32" fill={colors.dark} />
        <polygon points="6,17 12,10 28,10 34,17 20,32" stroke="#FFFFFF" strokeWidth="0.8" strokeOpacity="0.45" fill="none" />
      </svg>
    </div>
  );
};
export default GemCrystal;
