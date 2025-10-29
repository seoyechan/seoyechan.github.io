import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  maxVisiblePages?: number;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  showFirstLast = true,
  showPrevNext = true,
  maxVisiblePages = 5,
  disabled = false,
  size = 'medium',
  className
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  const getVisiblePages = (): number[] => {
    const half = Math.floor(maxVisiblePages / 2);
    let start = Math.max(1, currentPage - half);
    const end = Math.min(totalPages, start + maxVisiblePages - 1);

    if (end - start + 1 < maxVisiblePages) {
      start = Math.max(1, end - maxVisiblePages + 1);
    }

    const pages: number[] = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const visiblePages = getVisiblePages();
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  const buttonSizes = {
    small: 'h-8 px-2 text-sm',
    medium: 'h-10 px-3 text-base',
    large: 'h-12 px-4 text-lg'
  };

  const containerClasses = cn(
    'flex items-center gap-1',
    className
  );

  const pageButtonClasses = (page: number, isActive: boolean = false) => cn(
    'inline-flex items-center justify-center border border-gray-300 rounded-md',
    'hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#8B4513] focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white',
    'transition-colors duration-200',
    buttonSizes[size],
    isActive
      ? 'bg-[#8B4513] text-white border-[#8B4513] hover:bg-[#8B4513]/90'
      : 'bg-white text-gray-700'
  );

  const navButtonClasses = cn(
    'inline-flex items-center justify-center border border-gray-300 rounded-md bg-white',
    'hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#8B4513] focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white',
    'transition-colors duration-200',
    buttonSizes[size]
  );

  return (
    <nav className={containerClasses} aria-label="페이지네이션">
      {/* 첫 페이지 */}
      {showFirstLast && !isFirstPage && (
        <button
          onClick={() => onPageChange(1)}
          disabled={disabled}
          className={navButtonClasses}
          aria-label="첫 페이지"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* 이전 페이지 */}
      {showPrevNext && (
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={disabled || isFirstPage}
          className={navButtonClasses}
          aria-label="이전 페이지"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* 첫 페이지가 보이지 않을 때 ... 표시 */}
      {visiblePages[0] > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            disabled={disabled}
            className={pageButtonClasses(1)}
          >
            1
          </button>
          {visiblePages[0] > 2 && (
            <span className="px-2 text-gray-500">...</span>
          )}
        </>
      )}

      {/* 페이지 번호들 */}
      {visiblePages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          disabled={disabled}
          className={pageButtonClasses(page, page === currentPage)}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}

      {/* 마지막 페이지가 보이지 않을 때 ... 표시 */}
      {visiblePages[visiblePages.length - 1] < totalPages && (
        <>
          {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
            <span className="px-2 text-gray-500">...</span>
          )}
          <button
            onClick={() => onPageChange(totalPages)}
            disabled={disabled}
            className={pageButtonClasses(totalPages)}
          >
            {totalPages}
          </button>
        </>
      )}

      {/* 다음 페이지 */}
      {showPrevNext && (
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={disabled || isLastPage}
          className={navButtonClasses}
          aria-label="다음 페이지"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* 마지막 페이지 */}
      {showFirstLast && !isLastPage && (
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={disabled}
          className={navButtonClasses}
          aria-label="마지막 페이지"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </nav>
  );
};