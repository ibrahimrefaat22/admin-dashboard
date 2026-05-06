// ============================================
// PAGINATION HOOK
// ============================================

import { useMemo } from 'react';

interface UsePaginationProps {
  totalItems: number;
  pageSize: number;
  currentPage: number;
  siblingCount?: number;
}

interface UsePaginationReturn {
  totalPages: number;
  pages: (number | 'dots')[];
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startItem: number;
  endItem: number;
}

const range = (start: number, end: number): number[] => {
  const length = end - start + 1;
  return Array.from({ length }, (_, idx) => idx + start);
};

function usePagination({
  totalItems,
  pageSize,
  currentPage,
  siblingCount = 1,
}: UsePaginationProps): UsePaginationReturn {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const pages = useMemo((): (number | 'dots')[] => {
    // Total page numbers to show (siblings + first + last + current + 2 dots)
    const totalPageNumbers = siblingCount * 2 + 5;

    // Case 1: If total pages is less than page numbers we want to show
    if (totalPageNumbers >= totalPages) {
      return range(1, totalPages);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

    const showLeftDots = leftSiblingIndex > 2;
    const showRightDots = rightSiblingIndex < totalPages - 1;

    // Case 2: No left dots, but right dots
    if (!showLeftDots && showRightDots) {
      const leftItemCount = 3 + 2 * siblingCount;
      const leftRange = range(1, leftItemCount);
      return [...leftRange, 'dots', totalPages];
    }

    // Case 3: Left dots, no right dots
    if (showLeftDots && !showRightDots) {
      const rightItemCount = 3 + 2 * siblingCount;
      const rightRange = range(totalPages - rightItemCount + 1, totalPages);
      return [1, 'dots', ...rightRange];
    }

    // Case 4: Both left and right dots
    const middleRange = range(leftSiblingIndex, rightSiblingIndex);
    return [1, 'dots', ...middleRange, 'dots', totalPages];
  }, [totalItems, pageSize, currentPage, siblingCount, totalPages]);

  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return {
    totalPages,
    pages,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
    startItem,
    endItem,
  };
}

export default usePagination;