import React from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { PageLayout } from '@/components/layout/PageLayout';
import { useAuth } from '@/hooks/useAuth';

export default function DashboardPage() {
  const { user, handleLogout } = useAuth();

  return (
    <ProtectedRoute requiredRole="D">
      <PageLayout title="유통업체 대시보드">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">오늘의 주문</h3>
              <p className="text-3xl font-bold text-[#8B4513]">12</p>
              <p className="text-sm text-gray-600">건</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">장바구니</h3>
              <p className="text-3xl font-bold text-[#8B4513]">5</p>
              <p className="text-sm text-gray-600">개 상품</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">이번 달 주문</h3>
              <p className="text-3xl font-bold text-[#8B4513]">147</p>
              <p className="text-sm text-gray-600">건</p>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-green-800 mb-2">✅ 유통업체 대시보드</h3>
            <p className="text-green-700">
              comType이 &apos;D&apos;인 사용자만 접근 가능한 유통업체 전용 페이지입니다.
            </p>
          </div>
        </div>
      </PageLayout>
    </ProtectedRoute>
  );
}