import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  size?: 'small' | 'medium' | 'large';
  children: React.ReactNode;
}

/**
 * 뱃지/칩 컴포넌트
 * @param variant 뱃지 스타일 변형
 * @param size 뱃지 크기
 * @param children 뱃지 내용
 */
export const Badge = ({
  variant = 'default',
  size = 'medium',
  className,
  children,
  ...props
}: BadgeProps) => {
  const baseStyles = [
    'inline-flex items-center justify-center',
    'font-medium rounded-full',
    'whitespace-nowrap'
  ];

  const variants = {
    default: 'bg-gray-100 text-gray-800',
    primary: 'bg-[#8B4513] text-white',
    secondary: 'bg-gray-600 text-white',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800'
  };

  const sizes = {
    small: 'px-2 py-0.5 text-xs',
    medium: 'px-2.5 py-1 text-sm',
    large: 'px-3 py-1.5 text-base'
  };

  const classes = cn(
    baseStyles,
    variants[variant],
    sizes[size],
    className
  );

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
};