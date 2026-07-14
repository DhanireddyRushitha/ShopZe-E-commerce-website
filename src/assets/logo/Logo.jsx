import React from 'react';
import LogoIcon from './LogoIcon';

const Logo = ({ size = 40, showText = true, className = '', light = false }) => {
  return (
    <div className={`flex align-center ${className}`} style={{ gap: '10px', display: 'inline-flex', alignItems: 'center' }}>
      <LogoIcon width={size} height={size} />
      {showText && (
        <span
          style={{
            fontFamily: 'var(--font-headings)',
            fontWeight: '700',
            fontSize: `${size * 0.65}px`,
            letterSpacing: '-0.5px',
            userSelect: 'none',
          }}
        >
          <span style={{ color: light ? 'var(--color-white)' : 'var(--color-primary)' }}>Shop</span>
          <span style={{ color: 'var(--color-accent)' }}>Ze</span>
        </span>
      )}
    </div>
  );
};

export default Logo;
