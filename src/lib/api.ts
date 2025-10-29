import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { InventoryProduct } from '@/types/api';

/**
 * API 응답 표준 형식
 */
export interface ApiResponse<T = any> {
  responseCode: number;
  data: T;
  responseMsg: string;
  pagination?: {
    nextCursor: string;
    hasNext: boolean;
    limit: number;
  };
  error?: {
    code: string;
    details: any[];
  };
}

/**
 * 페이징 쿼리 파라미터
 */
export interface PaginationParams {
  cursor?: string;
  limit?: number;
}

/**
 * API 클라이언트 클래스
 */
class ApiClient {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.nowentory.com/api/v1',
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });

    this.setupInterceptors();
  }

  /**
   * 요청/응답 인터셉터 설정
   */
  private setupInterceptors(): void {
    // 요청 인터셉터
    this.instance.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // 응답 인터셉터
    this.instance.interceptors.response.use(
      (response: AxiosResponse<ApiResponse>) => response,
      async (error) => {
        const originalRequest = error.config;

        // 401 에러 (토큰 만료)이고 refresh 시도를 하지 않은 경우
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const refreshToken = this.getRefreshToken();
            if (refreshToken) {
              const response = await this.refreshAccessToken(refreshToken);
              if (response.data.responseCode === 1) {
                this.setToken(response.data.data.accessToken);
                this.setRefreshToken(response.data.data.refreshToken);
                return this.instance(originalRequest);
              }
            }
          } catch (refreshError) {
            this.clearTokens();
            window.location.href = '/login';
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  /**
   * 토큰 관리
   */
  private getToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  private setToken(token: string): void {
    localStorage.setItem('accessToken', token);
    // setAuthTokens에서 처리하므로 여기서는 localStorage만 처리
  }

  private getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  private setRefreshToken(token: string): void {
    localStorage.setItem('refreshToken', token);
  }

  private clearTokens(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    // 쿠키도 삭제
    document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
    document.cookie = 'user-info=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
  }

  /**
   * 토큰 갱신
   */
  private async refreshAccessToken(refreshToken: string): Promise<AxiosResponse<ApiResponse>> {
    return this.instance.post('/auth/refresh', { refreshToken });
  }

  /**
   * HTTP 메서드들
   */
  async get<T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.instance.get<ApiResponse<T>>(url, config);
    return response.data;
  }

  async post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.instance.post<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  async put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.instance.put<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  async delete<T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.instance.delete<ApiResponse<T>>(url, config);
    return response.data;
  }

  /**
   * 파일 업로드
   */
  async upload<T = any>(
    url: string,
    file: File,
    type?: string,
    onProgress?: (progressEvent: any) => void
  ): Promise<ApiResponse<T>> {
    const formData = new FormData();
    formData.append('file', file);
    if (type) {
      formData.append('type', type);
    }

    const response = await this.instance.post<ApiResponse<T>>(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: onProgress,
    });

    return response.data;
  }

  /**
   * 토큰 설정 (로그인 후 호출)
   */
  setAuthTokens(accessToken: string, refreshToken: string): void {
    this.setToken(accessToken);
    this.setRefreshToken(refreshToken);
  }

  /**
   * 로그아웃 (토큰 제거)
   */
  logout(): void {
    this.clearTokens();
  }

  /**
   * 재고현황 조회
   */
  async getInventory(params?: {
    size?: number;
    cursor?: string;
    groupCode?: string;
    subgroupCode?: string;
    keyword?: string;
  }): Promise<ApiResponse<InventoryProduct[]>> {
    const queryParams = new URLSearchParams();
    
    if (params?.size) queryParams.append('size', params.size.toString());
    if (params?.cursor) queryParams.append('cursor', params.cursor);
    if (params?.groupCode) queryParams.append('groupCode', params.groupCode);
    if (params?.subgroupCode) queryParams.append('subgroupCode', params.subgroupCode);
    if (params?.keyword) queryParams.append('keyword', params.keyword);

    const url = `/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return this.get<InventoryProduct[]>(url);
  }
}

// 싱글톤 인스턴스
export const apiClient = new ApiClient();