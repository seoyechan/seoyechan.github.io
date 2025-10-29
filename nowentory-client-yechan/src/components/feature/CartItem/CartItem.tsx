import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button, Input } from '@/components/ui';
import { PriceDisplay } from '../PriceDisplay';
import { CartItem as CartItemType } from '@/types/api';

export interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity?: (itemCode: number, qty: number) => void;
  onRemove?: (itemCode: number) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * 장바구니 아이템 컴포넌트
 * @param item 장바구니 아이템 데이터
 * @param onUpdateQuantity 수량 변경 핸들러
 * @param onRemove 삭제 핸들러
 * @param disabled 비활성화 여부
 */
export const CartItem = ({
  item,
  onUpdateQuantity,
  onRemove,
  disabled = false,
  className
}: CartItemProps) => {
  const [quantity, setQuantity] = useState(item.qty);
  const [loading, setLoading] = useState(false);

  const isOutOfStock = item.stockQty === 0;
  const isOverStock = quantity > item.stockQty;

  const handleQuantityChange = async (newQty: number) => {
    if (newQty < 1 || newQty === quantity || loading) return;

    setLoading(true);
    setQuantity(newQty);

    try {
      await onUpdateQuantity?.(item.itemCode, newQty);
    } catch (error) {
      setQuantity(quantity); // 실패시 원래 수량으로 복원
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async () => {
    if (loading) return;
    setLoading(true);
    
    try {
      await onRemove?.(item.itemCode);
    } catch (error) {
      setLoading(false);
    }
  };

  const itemClasses = cn(
    'bg-white border border-gray-200 rounded-lg p-4',
    'transition-all duration-200',
    (isOutOfStock || disabled) && 'opacity-60',
    className
  );

  return (
    <div className={itemClasses}>
      <div className="flex gap-4">
        {/* 상품 이미지 */}
        <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
          {item.imageUrl ? (
            <Image
              src={item.imageUrl}
              alt={item.prodName}
              width={64}
              height={64}
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* 상품 정보 */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              {/* 상품명 */}
              <h3 className="font-medium text-gray-900 truncate">
                {item.prodName}
              </h3>

              {/* 옵션 정보 */}
              <div className="mt-1 text-sm text-gray-500">
                {item.colorName && (
                  <span>색상: {item.colorName}</span>
                )}
                {item.colorName && item.sizeName && (
                  <span className="mx-2">·</span>
                )}
                {item.sizeName && (
                  <span>사이즈: {item.sizeName}</span>
                )}
              </div>

              {/* 재고 정보 */}
              <div className="mt-1 text-sm">
                {isOutOfStock ? (
                  <span className="text-red-600">품절</span>
                ) : isOverStock ? (
                  <span className="text-red-600">
                    재고 부족 (현재 {item.stockQty}개)
                  </span>
                ) : (
                  <span className="text-gray-500">
                    재고 {item.stockQty.toLocaleString()}개
                  </span>
                )}
              </div>
            </div>

            {/* 삭제 버튼 */}
            <button
              onClick={handleRemove}
              disabled={loading || disabled}
              className="p-1 text-gray-400 hover:text-red-600 transition-colors disabled:opacity-50"
              aria-label="삭제"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* 하단 영역 */}
          <div className="mt-4 flex items-center justify-between">
            {/* 수량 조절 */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1 || loading || disabled || isOutOfStock}
                className="p-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              
              <Input
                type="number"
                value={quantity}
                min={1}
                max={item.stockQty}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  if (!isNaN(value)) {
                    handleQuantityChange(value);
                  }
                }}
                disabled={loading || disabled || isOutOfStock}
                className="w-16 text-center"
              />
              
              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                disabled={quantity >= item.stockQty || loading || disabled || isOutOfStock}
                className="p-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
            </div>

            {/* 가격 */}
            <div className="text-right">
              <PriceDisplay
                price={item.unitPrice * quantity}
                assemblyPrice={item.assemblyCost * quantity}
                showAssembly={item.assemblyCost > 0}
                size="small"
                variant="highlight"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};