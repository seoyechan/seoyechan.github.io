import React from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { PageLayout } from '@/components/layout/PageLayout';
import { HomeDashboard } from '@/components/feature/HomeDashboard';
import { useAuth } from '@/hooks/useAuth';

export default function DashboardPage() {
  const { user, handleLogout } = useAuth();

  // Mock data - 실제 구현시에는 API에서 가져올 데이터
  const mockData = {
    orderStatus: {
      purchaseRequest: 12,
      paymentPending: 8,
      shippingReady: 15,
      loadingComplete: 3,
      deliveryComplete: 45
    },
    companyStatus: {
      pendingApproval: 2,
      trading: 25,
      tradingStopped: 3
    },
    productStatus: {
      selling: 150,
      newProducts: 20,
      discontinued: 8,
      outOfStock: 12
    },
    monthlyTransaction: {
      purchaseRequest: 80,
      cancelled: 15,
      shipped: 65
    },
    searchRanking: [
      { rank: 1, category: '의자', subcategory: '스틸체어', product: '하이스쿨 의자', searchCount: 180 },
      { rank: 2, category: '소파', subcategory: '1인소파', product: '코지 소파', searchCount: 95 },
      { rank: 3, category: '바체어', subcategory: '철제바체어', product: '하이스쿨 바의자', searchCount: 45 },
      { rank: 4, category: '테이블', subcategory: '테이블', product: '반원 테이블', searchCount: 25 },
      { rank: 5, category: '아웃도어', subcategory: '그네', product: '그네', searchCount: 15 }
    ],
    salesTop: [
      { rank: 1, product: '피크닉 의자', sold: 35, stock: 200 },
      { rank: 2, product: '하이스쿨 의자', sold: 8, stock: 5 },
      { rank: 3, product: '롤리팝 체어', sold: 5, stock: 25 },
      { rank: 4, product: '코지 소파', sold: 3, stock: 12 },
      { rank: 5, product: '반원 테이블', sold: 2, stock: 6 }
    ]
  };

  return (
    <ProtectedRoute requiredRole="D">
      <PageLayout title="유통업체 대시보드">
        <HomeDashboard
          orderStatus={mockData.orderStatus}
          companyStatus={mockData.companyStatus}
          productStatus={mockData.productStatus}
          monthlyTransaction={mockData.monthlyTransaction}
          searchRanking={mockData.searchRanking}
          salesTop={mockData.salesTop}
        />
      </PageLayout>
    </ProtectedRoute>
  );
}