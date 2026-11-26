import React from 'react';

export const LoadingSkeleton = () => {
  const pulseStyle = {
    background: 'linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.8s infinite',
    borderRadius: '14px'
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div 
        style={{
          background: 'rgba(22, 27, 46, 0.7)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '26px',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '90px', height: '100px', ...pulseStyle, borderRadius: '20px' }} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ width: '40%', height: '14px', ...pulseStyle }} />
            <div style={{ width: '70%', height: '32px', ...pulseStyle }} />
            <div style={{ width: '50%', height: '16px', ...pulseStyle }} />
          </div>
        </div>
        <div style={{ width: '100%', height: '14px', ...pulseStyle, borderRadius: '10px' }} />
      </div>

      <div 
        style={{
          background: 'rgba(22, 27, 46, 0.7)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '24px',
          padding: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <div style={{ width: '60%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ width: '50%', height: '16px', ...pulseStyle }} />
          <div style={{ width: '80%', height: '24px', ...pulseStyle }} />
          <div style={{ width: '40%', height: '34px', ...pulseStyle, borderRadius: '20px' }} />
        </div>
        <div style={{ width: '90px', height: '90px', ...pulseStyle, borderRadius: '18px' }} />
      </div>
    </div>
  );
};
export default LoadingSkeleton;
