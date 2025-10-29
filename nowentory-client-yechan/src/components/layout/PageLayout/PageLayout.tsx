import React from 'react';
import Head from 'next/head';
import { cn } from '@/lib/utils';
import { Header } from '../Header';
import { Sidebar } from '../Sidebar';
import { useUiStore } from '@/store/uiStore';
import { useAuth } from '@/hooks/useAuth';

export interface PageLayoutProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  showSidebar?: boolean;
  showHeader?: boolean;
  className?: string;
  contentClassName?: string;
}

/**
 * 페이지 레이아웃 컴포넌트
 * @param title 페이지 제목
 * @param description 페이지 설명 (SEO)
 * @param children 페이지 내용
 * @param showSidebar 사이드바 표시 여부
 * @param showHeader 헤더 표시 여부
 * @param className 레이아웃 클래스명
 * @param contentClassName 콘텐츠 영역 클래스명
 */
export const PageLayout = ({
  title,
  description,
  children,
  showSidebar = true,
  showHeader = true,
  className,
  contentClassName
}: PageLayoutProps) => {
  const { sidebarCollapsed } = useUiStore();
  const { isAuthenticated } = useAuth();

  const pageTitle = title ? `${title} - Nowentory` : 'Nowentory - 가구 재고 통합 관리';

  const layoutClasses = cn(
    'min-h-screen bg-gray-50',
    'flex',
    className
  );

  const mainClasses = cn(
    'flex-1 flex flex-col',
    'transition-all duration-300',
    showSidebar && isAuthenticated && (
      sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'
    )
  );

  const contentClasses = cn(
    'flex-1 p-6',
    contentClassName
  );

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        {description && <meta name="description" content={description} />}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={layoutClasses}>
        {/* 사이드바 */}
        {showSidebar && isAuthenticated && (
          <div className={cn(
            'fixed left-0 top-0 h-full z-30',
            'lg:relative lg:z-auto',
            'transition-transform duration-300',
            sidebarCollapsed ? 'w-16' : 'w-64'
          )}>
            <Sidebar />
          </div>
        )}

        {/* 메인 콘텐츠 */}
        <main className={mainClasses}>
          {/* 헤더 */}
          {showHeader && isAuthenticated && (
            <Header title={title} />
          )}

          {/* 페이지 콘텐츠 */}
          <div className={contentClasses}>
            {children}
          </div>
        </main>
      </div>
    </>
  );
};