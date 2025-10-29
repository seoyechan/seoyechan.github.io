import React from 'react';
import { ImporterSidebar } from '@/components/layout/ImporterSidebar';
import { HomeDashboard } from '@/components/feature/HomeDashboard';
import { useAuth } from '@/hooks/useAuth';
import { useUiStore } from '@/store/uiStore';

export default function ImporterDashboardPage() {
  const { user, handleLogout } = useAuth();
  const { sidebarCollapsed, toggleSidebar } = useUiStore();

  // Mock data - 실제 구현시에는 API에서 가져올 데이터
  const mockData = {
    orderStatus: {
      purchaseRequest: 0,
      paymentPending: 4,
      shippingReady: 5,
      loadingComplete: 0,
      deliveryComplete: 23
    },
    companyStatus: {
      pendingApproval: 4,
      trading: 45,
      tradingStopped: 5
    },
    productStatus: {
      selling: 100,
      newProducts: 30,
      discontinued: 5,
      outOfStock: 30
    },
    monthlyTransaction: {
      purchaseRequest: 100,
      cancelled: 30,
      shipped: 70
    },
    searchRanking: [
      { rank: 1, category: '의자', subcategory: '스틸체어', product: '하이스쿨 의자', searchCount: 205 },
      { rank: 2, category: '소파', subcategory: '1인소파', product: '코지 소파', searchCount: 104 },
      { rank: 3, category: '바체어', subcategory: '철제바체어', product: '하이스쿨 바의자', searchCount: 5 },
      { rank: 4, category: '테이블', subcategory: '테이블', product: '반원 테이블', searchCount: 3 },
      { rank: 5, category: '아웃도어', subcategory: '그네', product: '그네', searchCount: 1 }
    ],
    salesTop: [
      { rank: 1, product: '피크닉 의자', sold: 45, stock: 300 },
      { rank: 2, product: '하이스쿨 의자', sold: 5, stock: 3 },
      { rank: 3, product: '롤리팝 체어', sold: 2, stock: 30 },
      { rank: 4, product: '코지 소파', sold: 1, stock: 15 },
      { rank: 5, product: '반원 테이블', sold: 1, stock: 8 }
    ]
  };

  return (
    <HomeDashboard
      orderStatus={mockData.orderStatus}
      companyStatus={mockData.companyStatus}
      productStatus={mockData.productStatus}
      monthlyTransaction={mockData.monthlyTransaction}
      searchRanking={mockData.searchRanking}
      salesTop={mockData.salesTop}
    />
  );
}