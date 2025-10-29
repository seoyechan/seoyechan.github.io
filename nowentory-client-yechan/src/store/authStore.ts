import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserInfo } from '@/types/api';

/**
 * 인증 상태 인터페이스
 */
interface AuthState {
  // 상태
  isAuthenticated: boolean;
  user: UserInfo | null;
  loading: boolean;
  
  // 액션
  login: (user: UserInfo) => void;
  logout: () => void;
  updateUser: (user: Partial<UserInfo>) => void;
  setLoading: (loading: boolean) => void;
  initializeAuth: () => void;
}

/**
 * 인증 상태 관리 스토어
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // 초기 상태
      isAuthenticated: false,
      user: null,
      loading: false,

      // 로그인
      login: (user) => {
        set({
          isAuthenticated: true,
          user,
          loading: false,
        });
      },

      // 로그아웃
      logout: () => {
        set({
          isAuthenticated: false,
          user: null,
          loading: false,
        });
      },

      // 사용자 정보 업데이트
      updateUser: (userData) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        }));
      },

      // 로딩 상태 설정
      setLoading: (loading) => {
        set({ loading });
      },

      // 인증 상태 초기화
      initializeAuth: () => {
        // persist 미들웨어가 이미 상태를 복원하므로 별도 처리 불필요
        // 필요시 토큰 유효성 검증 등 추가 로직 구현
        console.log('Auth initialized');
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    }
  )
);