/**
 * 토스트 메시지 타입
 */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

/**
 * 토스트 메시지 객체
 */
export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}
