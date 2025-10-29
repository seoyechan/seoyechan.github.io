import { create } from 'zustand';

/**
 * 토스트 메시지 타입
 */
export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  duration?: number;
}

/**
 * 모달 상태 타입
 */
export interface ModalState {
  id: string;
  isOpen: boolean;
  title?: string;
  content?: React.ReactNode;
  onConfirm?: () => void;
  onCancel?: () => void;
}

/**
 * UI 상태 인터페이스
 */
interface UiState {
  // 전역 로딩
  globalLoading: boolean;
  
  // 사이드바
  sidebarCollapsed: boolean;
  
  // 토스트
  toasts: ToastMessage[];
  
  // 모달
  modals: ModalState[];

  // 액션들
  setGlobalLoading: (loading: boolean) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  
  // 토스트 관련
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
  
  // 모달 관련
  openModal: (modal: Omit<ModalState, 'isOpen'>) => void;
  closeModal: (id: string) => void;
  clearModals: () => void;
}

/**
 * UI 상태 관리 스토어
 */
export const useUiStore = create<UiState>((set, get) => ({
  // 초기 상태
  globalLoading: false,
  sidebarCollapsed: false, // 디폴트로 펼쳐진 상태
  toasts: [],
  modals: [],

  // 전역 로딩 설정
  setGlobalLoading: (loading) => {
    set({ globalLoading: loading });
  },

  // 사이드바 토글
  toggleSidebar: () => {
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
  },

  // 사이드바 상태 설정
  setSidebarCollapsed: (collapsed) => {
    set({ sidebarCollapsed: collapsed });
  },

  // 토스트 추가
  addToast: (toast) => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    const newToast: ToastMessage = {
      id,
      duration: 5000,
      ...toast,
    };

    set((state) => ({
      toasts: [...state.toasts, newToast],
    }));

    // 자동 제거
    setTimeout(() => {
      get().removeToast(id);
    }, newToast.duration);
  },

  // 토스트 제거
  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }));
  },

  // 모든 토스트 제거
  clearToasts: () => {
    set({ toasts: [] });
  },

  // 모달 열기
  openModal: (modal) => {
    const newModal: ModalState = {
      isOpen: true,
      ...modal,
    };

    set((state) => ({
      modals: [...state.modals, newModal],
    }));
  },

  // 모달 닫기
  closeModal: (id) => {
    set((state) => ({
      modals: state.modals.filter((modal) => modal.id !== id),
    }));
  },

  // 모든 모달 닫기
  clearModals: () => {
    set({ modals: [] });
  },
}));