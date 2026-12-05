import React from 'react';

/**
 * 3D Golden Podium / Pedestal for Level Up Celebration
 * Elevated tiered circular stage with radiant light pillars, halo glows, and metallic finish
 */
export const StagePedestal = ({ children }) => {
  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Light Pillars & Volumetric Glow */}
      <div 
        style={{
          position: 'absolute',
          top: '-50px',
          width: '280px',
          height: '280px',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.45) 0%, rgba(168, 85, 247, 0.25) 45%, transparent 75%)',
          borderRadius: '50%',
          filter: 'blur(30px)',
          zIndex: 0,
          pointerEvents: 'none',
          animation: 'pulseHalo 4s ease-in-out infinite'
        }}
      />

      {/* The Badge atop the pedestal */}
      <div style={{ position: 'relative', zIndex: 2, marginBottom: '-26px' }}>
        {children}
      </div>

      {/* 3D Tiered Golden Pedestal Stage */}
      <svg width="260" height="100" viewBox="0 0 260 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ zIndex: 1, maxWidth: '100%', height: 'auto' }}>
        <defs>
          <linearGradient id="pedestalGoldTop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="30%" stopColor="#FEF08A" />
            <stop offset="65%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>

          <linearGradient id="pedestalRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#78350F" />
            <stop offset="25%" stopColor="#FBBF24" />
            <stop offset="50%" stopColor="#FFFBEB" />
            <stop offset="75%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>

          <linearGradient id="pedestalLowerRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#290E00" />
            <stop offset="25%" stopColor="#B45309" />
            <stop offset="50%" stopColor="#FEF08A" />
            <stop offset="75%" stopColor="#92400E" />
            <stop offset="100%" stopColor="#1A0700" />
          </linearGradient>
        </defs>

        {/* Base Drop Shadow */}
        <ellipse cx="130" cy="88" rx="115" ry="10" fill="#000000" opacity="0.65" filter="blur(6px)" />

        {/* Lower Tier Cylinder */}
        <path d="M 18 64 L 18 78 C 18 90 242 90 242 78 L 242 64 Z" fill="url(#pedestalLowerRim)" />
        <ellipse cx="130" cy="64" rx="112" ry="14" fill="url(#pedestalGoldTop)" stroke="#FFFBEB" strokeWidth="1" />

        {/* Upper Tier Cylinder */}
        <path d="M 44 38 L 44 52 C 44 64 216 64 216 52 L 216 38 Z" fill="url(#pedestalRim)" />
        <ellipse cx="130" cy="38" rx="86" ry="11" fill="url(#pedestalGoldTop)" stroke="#FFFBEB" strokeWidth="1.2" />

        {/* Specular Edge Ring */}
        <ellipse cx="130" cy="38" rx="80" ry="8.5" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.75" />
      </svg>
    </div>
  );
};
export default StagePedestal;
