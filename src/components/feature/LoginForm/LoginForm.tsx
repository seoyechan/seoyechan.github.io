import React, { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button, Input } from '@/components/ui';
import { LoginRequest } from '@/types/api';

export interface LoginFormProps {
  onSubmit: (data: LoginRequest) => Promise<void> | void;
  isLoading?: boolean;
  error?: string;
  className?: string;
}

export const LoginForm = ({
  onSubmit,
  isLoading = false,
  error,
  className
}: LoginFormProps) => {
  const [formData, setFormData] = useState<LoginRequest>({
    userId: '',
    password: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (field: keyof LoginRequest, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.userId.trim() || !formData.password.trim()) {
      return;
    }

    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('로그인 실패:', error);
    }
  };

  const isFormValid = formData.userId.trim() && formData.password.trim();

  const containerClasses = cn(
    'w-full max-w-md mx-auto',
    className
  );

  return (
    <div className={containerClasses}>
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-[#8B4513] rounded-lg mb-4">
          <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Nowentory</h1>
        <p className="text-gray-600">가구 재고 관리 시스템에 로그인하세요</p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-red-700 text-sm">{error}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="userId" className="block text-sm font-medium text-gray-700 mb-2">
            아이디
          </label>
          <Input
            id="userId"
            type="text"
            value={formData.userId}
            onChange={(e) => handleInputChange('userId', e.target.value)}
            placeholder="아이디를 입력하세요"
            disabled={isLoading}
            required
            autoComplete="username"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            비밀번호
          </label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              placeholder="비밀번호를 입력하세요"
              disabled={isLoading}
              required
              autoComplete="current-password"
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
              disabled={isLoading}
            >
              {showPassword ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L12 12m0 0l3.878 3.878M12 12l-3.878-3.878" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={isLoading}
              className="rounded border-gray-300 text-[#8B4513] focus:ring-[#8B4513] focus:ring-offset-0"
            />
            <span className="text-sm text-gray-700">로그인 상태 유지</span>
          </label>

          <Link 
            href="/forgot-password"
            className="text-sm text-[#8B4513] hover:text-[#8B4513]/80 transition-colors"
          >
            비밀번호 찾기
          </Link>
        </div>

        <Button
          type="submit"
          size="large"
          disabled={!isFormValid || isLoading}
          className="w-full"
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
              </svg>
              <span>로그인 중...</span>
            </div>
          ) : (
            '로그인'
          )}
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="text-center text-sm text-gray-600">
          <span>계정이 없으신가요? </span>
          <Link 
            href="/register"
            className="text-[#8B4513] hover:text-[#8B4513]/80 font-medium transition-colors"
          >
            회원가입
          </Link>
        </div>
      </div>

      <div className="mt-8">
        <div className="text-center">
          <p className="text-xs text-gray-500">
            © 2024 Nowentory. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};