import React from 'react';

export const WavyDivider = ({ fill = 'var(--bg-primary)', type = 'bottom', style = {} }) => {
  // Let's create an organic painterly/watercolor wave path
  const path = "M0,32 C120,48 240,64 360,60 C480,56 600,32 720,24 C840,16 960,24 1080,40 C1200,56 1320,80 1440,84 L1440,120 L0,120 Z";

  const dividerStyle = {
    position: 'absolute',
    left: 0,
    width: '100%',
    height: '60px',
    overflow: 'hidden',
    lineHeight: 0,
    zIndex: 5,
    ...(type === 'top' ? { top: '-1px' } : { bottom: '-1px', transform: 'rotate(180deg)' }),
    ...style
  };

  return (
    <div style={dividerStyle} className="section-divider">
      <svg 
        viewBox="0 0 1440 120" 
        preserveAspectRatio="none" 
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <path d={path} fill={fill}></path>
      </svg>
    </div>
  );
};
