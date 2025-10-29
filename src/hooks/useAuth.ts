import { useCallback } from 'react';
import { useRouter } from 'next/router';
import { useAuthStore } from '@/store/authStore';
import { useUiStore } from '@/store/uiStore';
import { apiClient } from '@/lib/api';
import { LoginRequest, UserInfo } from '@/types/api';

/**
 * 인증 관련 커스텀 훅
 */
export const useAuth = () => {
  const router = useRouter();
  const { isAuthenticated, user, loading, login, logout, updateUser, setLoading } = useAuthStore();
  const { addToast } = useUiStore();

  /**
   * 로그인 처리
   */
  const handleLogin = useCallback(async (credentials: LoginRequest) => {
    try {
      setLoading(true);

      const response = await apiClient.post('/auth/login', credentials);

      if (response.responseCode === 1) {
        const { accessToken, refreshToken, user: userData } = response.data;

        console.log('Login successful, setting tokens and user info');

        // 토큰 저장
        apiClient.setAuthTokens(accessToken, refreshToken);

        // 사용자 상태 업데이트 - API 응답의 user 필드를 UserInfo 형식으로 변환
        const userInfo: UserInfo = {
          userId: userData.userId,
          comCode: userData.comCode,
          comName: userData.comName,
          comType: userData.comType,
          comTypeName: userData.comType === 'I' ? '수입업체' : '유통업체',
          userName: userData.userName,
          email: '',
          phone: '',
          approved: 'Y',
          approvedName: null,
          approvedAt: '',
          createdAt: '',
          regiUser: '',
          regiDate: '',
          modiUser: '',
          modiDate: '',
          approvalStatusName: '승인됨',
          comTypeDisplayName: userData.comType === 'I' ? '수입업체' : '유통업체'
        };

        console.log('Setting user info to state:', userInfo);
        login(userInfo);

        // 미들웨어에서 사용할 수 있도록 사용자 정보를 쿠키에 저장 (더 안전한 방식)
        const userInfoString = encodeURIComponent(JSON.stringify(userInfo));
        const expires = new Date(Date.now() + 3600000).toUTCString(); // 1시간
        
        document.cookie = `auth-token=${accessToken}; path=/; expires=${expires}; secure=${window.location.protocol === 'https:'}; samesite=lax`;
        document.cookie = `user-info=${userInfoString}; path=/; expires=${expires}; secure=${window.location.protocol === 'https:'}; samesite=lax`;

        console.log('Cookies set:', {
          'auth-token': accessToken.substring(0, 10) + '...',
          'user-info': userInfoString.substring(0, 50) + '...'
        });

        addToast({
          type: 'success',
          message: '로그인되었습니다.',
        });

        // 라우터 리다이렉트는 login 페이지에서 처리하도록 변경
        return { success: true, redirectPath: userData.comType === 'I' ? '/importer/dashboard' : '/distributor/dashboard' };
      } else {
        throw new Error(response.responseMsg);
      }
    } catch (error: any) {
      const message = error.response?.data?.responseMsg || '로그인에 실패했습니다.';
      
      addToast({
        type: 'error',
        message,
      });

      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  }, [setLoading, login, addToast]);

  /**
   * 로그아웃 처리
   */
  const handleLogout = useCallback(async () => {
    try {
      // API 로그아웃 호출 (선택사항)
      // await apiClient.post('/auth/logout');
      
      // 토큰 제거
      apiClient.logout();
      
      // 상태 초기화
      logout();

      addToast({
        type: 'info',
        message: '로그아웃되었습니다.',
      });

      // 로그인 페이지로 이동
      router.push('/login');
    } catch (error) {
      // 로그아웃 실패해도 클라이언트 상태는 초기화
      apiClient.logout();
      logout();
      router.push('/login');
    }
  }, [logout, addToast, router]);

  /**
   * 내 정보 조회
   */
  const fetchUserInfo = useCallback(async () => {
    try {
      const response = await apiClient.post('/users/me');

      if (response.responseCode === 1) {
        updateUser(response.data);
        return response.data;
      }
    } catch (error) {
      console.error('사용자 정보 조회 실패:', error);
    }
  }, [updateUser]);

  /**
   * 인증 상태 확인 (페이지 접근 제어용)
   */
  const requireAuth = useCallback((redirectTo = '/login') => {
    if (!isAuthenticated) {
      router.push(redirectTo);
      return false;
    }
    return true;
  }, [isAuthenticated, router]);

  /**
   * 권한 확인 (수입업체/유통업체)
   */
  const hasPermission = useCallback((requiredType: 'I' | 'D') => {
    return user?.comType === requiredType;
  }, [user]);

  return {
    // 상태
    isAuthenticated,
    user,
    loading,

    // 액션
    handleLogin,
    handleLogout,
    fetchUserInfo,
    requireAuth,
    hasPermission,

    // 헬퍼
    isImporter: user?.comType === 'I',
    isDistributor: user?.comType === 'D',
  };
};