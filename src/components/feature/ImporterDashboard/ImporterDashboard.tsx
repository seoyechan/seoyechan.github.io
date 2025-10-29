import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui';

export interface DashboardMetrics {
  totalProducts: number;
  lowStockProducts: number;
  outOfStockProducts: number;
  totalDistributors: number;
  activeOrders: number;
  monthlyRevenue: number;
  monthlyGrowth: number;
}

export interface ImporterDashboardProps {
  metrics: DashboardMetrics;
  onViewProducts?: () => void;
  onViewOrders?: () => void;
  onViewDistributors?: () => void;
  onViewInventory?: () => void;
  className?: string;
}

export const ImporterDashboard = ({
  metrics,
  onViewProducts,
  onViewOrders,
  onViewDistributors,
  onViewInventory,
  className
}: ImporterDashboardProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('ko-KR').format(value);
  };

  const formatGrowth = (value: number) => {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(1)}%`;
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-600';
    if (growth < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const containerClasses = cn(
    'space-y-6',
    className
  );

  const cardClasses = 'bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200';

  return (
    <div className={containerClasses}>
      <div>
        <h1 className="text-2xl font-bold text-gray-900">수입업체 대시보드</h1>
        <p className="text-gray-600 mt-1">사업 현황을 한눈에 확인하세요</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div 
          className={cn(cardClasses, onViewProducts && 'cursor-pointer')}
          onClick={onViewProducts}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">총 상품 수</p>
              <p className="text-2xl font-bold text-gray-900">
                {metrics.totalProducts.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
        </div>

        <div 
          className={cn(cardClasses, onViewInventory && 'cursor-pointer')}
          onClick={onViewInventory}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">재고 관리</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="warning" size="small">
                  부족 {metrics.lowStockProducts}
                </Badge>
                <Badge variant="error" size="small">
                  품절 {metrics.outOfStockProducts}
                </Badge>
              </div>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
          </div>
        </div>

        <div 
          className={cn(cardClasses, onViewDistributors && 'cursor-pointer')}
          onClick={onViewDistributors}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">거래 유통업체</p>
              <p className="text-2xl font-bold text-gray-900">
                {metrics.totalDistributors.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div 
          className={cn(cardClasses, onViewOrders && 'cursor-pointer')}
          onClick={onViewOrders}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">진행중인 주문</p>
              <p className="text-2xl font-bold text-gray-900">
                {metrics.activeOrders.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={cardClasses}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">월간 매출</h3>
            <div className={cn('text-sm font-medium', getGrowthColor(metrics.monthlyGrowth))}>
              {formatGrowth(metrics.monthlyGrowth)}
            </div>
          </div>
          
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[#8B4513]">
              {formatCurrency(metrics.monthlyRevenue)}
            </span>
            <span className="text-sm text-gray-600">원</span>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <span>지난달 대비</span>
          </div>
        </div>

        <div className={cardClasses}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">재고 현황</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">정상 재고</span>
              <span className="text-sm font-medium text-green-600">
                {(metrics.totalProducts - metrics.lowStockProducts - metrics.outOfStockProducts).toLocaleString()}개
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">재고 부족</span>
              <span className="text-sm font-medium text-yellow-600">
                {metrics.lowStockProducts.toLocaleString()}개
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">품절</span>
              <span className="text-sm font-medium text-red-600">
                {metrics.outOfStockProducts.toLocaleString()}개
              </span>
            </div>
          </div>

          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="flex h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-green-500"
                  style={{ 
                    width: `${((metrics.totalProducts - metrics.lowStockProducts - metrics.outOfStockProducts) / metrics.totalProducts * 100)}%` 
                  }}
                />
                <div 
                  className="bg-yellow-500"
                  style={{ 
                    width: `${(metrics.lowStockProducts / metrics.totalProducts * 100)}%` 
                  }}
                />
                <div 
                  className="bg-red-500"
                  style={{ 
                    width: `${(metrics.outOfStockProducts / metrics.totalProducts * 100)}%` 
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={cardClasses}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">빠른 액션</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button
            onClick={onViewProducts}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="text-center">
              <div className="p-2 bg-blue-100 rounded-lg inline-block mb-2">
                <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <p className="text-sm font-medium text-gray-900">상품 관리</p>
            </div>
          </button>

          <button
            onClick={onViewInventory}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="text-center">
              <div className="p-2 bg-yellow-100 rounded-lg inline-block mb-2">
                <svg className="h-5 w-5 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-gray-900">재고 현황</p>
            </div>
          </button>

          <button
            onClick={onViewOrders}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="text-center">
              <div className="p-2 bg-purple-100 rounded-lg inline-block mb-2">
                <svg className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-gray-900">주문 관리</p>
            </div>
          </button>

          <button
            onClick={onViewDistributors}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="text-center">
              <div className="p-2 bg-green-100 rounded-lg inline-block mb-2">
                <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-gray-900">거래처 관리</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};