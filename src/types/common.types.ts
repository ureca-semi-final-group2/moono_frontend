// API 응답 기본 타입
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// 페이지네이션 파라미터
export interface PaginationParams {
  page: number;
  size: number;
}

// 페이지네이션 응답
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  size: number;
  totalPages: number;
}

// 토스트 메시지 타입
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

// 대시보드 통계
export interface DashboardStats {
  totalUsers: number;
  monthlyDeliveries: number;
  successRate: number;
  smsConversions: number;
}
