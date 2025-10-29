import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui';

export interface InventoryItem {
  itemCode: number;
  prodCode: string;
  mainCategory: string;
  subCategory: string;
  prodName: string;
  imageUrl?: string;
  colorName: string;
  sizeName: string;
  stockQty: number;
  costPrice: number;
  remarks?: string;
}

export interface InventoryStatusProps {
  items: InventoryItem[];
  showLowStock?: boolean;
  showOutOfStock?: boolean;
  onItemClick?: (itemCode: number) => void;
  className?: string;
  viewMode?: 'card' | 'table';
}

export const InventoryStatus = ({
  items,
  showLowStock = true,
  showOutOfStock = true,
  onItemClick,
  className,
  viewMode = 'table'
}: InventoryStatusProps) => {
  const getStockStatus = (item: InventoryItem) => {
    if (item.stockQty === 0) {
      return { status: 'out_of_stock', label: '품절', variant: 'error' as const };
    } else if (item.stockQty <= 10) {
      return { status: 'low_stock', label: '부족', variant: 'warning' as const };
    } else {
      return { status: 'normal', label: '여유', variant: 'success' as const };
    }
  };

  const filteredItems = items.filter(item => {
    const { status } = getStockStatus(item);
    if (!showOutOfStock && status === 'out_of_stock') return false;
    if (!showLowStock && status === 'low_stock') return false;
    return true;
  });

  const containerClasses = cn(
    'bg-white border border-gray-200 rounded-lg',
    className
  );

  if (filteredItems.length === 0) {
    return (
      <div className={containerClasses}>
        <div className="p-6 text-center text-gray-500">
          <svg className="h-12 w-12 mx-auto mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <p>표시할 재고 정보가 없습니다.</p>
        </div>
      </div>
    );
  }

  if (viewMode === 'table') {
    return (
      <div className={containerClasses}>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  대분류
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  소분류
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  제품명
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  이미지
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  색상
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  사이즈
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  재고
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  원가
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  비고
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  수정
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredItems.map((item) => {
                const stockInfo = getStockStatus(item);
                
                return (
                  <tr
                    key={item.itemCode}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.mainCategory}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.subCategory}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.prodName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300 transition-colors">
                        이미지 보기
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.colorName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.sizeName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {item.stockQty.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.costPrice.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.remarks || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button className="px-3 py-1 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors">
                        수정
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Card view (기존 코드)
  return (
    <div className={containerClasses}>
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">재고 현황</h3>
        <p className="text-sm text-gray-600 mt-1">
          총 {filteredItems.length}개 상품
        </p>
      </div>

      <div className="divide-y divide-gray-100">
        {filteredItems.map((item) => {
          const stockInfo = getStockStatus(item);
          
          return (
            <div
              key={item.itemCode}
              className={cn(
                'p-4 hover:bg-gray-50 transition-colors duration-200',
                onItemClick && 'cursor-pointer'
              )}
              onClick={() => onItemClick?.(item.itemCode)}
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-lg overflow-hidden">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.prodName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-gray-900 truncate">
                      {item.prodName}
                    </h4>
                    <Badge variant={stockInfo.variant} size="small">
                      {stockInfo.label}
                    </Badge>
                  </div>

                  <div className="text-sm text-gray-500">
                    {item.colorName && <span>색상: {item.colorName}</span>}
                    {item.colorName && item.sizeName && <span className="mx-2">·</span>}
                    {item.sizeName && <span>사이즈: {item.sizeName}</span>}
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-semibold text-gray-900">
                    {item.stockQty.toLocaleString()}개
                  </div>
                  <div className="text-sm text-gray-500">
                    안전재고: {item.safeStockQty.toLocaleString()}개
                  </div>
                </div>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>재고 수준</span>
                  <span>
                    {item.stockQty > 0 
                      ? `${Math.round((item.stockQty / (item.safeStockQty || 1)) * 100)}%`
                      : '0%'
                    }
                  </span>
                </div>
                <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={cn(
                      'h-2 rounded-full transition-all duration-300',
                      stockInfo.status === 'out_of_stock' && 'bg-red-500',
                      stockInfo.status === 'low_stock' && 'bg-yellow-500',
                      stockInfo.status === 'normal' && 'bg-green-500'
                    )}
                    style={{
                      width: `${Math.min(100, Math.max(0, (item.stockQty / (item.safeStockQty || 1)) * 100))}%`
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};