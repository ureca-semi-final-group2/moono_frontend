// src/types/failure.ts

/**
 * 발송 실패 내역 관련 타입 정의
 * 
 * API 엔드포인트:
 * - GET /api/v1/emailFailLogs
 * - POST /api/v1/emailFailLogs/batch-sms
 */

// ===== 1. 실패 내역 아이템 =====

/**
 * 이메일 발송 실패 항목
 * (백엔드 API 응답에서 사용)
 */
export interface FailLogItem {
  id: number;
  emailFailLogId: number;      // 실패 로그 ID
  publicInfoId: string;        // 공개 정보 ID
  userName: string;            // 사용자 이름
  name: string;                // 이름 (호환용)
  phoneNumber: string;         // 마스킹된 상태로 제공 (예: ***-****-5678)
  parseStatus: ParseStatus;    // 파싱 상태
  smsSendStatus: SmsStatus;    // SMS 발송 상태
  payload: string;             // JSON 페이로드 (청구서 정보 등)
  status: 'PENDING';           // 현재는 PENDING 상태만 조회됨
}

/**
 * EmailFailLogItem 타입 (별칭)
 * 기존 코드 호환성을 위해 추가
 */
export type EmailFailLogItem = FailLogItem;

// ===== 2. API 요청/응답 타입 =====

/**
 * 실패 내역 조회 요청 파라미터
 * GET /api/v1/emailFailLogs
 */
export interface EmailFailLogParams {
  page: number;      // 페이지 번호 (0부터 시작)
  size: number;      // 페이지당 항목 수
}

/**
 * 실패 내역 조회 응답
 * (백엔드 명세에 맞춤: totalCount + items)
 */
export interface FailLogResponse {
  totalCount: number;
  items: FailLogItem[];
}

/**
 * SMS 일괄 발송 응답
 * POST /api/v1/emailFailLogs/batch-sms
 */
export interface BatchSmsResponse {
  successCount: number;   // 발송 성공 건수
  failedCount: number;    // 발송 실패 건수
  totalProcessed: number; // 총 처리 건수
}