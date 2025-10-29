import React from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ImporterLayout } from '@/components/layout/ImporterLayout';
import { ImporterDashboard } from '@/components/feature/ImporterDashboard';
import { DashboardMetrics } from '@/components/feature/ImporterDashboard';
import { useAuth } from '@/hooks/useAuth';

export default function ImporterDashboardPage() {
  const { user, handleLogout } = useAuth();

  // Mock data - 실제 구현시에는 API에서 가져올 데이터
  const mockMetrics: DashboardMetrics = {
    totalProducts: 1247,
    lowStockProducts: 23,
    outOfStockProducts: 5,
    totalDistributors: 142,
    activeOrders: 89,
    monthlyRevenue: 125800000,
    monthlyGrowth: 12.5
  };

  const handleViewProducts = () => {
    console.log('Navigate to products');
  };

  const handleViewOrders = () => {
    console.log('Navigate to orders');
  };

  const handleViewDistributors = () => {
    console.log('Navigate to distributors');
  };

  const handleViewInventory = () => {
    console.log('Navigate to inventory');
  };

  return (
    <ProtectedRoute requiredRole="I">
      <ImporterLayout>
        <div className="space-y-6">
          {/* 사용자 정보 표시 */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold text-gray-900 mb-4">로그인 정보</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">사용자 ID</p>
                <p className="font-medium">{user?.userId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">사용자명</p>
                <p className="font-medium">{user?.userName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">회사명</p>
                <p className="font-medium">{user?.comName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">회사 유형</p>
                <p className="font-medium">{user?.comTypeDisplayName}</p>
              </div>
            </div>
            <div className="mt-4">
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                로그아웃
              </button>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">✅ 수입업체 대시보드</h3>
            <p className="text-blue-700">
              comType이 &apos;I&apos;인 사용자만 접근 가능한 수입업체 전용 페이지입니다.
            </p>
          </div>

          <ImporterDashboard
            metrics={mockMetrics}
            onViewProducts={handleViewProducts}
            onViewOrders={handleViewOrders}
            onViewDistributors={handleViewDistributors}
            onViewInventory={handleViewInventory}
          />
        </div>
      </ImporterLayout>
    </ProtectedRoute>
  );
}