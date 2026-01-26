// src/constants/status.ts

/**
 * SMS 발송 상태 라벨
 * FailureListTable 컴포넌트에서 사용
 */
export const SMS_STATUS_LABELS: Record<string, string> = {
  SUCCESS: '발송 완료',
  PENDING: '발송 대기',
  FAILURE: '발송 실패',
};
