import React from 'react';
import { useRouter } from 'next/router';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';
import { useUiStore } from '@/store/uiStore';
import { Badge } from '@/components/ui';

export interface HeaderProps {
  title?: string;
  showUserInfo?: boolean;
  showNotifications?: boolean;
  showCart?: boolean;
  className?: string;
}

/**
 * 헤더 컴포넌트
 * @param title 페이지 제목
 * @param showUserInfo 사용자 정보 표시 여부
 * @param showNotifications 알림 표시 여부
 * @param showCart 장바구니 표시 여부 (유통업체만)
 */
export const Header = ({
  title,
  showUserInfo = true,
  showNotifications = true,
  showCart = true,
  className
}: HeaderProps) => {
  const router = useRouter();
  const { user, isDistributor, handleLogout } = useAuth();
  const { toggleSidebar } = useUiStore();

  const headerClasses = cn(
    'bg-white border-b border-gray-200 px-6 py-4',
    'flex items-center justify-between',
    'sticky top-0 z-40',
    className
  );

  return (
    <header className={headerClasses}>
      {/* 좌측 영역 */}
      <div className="flex items-center gap-4">
        {/* 사이드바 토글 버튼 */}
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="메뉴 토글"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* 로고 */}
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => router.push(isDistributor ? '/distributor' : '/importer')}
        >
          <div className="w-8 h-8 bg-[#8B4513] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="font-bold text-gray-900 text-lg hidden sm:block">
            Nowentory
          </span>
        </div>

        {/* 페이지 제목 */}
        {title && (
          <>
            <div className="hidden md:block w-px h-6 bg-gray-300" />
            <h1 className="hidden md:block text-lg font-semibold text-gray-900">
              {title}
            </h1>
          </>
        )}
      </div>

      {/* 우측 영역 */}
      <div className="flex items-center gap-4">
        {/* 장바구니 (유통업체만) */}
        {showCart && isDistributor && (
          <button
            onClick={() => router.push('/distributor/cart')}
            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="장바구니"
          >
            <svg className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m2.6 8L6 5H3m4 8v2a2 2 0 002 2h8a2 2 0 002-2v-2m-10 0a2 2 0 00-2 2v2m10-4a2 2 0 012 2v2M9 21a2 2 0 100-4 2 2 0 000 4zm6 0a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
            {/* 장바구니 아이템 수 뱃지 */}
            <Badge 
              variant="error" 
              size="small"
              className="absolute -top-1 -right-1 min-w-[1.25rem] h-5 text-xs"
            >
              3
            </Badge>
          </button>
        )}

        {/* 알림 */}
        {showNotifications && (
          <button
            onClick={() => router.push('/notifications')}
            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="알림"
          >
            <svg className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5-5V9a6 6 0 00-12 0v3l-5 5h5m0 0v1a3 3 0 006 0v-1m-6 0h6" />
            </svg>
            {/* 새 알림 표시 */}
            <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
          </button>
        )}

        {/* 사용자 정보 */}
        {showUserInfo && user && (
          <div className="relative">
            <div className="flex items-center gap-3">
              {/* 회사 정보 */}
              <div className="hidden sm:block text-right">
                <div className="text-sm font-medium text-gray-900">
                  {user.userName}
                </div>
                <div className="text-xs text-gray-500">
                  {user.comName}
                </div>
              </div>

              {/* 사용자 메뉴 버튼 */}
              <div className="relative">
                <button
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  onClick={handleLogout}
                >
                  <div className="w-8 h-8 bg-[#8B4513] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {user.userName.charAt(0)}
                    </span>
                  </div>
                  <svg className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};