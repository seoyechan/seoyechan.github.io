import React from 'react';
import { cn } from '@/lib/utils';

/**
 * 버튼 컴포넌트의 Props 인터페이스
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

/**
 * 기본 버튼 컴포넌트
 * @param variant 버튼 스타일 변형 (primary, secondary, ghost, danger)
 * @param size 버튼 크기 (small, medium, large)  
 * @param loading 로딩 상태 표시 여부
 * @param fullWidth 전체 너비 사용 여부
 * @param disabled 비활성화 여부
 * @param children 버튼 내용
 */
export const Button = ({
  variant = 'primary',
  size = 'medium',
  loading = false,
  fullWidth = false,
  disabled = false,
  className,
  children,
  ...props
}: ButtonProps) => {
  const baseStyles = [
    'inline-flex items-center justify-center',
    'font-medium rounded-lg',
    'transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none'
  ];

  const variants = {
    primary: [
      'bg-[#8B4513] hover:bg-[#654321] text-white',
      'focus:ring-[#8B4513] shadow-sm hover:shadow-md',
      'active:transform active:scale-[0.98]'
    ],
    secondary: [
      'bg-gray-100 hover:bg-gray-200 text-gray-900 border border-gray-300',
      'focus:ring-gray-300 shadow-sm'
    ],
    ghost: [
      'bg-transparent hover:bg-gray-100 text-gray-700',
      'focus:ring-gray-300'
    ],
    danger: [
      'bg-red-600 hover:bg-red-700 text-white',
      'focus:ring-red-500 shadow-sm hover:shadow-md',
      'active:transform active:scale-[0.98]'
    ]
  };

  const sizes = {
    small: 'px-3 py-1.5 text-sm h-8',
    medium: 'px-4 py-2 text-base h-10',
    large: 'px-6 py-3 text-lg h-12'
  };

  const classes = cn(
    baseStyles,
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    className
  );

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};