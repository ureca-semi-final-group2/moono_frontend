import { SendStatus, ParseStatus, SmsSendStatus } from '../types/user.types';

// 발송 상태 라벨
export const SEND_STATUS_LABELS: Record<SendStatus, string> = {
  CREATED: '생성됨',
  SEND_PENDING: '발송 대기',
  IN_QUIET_HOUR: '발송 대기(야간)',
  SENDING: '발송 중',
  COMPLETED: '발송 완료',
  FAILED: '발송 실패',
};

// 발송 상태 컬러 (Tailwind 클래스)
export const SEND_STATUS_COLORS: Record<SendStatus, string> = {
  CREATED: 'bg-gray-500 text-white',
  SEND_PENDING: 'bg-blue-500 text-white',
  IN_QUIET_HOUR: 'bg-warning text-white',
  SENDING: 'bg-blue-600 text-white',
  COMPLETED: 'bg-success text-white',
  FAILED: 'bg-error text-white',
};

// 파싱 상태 라벨
export const PARSE_STATUS_LABELS: Record<ParseStatus, string> = {
  SUCCESS: '파싱 성공',
  FAIL: '파싱 실패',
};

// 파싱 상태 컬러
export const PARSE_STATUS_COLORS: Record<ParseStatus, string> = {
  SUCCESS: 'bg-success text-white',
  FAIL: 'bg-error text-white',
};

// SMS 발송 상태 라벨
export const SMS_STATUS_LABELS: Record<SmsSendStatus, string> = {
  SUCCESS: 'SMS 전송 완료',
  PENDING: 'SMS 대기',
};

// SMS 발송 상태 컬러
export const SMS_STATUS_COLORS: Record<SmsSendStatus, string> = {
  SUCCESS: 'bg-success text-white',
  PENDING: 'bg-warning text-white',
};

// 발송 가능한 상태 체크
export const isSendableStatus = (status: SendStatus): boolean => {
  return status === 'SEND_PENDING' || status === 'IN_QUIET_HOUR' || status === 'FAILED';
};
