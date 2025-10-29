import { useState, useCallback } from 'react';
import { apiClient, ApiResponse } from '@/lib/api';
import { useUiStore } from '@/store/uiStore';

/**
 * API 호출 상태
 */
interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * API 호출 훅 옵션
 */
interface UseApiOptions {
  showErrorToast?: boolean;
  showSuccessToast?: boolean;
  successMessage?: string;
}

/**
 * API 호출 커스텀 훅
 */
export const useApi = <T = any>(options: UseApiOptions = {}) => {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const { addToast } = useUiStore();
  const { showErrorToast = true, showSuccessToast = false, successMessage } = options;

  /**
   * API 요청 실행
   */
  const execute = useCallback(async (
    apiCall: () => Promise<ApiResponse<T>>
  ): Promise<T | null> => {
    setState({ data: null, loading: true, error: null });

    try {
      const response = await apiCall();

      if (response.responseCode === 1) {
        setState({ data: response.data, loading: false, error: null });

        if (showSuccessToast) {
          addToast({
            type: 'success',
            message: successMessage || response.responseMsg,
          });
        }

        return response.data;
      } else {
        throw new Error(response.responseMsg);
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.responseMsg || error.message || 'API 요청 실패';
      
      setState({ data: null, loading: false, error: errorMessage });

      if (showErrorToast) {
        addToast({
          type: 'error',
          message: errorMessage,
        });
      }

      return null;
    }
  }, [addToast, showErrorToast, showSuccessToast, successMessage]);

  /**
   * 상태 초기화
   */
  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return {
    ...state,
    execute,
    reset,
  };
};

/**
 * 페이징 API 호출 훅
 */
export const usePaginationApi = <T = any>(options: UseApiOptions = {}) => {
  const [state, setState] = useState<ApiState<T[]>>({
    data: [],
    loading: false,
    error: null,
  });

  const [pagination, setPagination] = useState<{
    nextCursor: string | null;
    hasNext: boolean;
    limit: number;
  }>({
    nextCursor: null,
    hasNext: false,
    limit: 20,
  });

  const { addToast } = useUiStore();
  const { showErrorToast = true } = options;

  /**
   * 첫 페이지 로드
   */
  const loadFirst = useCallback(async (
    apiCall: (params: { cursor?: string; limit: number }) => Promise<ApiResponse<T[]>>,
    limit = 20
  ): Promise<T[] | null> => {
    setState({ data: [], loading: true, error: null });

    try {
      const response = await apiCall({ limit });

      if (response.responseCode === 1) {
        setState({ data: response.data, loading: false, error: null });
        setPagination({
          nextCursor: response.pagination?.nextCursor || null,
          hasNext: response.pagination?.hasNext || false,
          limit,
        });

        return response.data;
      } else {
        throw new Error(response.responseMsg);
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.responseMsg || error.message || 'API 요청 실패';
      
      setState({ data: [], loading: false, error: errorMessage });

      if (showErrorToast) {
        addToast({
          type: 'error',
          message: errorMessage,
        });
      }

      return null;
    }
  }, [addToast, showErrorToast]);

  /**
   * 다음 페이지 로드
   */
  const loadMore = useCallback(async (
    apiCall: (params: { cursor?: string; limit: number }) => Promise<ApiResponse<T[]>>
  ): Promise<T[] | null> => {
    if (!pagination.hasNext || state.loading) return null;

    setState(prev => ({ ...prev, loading: true }));

    try {
      const response = await apiCall({
        cursor: pagination.nextCursor!,
        limit: pagination.limit,
      });

      if (response.responseCode === 1) {
        setState(prev => ({
          data: [...(prev.data || []), ...response.data],
          loading: false,
          error: null,
        }));

        setPagination({
          nextCursor: response.pagination?.nextCursor || null,
          hasNext: response.pagination?.hasNext || false,
          limit: pagination.limit,
        });

        return response.data;
      } else {
        throw new Error(response.responseMsg);
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.responseMsg || error.message || 'API 요청 실패';
      
      setState(prev => ({ ...prev, loading: false, error: errorMessage }));

      if (showErrorToast) {
        addToast({
          type: 'error',
          message: errorMessage,
        });
      }

      return null;
    }
  }, [state.loading, pagination, addToast, showErrorToast]);

  /**
   * 상태 초기화
   */
  const reset = useCallback(() => {
    setState({ data: [], loading: false, error: null });
    setPagination({ nextCursor: null, hasNext: false, limit: 20 });
  }, []);

  return {
    ...state,
    pagination,
    loadFirst,
    loadMore,
    reset,
  };
};