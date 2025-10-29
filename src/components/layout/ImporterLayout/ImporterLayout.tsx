import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Header } from '../Header';
import { ImporterSidebar } from '../ImporterSidebar';

export interface ImporterLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}

export const ImporterLayout = ({
  children,
  title,
  subtitle,
  className
}: ImporterLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const containerClasses = cn(
    'min-h-screen bg-gray-50',
    className
  );

  return (
    <div className={containerClasses}>
      {/* 고정된 사이드바 */}
      <ImporterSidebar
        isOpen={sidebarOpen}
        onToggle={toggleSidebar}
        className="fixed left-0 top-16 h-[calc(100vh-4rem)] z-40"
      />

      {/* 고정된 헤더 - 전체 너비 */}
      <Header
        title={title}
        showUserInfo={true}
        showNotifications={true}
        showCart={false}
        className={cn(
          'fixed top-0 left-0 right-0 z-50',
          'transition-all duration-300',
          sidebarOpen ? 'pl-12' : 'pl-4'
        )}
      />

      {/* 메인 콘텐츠 영역 */}
      <div className={cn(
        'transition-all duration-300 flex-1 pt-16',
        sidebarOpen ? 'ml-64' : 'ml-16'
      )}>
        {/* 스크롤 가능한 메인 콘텐츠 */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};