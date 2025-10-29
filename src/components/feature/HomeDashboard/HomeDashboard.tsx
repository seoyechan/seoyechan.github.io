import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui';

export interface OrderStatusData {
  purchaseRequest: number;
  paymentPending: number;
  shippingReady: number;
  loadingComplete: number;
  deliveryComplete: number;
}

export interface CompanyStatusData {
  pendingApproval: number;
  trading: number;
  tradingStopped: number;
}

export interface ProductStatusData {
  selling: number;
  newProducts: number;
  discontinued: number;
  outOfStock: number;
}

export interface MonthlyTransactionData {
  purchaseRequest: number;
  cancelled: number;
  shipped: number;
}

export interface SearchRankingItem {
  rank: number;
  category: string;
  subcategory: string;
  product: string;
  searchCount: number;
}

export interface SalesTopItem {
  rank: number;
  product: string;
  sold: number;
  stock: number;
}

export interface HomeDashboardProps {
  orderStatus: OrderStatusData;
  companyStatus: CompanyStatusData;
  productStatus: ProductStatusData;
  monthlyTransaction: MonthlyTransactionData;
  searchRanking: SearchRankingItem[];
  salesTop: SalesTopItem[];
  className?: string;
}

export const HomeDashboard = ({
  orderStatus,
  companyStatus,
  productStatus,
  monthlyTransaction,
  searchRanking,
  salesTop,
  className
}: HomeDashboardProps) => {
  const containerClasses = cn(
    'space-y-6',
    className
  );

  const cardClasses = 'bg-white border border-gray-200 rounded-lg p-6';

  return (
    <div className={containerClasses}>
      {/* 시스템 알림 */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <Badge variant="error" size="small">중요</Badge>
          <span className="text-red-800 font-medium">시스템 점검 안내 2025.08.01</span>
        </div>
      </div>

      {/* 주문/배송 현황 */}
      <div className={cardClasses}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">주문/배송 현황 (최근 1주일 기준)</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center">
            <div className="p-3 bg-gray-100 rounded-lg inline-block mb-2">
              <svg className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-sm text-gray-600">구매요청</p>
            <p className="text-xl font-bold text-gray-900">{orderStatus.purchaseRequest}건</p>
          </div>
          
          <div className="text-center">
            <div className="p-3 bg-yellow-100 rounded-lg inline-block mb-2">
              <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-sm text-gray-600">입금대기</p>
            <p className="text-xl font-bold text-gray-900">{orderStatus.paymentPending}건</p>
          </div>
          
          <div className="text-center">
            <div className="p-3 bg-blue-100 rounded-lg inline-block mb-2">
              <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
            <p className="text-sm text-gray-600">출고준비</p>
            <p className="text-xl font-bold text-gray-900">{orderStatus.shippingReady}건</p>
          </div>
          
          <div className="text-center">
            <div className="p-3 bg-green-100 rounded-lg inline-block mb-2">
              <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
            <p className="text-sm text-gray-600">상차완료</p>
            <p className="text-xl font-bold text-gray-900">{orderStatus.loadingComplete}건</p>
          </div>
          
          <div className="text-center">
            <div className="p-3 bg-purple-100 rounded-lg inline-block mb-2">
              <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <p className="text-sm text-gray-600">배송완료</p>
            <p className="text-xl font-bold text-gray-900">{orderStatus.deliveryComplete}건</p>
          </div>
        </div>
      </div>

      {/* 거래처 현황과 상품 현황 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={cardClasses}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">거래처 현황</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">승인대기</span>
              <span className="text-sm font-medium text-yellow-600">
                {companyStatus.pendingApproval}건
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">거래중</span>
              <span className="text-sm font-medium text-green-600">
                {companyStatus.trading}건
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">거래 중지</span>
              <span className="text-sm font-medium text-red-600">
                {companyStatus.tradingStopped}건
              </span>
            </div>
          </div>
        </div>

        <div className={cardClasses}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">상품 현황</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">판매중 상품</span>
              <span className="text-sm font-medium text-green-600">
                {productStatus.selling}건
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">신상품</span>
              <span className="text-sm font-medium text-blue-600">
                {productStatus.newProducts}건
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">단종예정</span>
              <span className="text-sm font-medium text-yellow-600">
                {productStatus.discontinued}건
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">품절 상품</span>
              <span className="text-sm font-medium text-red-600">
                {productStatus.outOfStock}건
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 이번달 거래 현황 */}
      <div className={cardClasses}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">이번달 거래 현황</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-sm text-gray-600">구매요청</p>
            <p className="text-2xl font-bold text-[#8B4513]">{monthlyTransaction.purchaseRequest}건</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">취소완료</p>
            <p className="text-2xl font-bold text-red-600">{monthlyTransaction.cancelled}건</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">출고완료</p>
            <p className="text-2xl font-bold text-green-600">{monthlyTransaction.shipped}건</p>
          </div>
        </div>
      </div>

      {/* 검색 랭킹과 판매 TOP5 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={cardClasses}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">검색 랭킹 (최근 1달 기준)</h3>
          <div className="space-y-3">
            {searchRanking.map((item) => (
              <div key={item.rank} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-900 w-6">{item.rank}.</span>
                  <div>
                    <p className="text-sm text-gray-900">
                      {item.category} &gt; {item.subcategory} &gt; {item.product}
                    </p>
                  </div>
                </div>
                <span className="text-sm text-gray-600">({item.searchCount}회)</span>
              </div>
            ))}
          </div>
        </div>

        <div className={cardClasses}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">판매 TOP5 (최근 1달 기준)</h3>
          <div className="space-y-3">
            {salesTop.map((item) => (
              <div key={item.rank} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-900 w-6">{item.rank}.</span>
                  <span className="text-sm text-gray-900">{item.product}</span>
                </div>
                <span className="text-sm text-gray-600">
                  (판매/재고수량 : {item.sold}/{item.stock})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

