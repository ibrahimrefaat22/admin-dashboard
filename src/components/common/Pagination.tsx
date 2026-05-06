// ============================================
// PAGINATION COMPONENT
// ============================================

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import usePagination from '../../hooks/usePagination';
import { PAGE_SIZE_OPTIONS } from '../../utils/constants';

interface PaginationComponentProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  showPageSize?: boolean;
}

const Pagination: React.FC<PaginationComponentProps> = ({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  showPageSize = true,
}) => {
  const { totalPages, pages, hasNextPage, hasPreviousPage, startItem, endItem } =
    usePagination({ totalItems, pageSize, currentPage });

  if (totalItems <= 0) return null;

  const buttonBase: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '36px',
    height: '36px',
    borderRadius: 'var(--border-radius-sm)',
    fontSize: '13px',
    fontWeight: 500,
    transition: 'var(--transition-fast)',
    cursor: 'pointer',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-primary)',
    color: 'var(--text-secondary)',
    padding: '0 4px',
  };

  const activeButton: React.CSSProperties = {
    ...buttonBase,
    background: 'var(--primary-500)',
    color: '#ffffff',
    border: '1px solid var(--primary-500)',
    fontWeight: 600,
  };

  const disabledButton: React.CSSProperties = {
    ...buttonBase,
    opacity: 0.4,
    cursor: 'not-allowed',
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 0',
        flexWrap: 'wrap',
        gap: '16px',
      }}
    >
      {/* Info */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <span
          style={{
            fontSize: '13px',
            color: 'var(--text-tertiary)',
          }}
        >
          Showing{' '}
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            {startItem}
          </span>
          –
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            {endItem}
          </span>{' '}
          of{' '}
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            {totalItems}
          </span>
        </span>

        {showPageSize && onPageSizeChange && (
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            style={{
              height: '34px',
              padding: '0 8px',
              borderRadius: 'var(--border-radius-xs)',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            {PAGE_SIZE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt} / page
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Pages */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        {/* Previous */}
        <button
          onClick={() => hasPreviousPage && onPageChange(currentPage - 1)}
          disabled={!hasPreviousPage}
          style={hasPreviousPage ? buttonBase : disabledButton}
        >
          <ChevronLeft size={16} />
        </button>

        {/* Page Numbers */}
        {pages.map((page, idx) =>
          page === 'dots' ? (
            <span
              key={`dots-${idx}`}
              style={{
                minWidth: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-tertiary)',
                fontSize: '14px',
                letterSpacing: '2px',
              }}
            >
              ···
            </span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(page as number)}
              style={currentPage === page ? activeButton : buttonBase}
              onMouseEnter={(e) => {
                if (currentPage !== page) {
                  e.currentTarget.style.background = 'var(--bg-tertiary)';
                  e.currentTarget.style.borderColor = 'var(--primary-300)';
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== page) {
                  e.currentTarget.style.background = 'var(--bg-primary)';
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                }
              }}
            >
              {page}
            </button>
          )
        )}

        {/* Next */}
        <button
          onClick={() => hasNextPage && onPageChange(currentPage + 1)}
          disabled={!hasNextPage}
          style={hasNextPage ? buttonBase : disabledButton}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;