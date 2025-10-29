import React from 'react';
import { cn } from '@/lib/utils';

export interface PriceDisplayProps {
  price: number;
  assemblyPrice?: number;
  showAssembly?: boolean;
  size?: 'small' | 'medium' | 'large';
  variant?: 'default' | 'highlight';
  className?: string;
}

/**
 * 가격 표시 컴포넌트
 * @param price 상품 가격
 * @param assemblyPrice 조립비
 * @param showAssembly 조립비 표시 여부
 * @param size 크기
 * @param variant 스타일 변형
 */
export const PriceDisplay = ({
  price,
  assemblyPrice = 0,
  showAssembly = true,
  size = 'medium',
  variant = 'default',
  className
}: PriceDisplayProps) => {
  const totalPrice = price + assemblyPrice;

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('ko-KR').format(value);
  };

  const sizeClasses = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg'
  };

  const variantClasses = {
    default: 'text-gray-900',
    highlight: 'text-[#8B4513] font-bold'
  };

  const containerClasses = cn(
    sizeClasses[size],
    variantClasses[variant],
    className
  );

  return (
    <div className={containerClasses}>
      {/* 기본 가격 */}
      <div className={cn(
        'font-semibold',
        size === 'large' && 'text-xl',
        size === 'small' && 'text-base'
      )}>
        {formatPrice(price)}원
      </div>

      {/* 조립비 */}
      {showAssembly && assemblyPrice > 0 && (
        <div className={cn(
          'text-gray-600',
          size === 'large' && 'text-base',
          size === 'medium' && 'text-sm',
          size === 'small' && 'text-xs'
        )}>
          + 조립비 {formatPrice(assemblyPrice)}원
        </div>
      )}

      {/* 총 가격 */}
      {showAssembly && assemblyPrice > 0 && (
        <div className={cn(
          'font-bold border-t border-gray-200 pt-1 mt-1',
          variant === 'highlight' ? 'text-[#8B4513]' : 'text-gray-900',
          size === 'large' && 'text-lg',
          size === 'small' && 'text-sm'
        )}>
          총 {formatPrice(totalPrice)}원
        </div>
      )}
    </div>
  );
};