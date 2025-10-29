import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/hooks/useAuth';

export interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'I' | 'D'; // I: Importer, D: Distributor
  fallback?: React.ReactNode;
}

export const ProtectedRoute = ({
  children,
  requiredRole,
  fallback
}: ProtectedRouteProps) => {
  const router = useRouter();
  const { isAuthenticated, user, loading } = useAuth();
  const [isChecking, setIsChecking] = useState(true);
  const [hasRedirected, setHasRedirected] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      console.log('ProtectedRoute checking auth:', { 
        isAuthenticated, 
        user: user?.comType, 
        loading, 
        hasRedirected,
        currentPath: router.asPath
      });
      
      // 이미 리다이렉트했거나 로딩 중이면 대기
      if (loading || hasRedirected) {
        console.log('Still loading or already redirected...');
        return;
      }

      // 인증되지 않은 경우 로그인 페이지로 리다이렉트
      if (!isAuthenticated) {
        console.log('Not authenticated, redirecting to login');
        setHasRedirected(true);
        window.location.href = '/login';
        return;
      }

      // 사용자 정보가 없는 경우
      if (!user) {
        console.log('No user info, redirecting to login');
        setHasRedirected(true);
        window.location.href = '/login';
        return;
      }

      // 역할 권한 체크
      if (requiredRole && user.comType !== requiredRole) {
        console.log('Wrong role, redirecting:', { required: requiredRole, actual: user.comType });
        // 권한이 없는 경우 해당 역할의 홈페이지로 리다이렉트
        const redirectPath = user.comType === 'I' ? '/importer/dashboard' : '/distributor/dashboard';
        setHasRedirected(true);
        window.location.href = redirectPath;
        return;
      }

      console.log('Auth check passed');
      setIsChecking(false);
    };

    // 약간의 지연을 두고 체크하여 상태가 안정화되도록 함
    const timer = setTimeout(checkAuth, 100);
    return () => clearTimeout(timer);
  }, [isAuthenticated, user, loading, requiredRole, hasRedirected, router.asPath]);

  // 로딩 중이거나 권한 체크 중인 경우
  if (loading || isChecking) {
    return fallback || (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8B4513] mx-auto mb-4"/>
          <p className="text-gray-600">권한 확인 중...</p>
        </div>
      </div>
    );
  }

  // 인증되지 않았거나 권한이 없는 경우
  if (!isAuthenticated || !user) {
    return fallback || (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-600">인증 중...</p>
        </div>
      </div>
    );
  }

  // 역할 권한이 있는 경우에만 children 렌더링
  return <>{children}</>;
};