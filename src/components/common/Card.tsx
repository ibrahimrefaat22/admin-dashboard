// ============================================
// CARD COMPONENT
// ============================================

import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: string;
  hover?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
  animate?: boolean;
  delay?: number;
}

const Card: React.FC<CardProps> = ({
  children,
  padding = '24px',
  hover = false,
  onClick,
  style,
  animate = true,
  delay = 0,
}) => {
  const cardStyles: React.CSSProperties = {
    background: 'var(--bg-primary)',
    borderRadius: 'var(--border-radius)',
    border: '1px solid var(--border-color)',
    padding,
    transition: 'var(--transition)',
    cursor: onClick ? 'pointer' : 'default',
    position: 'relative',
    overflow: 'hidden',
    ...style,
  };

  const hoverEffect = hover
    ? {
        scale: 1.01,
        boxShadow: 'var(--shadow-md)',
        y: -2,
      }
    : {};

  if (!animate) {
    return (
      <div style={cardStyles} onClick={onClick}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: delay * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={hoverEffect}
      style={cardStyles}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

// ─── Stat Card Sub-component ────────────────

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  color: string;
  prefix?: string;
  suffix?: string;
  delay?: number;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  icon,
  color,
  prefix = '',
  suffix = '',
  delay = 0,
}) => {
  const isPositive = change !== undefined && change >= 0;

  const colorMap: Record<string, { bg: string; text: string; light: string }> = {
    blue: {
      bg: 'var(--primary-500)',
      text: 'var(--primary-600)',
      light: 'var(--primary-50)',
    },
    green: {
      bg: 'var(--success-500)',
      text: 'var(--success-600)',
      light: 'var(--success-50)',
    },
    purple: {
      bg: '#8b5cf6',
      text: '#7c3aed',
      light: '#f5f3ff',
    },
    orange: {
      bg: '#f97316',
      text: '#ea580c',
      light: '#fff7ed',
    },
    pink: {
      bg: '#ec4899',
      text: '#db2777',
      light: '#fdf2f8',
    },
    teal: {
      bg: '#14b8a6',
      text: '#0d9488',
      light: '#f0fdfa',
    },
  };

  const colors = colorMap[color] || colorMap.blue;

  return (
    <Card hover delay={delay}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <div style={{ flex: 1 }}>
          <p
            style={{
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--text-tertiary)',
              marginBottom: '8px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            {title}
          </p>
          <h3
            style={{
              fontSize: '28px',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.5px',
              lineHeight: 1.2,
            }}
          >
            {prefix}
            {typeof value === 'number' ? value.toLocaleString() : value}
            {suffix}
          </h3>
          {change !== undefined && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                marginTop: '10px',
                padding: '3px 10px',
                borderRadius: 'var(--border-radius-full)',
                background: isPositive ? 'var(--success-50)' : 'var(--danger-50)',
                fontSize: '12px',
                fontWeight: 600,
                color: isPositive ? 'var(--success-600)' : 'var(--danger-600)',
              }}
            >
              <span>{isPositive ? '↑' : '↓'}</span>
              <span>{Math.abs(change).toFixed(1)}%</span>
              <span
                style={{
                  color: 'var(--text-tertiary)',
                  fontWeight: 400,
                  marginLeft: '2px',
                }}
              >
                vs last month
              </span>
            </div>
          )}
        </div>
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: 'var(--border-radius)',
            background: colors.light,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: colors.bg,
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
};

export default Card;