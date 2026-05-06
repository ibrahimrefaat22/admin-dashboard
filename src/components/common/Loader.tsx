// ============================================
// LOADER COMPONENT
// ============================================

import React from 'react';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  fullPage?: boolean;
  text?: string;
}

const Loader: React.FC<LoaderProps> = ({
  size = 'md',
  color = 'var(--primary-500)',
  fullPage = false,
  text,
}) => {
  const sizeMap = {
    sm: { spinner: 20, border: 2 },
    md: { spinner: 36, border: 3 },
    lg: { spinner: 52, border: 4 },
  };

  const { spinner, border } = sizeMap[size];

  const spinnerEl = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      <div
        style={{
          width: spinner,
          height: spinner,
          border: `${border}px solid var(--border-color)`,
          borderTop: `${border}px solid ${color}`,
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      {text && (
        <span
          style={{
            fontSize: '13px',
            color: 'var(--text-tertiary)',
            fontWeight: 500,
          }}
        >
          {text}
        </span>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          width: '100%',
        }}
      >
        {spinnerEl}
      </div>
    );
  }

  return spinnerEl;
};

export default Loader;