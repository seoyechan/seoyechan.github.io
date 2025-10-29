import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * 입력 필드 컴포넌트의 Props 인터페이스
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * 기본 입력 필드 컴포넌트
 * @param label 라벨 텍스트
 * @param error 에러 메시지
 * @param helperText 도움말 텍스트
 * @param fullWidth 전체 너비 사용 여부
 * @param leftIcon 좌측 아이콘
 * @param rightIcon 우측 아이콘
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className,
  id,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  
  const inputClasses = cn(
    'w-full px-3 py-2 text-sm',
    'border border-gray-300 rounded-lg',
    'bg-white text-gray-900 placeholder-gray-500',
    'focus:outline-none focus:ring-2 focus:ring-[#8B4513] focus:border-transparent',
    'transition-all duration-200',
    'disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed',
    error && 'border-red-500 focus:ring-red-500',
    leftIcon && 'pl-10',
    rightIcon && 'pr-10',
    className
  );

  const containerClasses = cn(
    fullWidth ? 'w-full' : 'w-auto'
  );

  return (
    <div className={containerClasses}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {label}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <div className="text-gray-400">
              {leftIcon}
            </div>
          </div>
        )}
        
        <input
          ref={ref}
          id={inputId}
          className={inputClasses}
          {...props}
        />
        
        {rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <div className="text-gray-400">
              {rightIcon}
            </div>
          </div>
        )}
      </div>
      
      {(error || helperText) && (
        <div className="mt-2">
          {error && (
            <p className="text-sm text-red-600">
              {error}
            </p>
          )}
          {!error && helperText && (
            <p className="text-sm text-gray-500">
              {helperText}
            </p>
          )}
        </div>
      )}
    </div>
  );
});

Input.displayName = 'Input';