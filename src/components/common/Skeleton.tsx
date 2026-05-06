// ============================================
// SKELETON LOADER COMPONENT
// ============================================

import React from 'react';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string;
  style?: React.CSSProperties;
  variant?: 'text' | 'rectangular' | 'circular' | 'card';
  count?: number;
  gap?: string;
}

const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = '16px',
  borderRadius,
  style,
  variant = 'text',
  count = 1,
  gap = '12px',
}) => {
  const getVariantStyles = (): React.CSSProperties => {
    switch (variant) {
      case 'circular':
        return {
          width: width || '40px',
          height: height || '40px',
          borderRadius: '50%',
        };
      case 'rectangular':
        return {
          width,
          height,
          borderRadius: borderRadius || 'var(--border-radius-sm)',
        };
      case 'card':
        return {
          width,
          height: height || '200px',
          borderRadius: borderRadius || 'var(--border-radius)',
        };
      case 'text':
      default:
        return {
          width,
          height,
          borderRadius: borderRadius || '4px',
        };
    }
  };

  const skeletonStyle: React.CSSProperties = {
    background: `linear-gradient(
      90deg,
      var(--bg-tertiary) 25%,
      var(--border-color) 50%,
      var(--bg-tertiary) 75%
    )`,
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s ease-in-out infinite',
    ...getVariantStyles(),
    ...style,
  };

  if (count <= 1) {
    return <div style={skeletonStyle} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          style={{
            ...skeletonStyle,
            width:
              variant === 'text' && i === count - 1
                ? '60%'
                : skeletonStyle.width,
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
};

// ─── Table Skeleton ─────────────────────────

export const TableSkeleton: React.FC<{ rows?: number; cols?: number }> = ({
  rows = 5,
  cols = 5,
}) => {
  return (
    <div
      style={{
        background: 'var(--bg-primary)',
        borderRadius: 'var(--border-radius)',
        border: '1px solid var(--border-color)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: '16px',
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-color)',
          background: 'var(--bg-secondary)',
        }}
      >
        {Array.from({ length: cols }, (_, i) => (
          <Skeleton key={`h-${i}`} height="14px" width="80%" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }, (_, rowIdx) => (
        <div
          key={`r-${rowIdx}`}
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gap: '16px',
            padding: '16px 20px',
            borderBottom: '1px solid var(--border-light)',
            animationDelay: `${rowIdx * 0.05}s`,
          }}
        >
          {Array.from({ length: cols }, (_, colIdx) => (
            <Skeleton
              key={`c-${colIdx}`}
              height="14px"
              width={colIdx === 0 ? '60%' : '70%'}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

// ─── Card Grid Skeleton ─────────────────────

export const CardGridSkeleton: React.FC<{ count?: number }> = ({
  count = 4,
}) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '24px',
      }}
    >
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          style={{
            background: 'var(--bg-primary)',
            borderRadius: 'var(--border-radius)',
            border: '1px solid var(--border-color)',
            padding: '24px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '16px',
            }}
          >
            <div style={{ flex: 1 }}>
              <Skeleton height="12px" width="60%" style={{ marginBottom: '10px' }} />
              <Skeleton height="28px" width="45%" />
            </div>
            <Skeleton variant="rectangular" width="48px" height="48px" />
          </div>
          <Skeleton height="22px" width="50%" />
        </div>
      ))}
    </div>
  );
};

export default Skeleton;