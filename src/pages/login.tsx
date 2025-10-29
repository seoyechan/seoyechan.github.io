import React, { useState } from 'react';
import { LoginForm } from '@/components/feature/LoginForm';
import { useAuth } from '@/hooks/useAuth';
import { LoginRequest } from '@/types/api';

export default function LoginPage() {
  const { handleLogin: authLogin, loading } = useAuth();
  const [error, setError] = useState<string>('');
  const [isRedirecting, setIsRedirecting] = useState(false);

  // 로그인 페이지에서는 인증 체크를 하지 않음 - ProtectedRoute에서 처리

  const handleLogin = async (data: LoginRequest) => {
    console.log('Login attempt:', data);
    setError('');
    setIsRedirecting(false);

    try {
      const result = await authLogin(data);
      console.log('Login result:', result);
      
      if (result.success && result.redirectPath) {
        console.log('Login successful, redirecting to:', result.redirectPath);
        setIsRedirecting(true);
        
        // 쿠키가 설정될 시간을 주기 위해 약간 지연 후 리다이렉트
        setTimeout(() => {
          console.log('Current cookies:', document.cookie);
          window.location.href = result.redirectPath;
        }, 100);
      } else if (result.error) {
        setError(result.error);
      } else if (!result.success) {
        setError('아이디 또는 비밀번호가 올바르지 않습니다.');
      }
    } catch (error) {
      console.error('로그인 오류:', error);
      setError('로그인 중 오류가 발생했습니다. 다시 시도해주세요.');
    }
  };

  // 리다이렉트 중일 때만 로딩 화면 표시
  if (isRedirecting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8B4513] mx-auto mb-4"/>
          <p className="text-gray-600">리다이렉트 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <LoginForm
        onSubmit={handleLogin}
        isLoading={loading}
        error={error}
      />
    </div>
  );
}