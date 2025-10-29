import React from 'react';
import { cn } from '@/lib/utils';
import { PriceDisplay } from '../PriceDisplay';
import { Button } from '@/components/ui';
import { CartItem as CartItemType } from '@/types/api';

export interface OrderSummaryProps {
  items: CartItemType[];
  deliveryFee?: number;
  discountAmount?: number;
  showDeliveryFee?: boolean;
  onProceedToOrder?: () => void;
  isProcessing?: boolean;
  className?: string;
}

export const OrderSummary = ({
  items,
  deliveryFee = 0,
  discountAmount = 0,
  showDeliveryFee = true,
  onProceedToOrder,
  isProcessing = false,
  className
}: OrderSummaryProps) => {
  const subtotal = items.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
  const assemblyTotal = items.reduce((sum, item) => sum + (item.assemblyCost * item.qty), 0);
  const totalBeforeDiscount = subtotal + assemblyTotal + deliveryFee;
  const finalTotal = totalBeforeDiscount - discountAmount;
  
  const totalQuantity = items.reduce((sum, item) => sum + item.qty, 0);
  
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('ko-KR').format(value);
  };

  const containerClasses = cn(
    'bg-white border border-gray-200 rounded-lg p-6',
    'sticky top-4',
    className
  );

  return (
    <div className={containerClasses}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">주문 요약</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">상품 수량</span>
          <span className="font-medium">{totalQuantity.toLocaleString()}개</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">상품 금액</span>
          <span className="font-medium">{formatPrice(subtotal)}원</span>
        </div>
        
        {assemblyTotal > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">조립비</span>
            <span className="font-medium">{formatPrice(assemblyTotal)}원</span>
          </div>
        )}
        
        {showDeliveryFee && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">배송비</span>
            <span className="font-medium">
              {deliveryFee > 0 ? `${formatPrice(deliveryFee)}원` : '무료'}
            </span>
          </div>
        )}
        
        {discountAmount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-red-600">할인 금액</span>
            <span className="font-medium text-red-600">-{formatPrice(discountAmount)}원</span>
          </div>
        )}
        
        <hr className="border-gray-200" />
        
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-gray-900">총 결제 금액</span>
          <span className="text-xl font-bold text-[#8B4513]">
            {formatPrice(finalTotal)}원
          </span>
        </div>
      </div>
      
      {onProceedToOrder && (
        <div className="mt-6">
          <Button
            onClick={onProceedToOrder}
            disabled={items.length === 0 || isProcessing}
            size="large"
            className="w-full"
          >
            {isProcessing ? '처리 중...' : `${totalQuantity}개 상품 구매요청`}
          </Button>
        </div>
      )}
      
      <div className="mt-4 space-y-2 text-xs text-gray-500">
        <div className="flex items-start gap-1">
          <span>•</span>
          <span>배송비는 지역별로 차이가 있을 수 있습니다.</span>
        </div>
        <div className="flex items-start gap-1">
          <span>•</span>
          <span>조립 서비스는 별도 비용이 발생합니다.</span>
        </div>
        <div className="flex items-start gap-1">
          <span>•</span>
          <span>최종 금액은 주문 확정 후 확인 가능합니다.</span>
        </div>
      </div>
    </div>
  );
};