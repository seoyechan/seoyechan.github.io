import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';

interface MenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  href?: string;
  children?: MenuItem[];
}

export interface ImporterSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

export const ImporterSidebar = ({
  isOpen,
  onToggle,
  className
}: ImporterSidebarProps) => {
  const router = useRouter();
  const { user } = useAuthStore();

  const menuItems: MenuItem[] = [
    {
      id: 'products',
      label: '상품 관리',
      children: [
        { 
          id: 'products-add', 
          label: '상품 등록', 
          href: '/importer/products/add'
        },
        { 
          id: 'products-bulk-add', 
          label: '상품 일괄 등록', 
          href: '/importer/products/bulk-add'
        }
      ]
    },
    {
      id: 'inventory',
      label: '재고 관리',
      children: [
        { 
          id: 'inventory-status', 
          label: '재고 현황 관리', 
          href: '/importer/inventory'
        }
      ]
    },
    {
      id: 'purchase',
      label: '구매 관리',
      children: [
        { 
          id: 'purchase-requests', 
          label: '구매요청 관리', 
          href: '/importer/purchase/requests'
        },
        { 
          id: 'purchase-shipping', 
          label: '배송/출고 관리', 
          href: '/importer/purchase/shipping'
        }
      ]
    },
    {
      id: 'distributors',
      label: '거래처 관리',
      children: [
        { 
          id: 'distributors-status', 
          label: '거래처 현황 관리', 
          href: '/importer/distributors'
        }
      ]
    }
  ];

  const isActiveRoute = (href: string) => {
    return router.pathname === href || router.pathname.startsWith(href + '/');
  };

  const isParentActive = (item: MenuItem) => {
    if (item.href && isActiveRoute(item.href)) return true;
    if (item.children) {
      return item.children.some(child => child.href && isActiveRoute(child.href));
    }
    return false;
  };

  const [expandedItems, setExpandedItems] = React.useState<string[]>(() => {
    const expanded: string[] = [];
    menuItems.forEach(item => {
      if (isParentActive(item)) {
        expanded.push(item.id);
      }
    });
    return expanded;
  });

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const sidebarClasses = cn(
    'bg-white border-r border-gray-200 transition-all duration-300 shadow-lg',
    'flex flex-col h-full',
    isOpen ? 'w-64' : 'w-16',
    className
  );

  const MenuItem = ({ item, depth = 0 }: { item: MenuItem; depth?: number }) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const isActive = item.href ? isActiveRoute(item.href) : isParentActive(item);

    const itemClasses = cn(
      'flex items-center justify-between px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200',
      'hover:bg-gray-50',
      depth > 0 && 'ml-4 pl-4 border-l border-gray-200',
      isActive && 'bg-[#8B4513]/10 text-[#8B4513]',
      !isActive && 'text-gray-700'
    );

    if (hasChildren) {
      return (
        <div>
          <button
            onClick={() => toggleExpanded(item.id)}
            className={itemClasses}
          >
            <span 
              className="flex-1 text-left"
            >
              {item.label}
            </span>
            {isOpen && (
              <svg
                className={cn(
                  'h-4 w-4 transition-transform duration-200 ml-2',
                  isExpanded ? 'transform rotate-180' : ''
                )}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </button>
          
          {isOpen && isExpanded && item.children && (
            <div className="mt-1 space-y-1">
              {item.children.map(child => (
                <MenuItem key={child.id} item={child} depth={depth + 1} />
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link href={item.href || '#'}>
        <div 
          className={itemClasses}
        >
          <span>
            {item.label}
          </span>
        </div>
      </Link>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={onToggle}
        />
      )}

      <aside className={sidebarClasses}>
        {/* 로고 영역 제거: 상단 헤더로 이동했으므로 빈 구분선만 유지 */}
        <div className="border-b border-gray-200" />

        {/* Navigation */}
        <nav className="flex-1 p-3 mt-3 space-y-2 overflow-y-auto">
          {menuItems.map(item => (
            <MenuItem key={item.id} item={item} />
          ))}
        </nav>

        {/* 하단 프로필 아이콘 */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center justify-center">
            <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">N</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};