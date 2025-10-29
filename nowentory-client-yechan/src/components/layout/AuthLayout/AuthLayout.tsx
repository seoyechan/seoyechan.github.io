import React from 'react';
import Head from 'next/head';
import { cn } from '@/lib/utils';

export interface AuthLayoutProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * 인증 페이지 전용 레이아웃 컴포넌트
 * @param title 페이지 제목
 * @param description 페이지 설명 (SEO)
 * @param children 페이지 내용
 * @param className 레이아웃 클래스명
 */
export const AuthLayout = ({
  title,
  description,
  children,
  className
}: AuthLayoutProps) => {
  const pageTitle = title ? `${title} - Nowentory` : 'Nowentory - 가구 재고 통합 관리';

  const layoutClasses = cn(
    'min-h-screen',
    'bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100',
    'flex items-center justify-center',
    'p-4 sm:p-6',
    className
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
        <div className="w-full max-w-md sm:max-w-lg md:max-w-4xl">
          {children}
        </div>
      </div>
    </>
  );
};