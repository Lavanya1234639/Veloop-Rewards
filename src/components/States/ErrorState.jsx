import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

export const ErrorState = ({ onRetry, message = "We couldn't load your level information right now." }) => {
  return (
    <div 
      style={{
        width: '100%',
        maxWidth: '440px',
        margin: '60px auto',
        background: 'rgba(22, 27, 46, 0.88)',
        border: '1px solid rgba(244, 63, 94, 0.4)',
        borderRadius: '26px',
        padding: '36px 24px',
        textAlign: 'center',
        boxShadow: '0 20px 45px rgba(0,0,0,0.6)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}
    >
      <div 
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '22px',
          backgroundColor: 'rgba(244, 63, 94, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#F43F5E',
          marginBottom: '16px'
        }}
      >
        <AlertCircle size={32} />
      </div>

      <h3 
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: '1.45rem',
          fontWeight: 900,
          color: '#FFFFFF',
          margin: '0 0 8px'
        }}
      >
        Unable to Load Level Progress
      </h3>

      <p 
        style={{
          color: '#94A3B8',
          fontSize: '0.9rem',
          lineHeight: 1.5,
          margin: '0 0 24px',
          maxWidth: '320px'
        }}
      >
        {message}
      </p>

      <button 
        onClick={onRetry}
        style={{
          background: 'var(--gold-sheen)',
          color: '#161827',
          fontFamily: "'Outfit', sans-serif",
          fontSize: '0.95rem',
          fontWeight: 900,
          border: 'none',
          borderRadius: '9999px',
          padding: '12px 30px',
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 6px 20px rgba(245, 158, 11, 0.4)',
          transition: 'all 0.2s ease'
        }}
      >
        <RotateCcw size={16} />
        <span>Try Again</span>
      </button>
    </div>
  );
};
export default ErrorState;
