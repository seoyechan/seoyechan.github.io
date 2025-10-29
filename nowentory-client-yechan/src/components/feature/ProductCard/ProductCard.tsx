import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button, Badge } from '@/components/ui';
import { Product } from '@/types/api';

export interface ProductCardProps {
  product: Product;
  showAddButton?: boolean;
  showStockInfo?: boolean;
  onAddToCart?: (product: Product, optionCode?: number) => void;
  onViewDetails?: (product: Product) => void;
  className?: string;
}

/**
 * 상품 카드 컴포넌트
 * @param product 상품 정보
 * @param showAddButton 장바구니 추가 버튼 표시 여부
 * @param showStockInfo 재고 정보 표시 여부
 * @param onAddToCart 장바구니 추가 핸들러
 * @param onViewDetails 상세보기 핸들러
 */
export const ProductCard = ({
  product,
  showAddButton = true,
  showStockInfo = true,
  onAddToCart,
  onViewDetails,
  className
}: ProductCardProps) => {
  const defaultOption = product.options[0];
  const totalStock = product.options.reduce((sum, option) => sum + option.stockQty, 0);
  const isOutOfStock = totalStock === 0;
  const minPrice = Math.min(...product.options.map(opt => opt.costPrice));
  const maxPrice = Math.max(...product.options.map(opt => opt.costPrice));

  const cardClasses = cn(
    'bg-white border border-gray-200 rounded-lg overflow-hidden',
    'hover:shadow-lg transition-all duration-200',
    'cursor-pointer',
    isOutOfStock && 'opacity-75',
    className
  );

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case '201001': // 신상품
        return 'primary';
      case '201002': // 단종예정
        return 'warning';
      case '201003': // 일시품절
        return 'error';
      default:
        return 'default';
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR').format(price);
  };

  const handleCardClick = () => {
    onViewDetails?.(product);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart?.(product, defaultOption?.optionCode);
  };

  return (
    <div className={cardClasses} onClick={handleCardClick}>
      {/* 상품 이미지 */}
      <div className="relative aspect-square bg-gray-100">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.prodName}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* 상품 상태 뱃지 */}
        {product.statusName && (
          <div className="absolute top-2 left-2">
            <Badge 
              variant={getStatusBadgeVariant(product.statusCode)}
              size="small"
            >
              {product.statusName}
            </Badge>
          </div>
        )}

        {/* 품절 표시 */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <Badge variant="error" size="medium">
              품절
            </Badge>
          </div>
        )}
      </div>

      {/* 상품 정보 */}
      <div className="p-4">
        {/* 카테고리 */}
        <div className="text-xs text-gray-500 mb-1">
          {product.groupName} &gt; {product.subgroupName}
        </div>

        {/* 상품명 */}
        <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
          {product.prodName}
        </h3>

        {/* 가격 */}
        <div className="mb-3">
          {minPrice === maxPrice ? (
            <div className="text-lg font-bold text-[#8B4513]">
              {formatPrice(minPrice)}원
            </div>
          ) : (
            <div className="text-lg font-bold text-[#8B4513]">
              {formatPrice(minPrice)}원 ~ {formatPrice(maxPrice)}원
            </div>
          )}
        </div>

        {/* 재고 정보 */}
        {showStockInfo && (
          <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
            <span>재고: {formatPrice(totalStock)}개</span>
            {product.assemblyRequired === 'Y' && (
              <span className="text-orange-600">조립 필요</span>
            )}
          </div>
        )}

        {/* 옵션 정보 */}
        {product.options.length > 1 && (
          <div className="text-sm text-gray-500 mb-3">
            {product.options.length}가지 옵션
          </div>
        )}

        {/* 액션 버튼 */}
        {showAddButton && (
          <Button
            variant={isOutOfStock ? 'secondary' : 'primary'}
            size="small"
            fullWidth
            disabled={isOutOfStock}
            onClick={handleAddToCart}
          >
            {isOutOfStock ? '품절' : '장바구니 담기'}
          </Button>
        )}
      </div>
    </div>
  );
};