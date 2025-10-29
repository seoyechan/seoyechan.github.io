import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useUiStore } from '@/store/uiStore';
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const { clearToasts } = useUiStore();

  useEffect(() => {
    // 라우트 변경 시 토스트 메시지 초기화
    const handleRouteChange = () => {
      clearToasts();
    };

    router.events.on('routeChangeStart', handleRouteChange);

    return () => {
      router.events.off('routeChangeStart', handleRouteChange);
    };
  }, [router.events, clearToasts]);

  return <Component {...pageProps} />;
}