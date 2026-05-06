// ============================================
// BADGE COMPONENT
// ============================================

import React from 'react';
import type { BadgeVariant } from '../../types';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  dot?: boolean;
  size?: 'sm' | 'md';
  style?: React.CSSProperties;
}

const Badge: React.FC<BadgeProps> = ({
  variant = 'primary',
  children,
  dot = false,
  size = 'md',
  style,
}) => {
  const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
    primary: {
      background: 'var(--primary-50)',
      color: 'var(--primary-600)',
      border: '1px solid var(--primary-100)',
    },
    success: {
      background: 'var(--success-50)',
      color: 'var(--success-600)',
      border: '1px solid var(--success-100)',
    },
    warning: {
      background: 'var(--warning-50)',
      color: 'var(--warning-600)',
      border: '1px solid var(--warning-100)',
    },
    danger: {
      background: 'var(--danger-50)',
      color: 'var(--danger-600)',
      border: '1px solid var(--danger-100)',
    },
    info: {
      background: 'var(--info-50)',
      color: 'var(--info-600)',
      border: '1px solid var(--info-100)',
    },
    gray: {
      background: 'var(--gray-100)',
      color: 'var(--gray-600)',
      border: '1px solid var(--gray-200)',
    },
  };

  const sizeStyles: Record<'sm' | 'md', React.CSSProperties> = {
    sm: { padding: '2px 8px', fontSize: '11px' },
    md: { padding: '4px 12px', fontSize: '12px' },
  };

  const dotColorMap: Record<BadgeVariant, string> = {
    primary: 'var(--primary-500)',
    success: 'var(--success-500)',
    warning: 'var(--warning-500)',
    danger: 'var(--danger-500)',
    info: 'var(--info-500)',
    gray: 'var(--gray-400)',
  };

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        fontWeight: 600,
        borderRadius: 'var(--border-radius-full)',
        whiteSpace: 'nowrap',
        lineHeight: 1,
        letterSpacing: '0.2px',
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...style,
      }}
    >
      {dot && (
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: dotColorMap[variant],
            flexShrink: 0,
          }}
        />
      )}
      {children}
    </span>
  );
};

export default Badge;