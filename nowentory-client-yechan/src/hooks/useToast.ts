import { useCallback } from 'react';
import { useUiStore, ToastMessage } from '@/store/uiStore';

/**
 * 토스트 메시지 커스텀 훅
 */
export const useToast = () => {
  const { addToast, removeToast, clearToasts } = useUiStore();

  /**
   * 성공 토스트
   */
  const success = useCallback((message: string, title?: string) => {
    addToast({
      type: 'success',
      message,
      title,
    });
  }, [addToast]);

  /**
   * 에러 토스트
   */
  const error = useCallback((message: string, title?: string) => {
    addToast({
      type: 'error',
      message,
      title,
    });
  }, [addToast]);

  /**
   * 경고 토스트
   */
  const warning = useCallback((message: string, title?: string) => {
    addToast({
      type: 'warning',
      message,
      title,
    });
  }, [addToast]);

  /**
   * 정보 토스트
   */
  const info = useCallback((message: string, title?: string) => {
    addToast({
      type: 'info',
      message,
      title,
    });
  }, [addToast]);

  /**
   * 커스텀 토스트
   */
  const custom = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    addToast(toast);
  }, [addToast]);

  return {
    success,
    error,
    warning,
    info,
    custom,
    remove: removeToast,
    clear: clearToasts,
  };
};