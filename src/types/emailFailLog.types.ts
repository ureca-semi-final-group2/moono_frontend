// 파싱 상태
export type ParseStatus = 'SUCCESS' | 'FAIL';

// SMS 발송 상태
export type SmsSendStatus = 'SUCCESS' | 'PENDING';

// 이메일 실패 로그 아이템
export interface EmailFailLogItem {
  emailFailLogId: number;
  publicInfoId: string;
  smsSendStatus: SmsSendStatus;
  parseStatus: ParseStatus;
  payload: string;        // JSON 문자열
  // 추가 파싱 필드
  userName?: string;
  phoneNumber?: string;
  billingMonth?: string;
}

// 이메일 실패 로그 조회 파라미터
export interface EmailFailLogParams {
  targetMonth?: string;
  page: number;
  size: number;
}

// 이메일 실패 로그 응답
export interface EmailFailLogResponse {
  data: EmailFailLogItem[];
  total: number;
  page: number;
  size: number;
}
