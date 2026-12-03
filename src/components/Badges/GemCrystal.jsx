import React from 'react';

export const GemCrystal = ({ size = 28, variant = 'emerald', glow = true }) => {
  const palette =
    variant === 'emerald'
      ? {
          top: '#A7F3D0',
          mid: '#34D399',
          base: '#059669',
          dark: '#064E3B',
          glowColor: 'rgba(16, 185, 129, 0.7)'
        }
      : variant === 'diamond'
        ? {
            top: '#E0F2FE',
            mid: '#38BDF8',
            base: '#0284C7',
            dark: '#075985',
            glowColor: 'rgba(56, 189, 248, 0.72)'
          }
        : {
            top: '#F3E8FF',
            mid: '#C084FC',
            base: '#9333EA',
            dark: '#581C87',
            glowColor: 'rgba(168, 85, 247, 0.72)'
          };

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        filter: glow ? `drop-shadow(0 0 11px ${palette.glowColor})` : 'none',
        flexShrink: 0
      }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="12,9 28,9 23.5,17 16.5,17" fill={palette.top} />
        <polygon points="6,17 12,9 16.5,17" fill={palette.mid} />
        <polygon points="28,9 34,17 23.5,17" fill={palette.base} />
        <polygon points="16.5,17 23.5,17 20,33" fill={palette.top} opacity="0.92" />
        <polygon points="6,17 16.5,17 20,33" fill={palette.mid} />
        <polygon points="23.5,17 34,17 20,33" fill={palette.dark} />
        <polygon points="6,17 12,9 28,9 34,17 20,33" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.5" fill="none" />
      </svg>
    </div>
  );
};

export default GemCrystal;
