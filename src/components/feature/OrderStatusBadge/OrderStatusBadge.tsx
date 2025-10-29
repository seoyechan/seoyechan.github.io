import React from 'react';
import { Badge } from '@/components/ui';

export interface OrderStatusBadgeProps {
  status: string;
  statusName: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

/**
 * 주문 상태 뱃지 컴포넌트
 * @param status 상태 코드
 * @param statusName 상태명
 * @param size 뱃지 크기
 */
export const OrderStatusBadge = ({
  status,
  statusName,
  size = 'medium',
  className
}: OrderStatusBadgeProps) => {
  const getVariantByStatus = (statusCode: string) => {
    switch (statusCode) {
      case '301001': // 구매요청
        return 'default';
      case '301002': // 입금대기
        return 'warning';
      case '301003': // 출고준비중
        return 'primary';
      case '301004': // 상차완료
        return 'primary';
      case '301005': // 배송중
        return 'primary';
      case '301006': // 배송완료
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <Badge 
      variant={getVariantByStatus(status)}
      size={size}
      className={className}
    >
      {statusName}
    </Badge>
  );
};