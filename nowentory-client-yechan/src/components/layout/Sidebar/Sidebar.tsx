import React from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';
import { useUiStore } from '@/store/uiStore';

/**
 * 메뉴 아이템 타입
 */
interface MenuItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: string | number;
  children?: MenuItem[];
}

export interface SidebarProps {
  className?: string;
}

/**
 * 사이드바 컴포넌트
 */
export const Sidebar = ({ className }: SidebarProps) => {
  const router = useRouter();
  const { user, isDistributor, isImporter } = useAuth();
  const { sidebarCollapsed, setSidebarCollapsed } = useUiStore();

  // 유통업체 메뉴
  const distributorMenus: MenuItem[] = [
    {
      key: 'dashboard',
      label: '대시보드',
      icon: <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v10a2 2 0 01-2 2H10a2 2 0 01-2-2V5z" /></svg>,
      path: '/distributor'
    },
    {
      key: 'products',
      label: '재고 조회',
      icon: <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>,
      path: '/distributor/products'
    },
    {
      key: 'cart',
      label: '장바구니',
      icon: <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m2.6 8L6 5H3m4 8v2a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>,
      path: '/distributor/cart',
      badge: 3
    },
    {
      key: 'purchase-requests',
      label: '구매지시서',
      icon: <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
      path: '/distributor/purchase-requests'
    },
    {
      key: 'partners',
      label: '거래처 관리',
      icon: <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
      path: '/distributor/partners'
    }
  ];

  // 수입업체 메뉴
  const importerMenus: MenuItem[] = [
    {
      key: 'dashboard',
      label: '대시보드',
      icon: <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" /></svg>,
      path: '/importer'
    },
    {
      key: 'inventory',
      label: '재고 관리',
      icon: <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>,
      path: '/importer/inventory'
    },
    {
      key: 'purchase-requests',
      label: '구매지시서',
      icon: <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
      path: '/importer/purchase-requests',
      badge: 5
    },
    {
      key: 'partners',
      label: '거래처 관리',
      icon: <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
      path: '/importer/partners'
    },
    {
      key: 'analytics',
      label: '통계 분석',
      icon: <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
      path: '/importer/analytics'
    }
  ];

  const currentMenus = isDistributor ? distributorMenus : importerMenus;

  const isActiveMenu = (path: string) => {
    return router.pathname === path || router.pathname.startsWith(path + '/');
  };

  const sidebarClasses = cn(
    'bg-white border-r border-gray-200 transition-all duration-300',
    'flex flex-col h-full',
    sidebarCollapsed ? 'w-16' : 'w-64',
    className
  );

  return (
    <aside className={sidebarClasses}>
      {/* 사이드바 헤더 */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!sidebarCollapsed && (
            <div>
              <div className="font-semibold text-gray-900">
                {user?.comName}
              </div>
              <div className="text-sm text-gray-500">
                {isDistributor ? '유통업체' : '수입업체'}
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="사이드바 토글"
          >
            <svg
              className={cn(
                'h-4 w-4 text-gray-500 transition-transform',
                sidebarCollapsed && 'rotate-180'
              )}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* 메뉴 목록 */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {currentMenus.map((menu) => (
            <li key={menu.key}>
              <Link
                href={menu.path}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
                  'hover:bg-gray-100',
                  isActiveMenu(menu.path)
                    ? 'bg-[#8B4513] text-white hover:bg-[#654321]'
                    : 'text-gray-700 hover:text-gray-900'
                )}
              >
                <div className="flex-shrink-0">
                  {menu.icon}
                </div>
                {!sidebarCollapsed && (
                  <>
                    <span className="flex-1 font-medium">
                      {menu.label}
                    </span>
                    {menu.badge && (
                      <span className={cn(
                        'px-2 py-0.5 text-xs rounded-full font-medium',
                        isActiveMenu(menu.path)
                          ? 'bg-white text-[#8B4513]'
                          : 'bg-red-100 text-red-800'
                      )}>
                        {menu.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* 사이드바 푸터 */}
      <div className="p-4 border-t border-gray-200">
        {!sidebarCollapsed && (
          <div className="text-xs text-gray-500 text-center">
            Nowentory v1.0
          </div>
        )}
      </div>
    </aside>
  );
};