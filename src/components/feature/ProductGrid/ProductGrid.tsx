import React from 'react';
import { cn } from '@/lib/utils';
import { ProductCard } from '../ProductCard';
import { Loading } from '@/components/ui';
import { Product } from '@/types/api';

export interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  error?: string | null;
  showAddButton?: boolean;
  showStockInfo?: boolean;
  onAddToCart?: (product: Product, optionCode?: number) => void;
  onViewDetails?: (product: Product) => void;
  onLoadMore?: () => void;
  hasMore?: boolean;
  className?: string;
}

/**
 * 상품 그리드 컴포넌트
 * @param products 상품 목록
 * @param loading 로딩 상태
 * @param error 에러 메시지
 * @param showAddButton 장바구니 추가 버튼 표시 여부
 * @param showStockInfo 재고 정보 표시 여부
 * @param onAddToCart 장바구니 추가 핸들러
 * @param onViewDetails 상세보기 핸들러
 * @param onLoadMore 더 보기 핸들러
 * @param hasMore 더 불러올 데이터 여부
 */
export const ProductGrid = ({
  products,
  loading = false,
  error,
  showAddButton = true,
  showStockInfo = true,
  onAddToCart,
  onViewDetails,
  onLoadMore,
  hasMore = false,
  className
}: ProductGridProps) => {
  const gridClasses = cn(
    'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6',
    className
  );

  // 로딩 상태
  if (loading && products.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loading size="large" text="상품을 불러오는 중..." />
      </div>
    );
  }

  // 에러 상태
  if (error && products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 mb-4">
          <svg className="mx-auto h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            상품을 불러올 수 없습니다
          </h3>
          <p className="text-sm text-gray-500">{error}</p>
        </div>
      </div>
    );
  }

  // 데이터 없음
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500">
          <svg className="mx-auto h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 009.586 13H7" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            등록된 상품이 없습니다
          </h3>
          <p className="text-sm text-gray-500">
            조건에 맞는 상품을 찾을 수 없습니다
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* 상품 그리드 */}
      <div className={gridClasses}>
        {products.map((product) => (
          <ProductCard
            key={product.prodCode}
            product={product}
            showAddButton={showAddButton}
            showStockInfo={showStockInfo}
            onAddToCart={onAddToCart}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>

      {/* 더 보기 버튼 */}
      {hasMore && (
        <div className="text-center mt-8">
          <button
            onClick={onLoadMore}
            disabled={loading}
            className={cn(
              'px-6 py-3 bg-white border border-gray-300 rounded-lg',
              'hover:bg-gray-50 transition-colors',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'flex items-center gap-2 mx-auto'
            )}
          >
            {loading ? (
              <>
                <Loading size="small" />
                <span>로딩 중...</span>
              </>
            ) : (
              <span>더 보기</span>
            )}
          </button>
        </div>
      )}

      {/* 추가 로딩 (무한 스크롤용) */}
      {loading && products.length > 0 && (
        <div className="text-center py-8">
          <Loading size="medium" />
        </div>
      )}
    </div>
  );
};