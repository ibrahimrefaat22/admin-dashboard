// ============================================
// BUTTON COMPONENT
// ============================================

import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import type { ButtonVariant, ButtonSize } from '../../types';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  children?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  children,
  disabled,
  style,
  ...props
}) => {
  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontWeight: 500,
    borderRadius: 'var(--border-radius-sm)',
    transition: 'var(--transition)',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    width: fullWidth ? '100%' : 'auto',
    whiteSpace: 'nowrap',
    border: '1px solid transparent',
    textDecoration: 'none',
    userSelect: 'none',
    position: 'relative',
    overflow: 'hidden',
    ...style,
  };

  const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
    sm: { padding: '6px 12px', fontSize: '13px', height: '32px' },
    md: { padding: '8px 18px', fontSize: '14px', height: '38px' },
    lg: { padding: '10px 24px', fontSize: '15px', height: '44px' },
  };

  const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
    primary: {
      background: 'linear-gradient(135deg, var(--primary-500), var(--primary-600))',
      color: '#ffffff',
      boxShadow: '0 1px 3px rgba(59, 130, 246, 0.3)',
    },
    secondary: {
      background: 'var(--bg-tertiary)',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-color)',
    },
    danger: {
      background: 'linear-gradient(135deg, var(--danger-500), var(--danger-600))',
      color: '#ffffff',
      boxShadow: '0 1px 3px rgba(239, 68, 68, 0.3)',
    },
    success: {
      background: 'linear-gradient(135deg, var(--success-500), var(--success-600))',
      color: '#ffffff',
      boxShadow: '0 1px 3px rgba(34, 197, 94, 0.3)',
    },
    warning: {
      background: 'linear-gradient(135deg, var(--warning-500), var(--warning-600))',
      color: '#ffffff',
      boxShadow: '0 1px 3px rgba(245, 158, 11, 0.3)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-secondary)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--primary-500)',
      border: '1px solid var(--primary-500)',
    },
  };

  const combinedStyles: React.CSSProperties = {
    ...baseStyles,
    ...sizeStyles[size],
    ...variantStyles[variant],
  };

  return (
    <motion.button
      whileHover={!disabled && !loading ? { scale: 1.02, y: -1 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
      style={combinedStyles}
      disabled={disabled || loading}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {loading && (
        <Loader2
          size={size === 'sm' ? 14 : 16}
          style={{ animation: 'spin 1s linear infinite' }}
        />
      )}
      {!loading && icon && iconPosition === 'left' && icon}
      {children && <span>{children}</span>}
      {!loading && icon && iconPosition === 'right' && icon}
    </motion.button>
  );
};

export default Button;