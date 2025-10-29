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
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const containerClasses = cn(
    'min-h-screen bg-gray-50',
    className
  );

  return (
    <div className={containerClasses}>
      <ImporterSidebar
        isOpen={sidebarOpen}
        onToggle={toggleSidebar}
      />

      <div className={cn(
        'transition-all duration-300',
        sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'
      )}>
        <Header
          title={title}
          showUserInfo={true}
          showNotifications={true}
          showCart={false}
        />

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};