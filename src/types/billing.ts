// src/types/billing.ts

/**
 * 청구서 발송 상태
 * - CREATED: 미발송 (정산 완료, 발송 전)
 * - COMPLETED: 발송 성공
 * - FAILED: 발송 실패
 * - SEND_PENDING: 발송 대기 중
 * - IN_QUIET_HOUR: 야간 시간대 대기
 */
export type SendStatus = 'CREATED' | 'COMPLETED' | 'SEND_SUCCESS' | 'FAILED' | 'SEND_FAIL' | 'SEND_PENDING' | 'IN_QUIET_HOUR';

/**
 * 1. 청구서 목록 조회 요청 파라미터
 * GET /api/v1/billings
 */
export interface BillingSearchParams {
  year: number;           // 조회 년도 (필수)
  month: number;          // 조회 월 1-12 (필수)
  keyword?: string;       // 검색어 - 이름 또는 이메일 부분 일치 (선택)
  sendStatus?: SendStatus; // 발송 상태 필터링 (선택)
  page?: number;          // 페이지 번호 (0부터 시작, 기본값: 0)
  size?: number;          // 페이지당 개수 (기본값: 10, 최대: 100)
}

/**
 * 2. 청구서 항목 (목록 조회 응답의 items 내부)
 * [수정] billingId를 string으로 변경 - Java Long 타입의 정밀도 손실 방지
 */
export interface BillingItem {
  billingId: string;       // 청구서 ID (Long 정밀도 손실 방지를 위해 string)
  publicInfoId: string;    // 공개 정보 ID (예: "PUB-001")
  userName: string;        // 사용자 이름
  userEmail: string;       // 사용자 이메일
  billingDate: string;     // 청구서 발송 날짜 (ISO 8601 형식)
  sendStatus: SendStatus;  // 발송 상태
  totalAmount: number;     // 총 청구 금액 (원)
  billingMonth: string;    // 청구 월 (YYYY-MM 형식)
}

/**
 * 3. 청구서 목록 조회 응답
 * [List 형태를 content 로 변경] - 자바의 Page 구조에 맞춰야함
 * items → content, totalCount → totalElements 로 변경
 * GET /api/v1/billings
 */
export interface BillingSearchResponse {
  content: BillingItem[];  // 청구서 목록
  totalElements: number;   // 전채 개수 
  totalPages: number;      // 전체 페이지 수
  number: number;
  size: number;
}

/**
 * 4. 청구서 상세 조회 (HTML 템플릿) 응답
 * GET /api/v1/billings/{billingId}/preview
 */
export interface BillingDetailResponse {
  billingId: string;       // 청구서 ID (Long 정밀도 손실 방지를 위해 string)
  userName: string;        // 사용자 이름
  userEmail: string;       // 사용자 이메일 (마스킹된 상태: mo***@uplus.co.kr)
  billingMonth: string;    // 청구 월 (YYYY-MM 형식)
  sendStatus: SendStatus;  // 발송 상태
  htmlSubject: string;     // 이메일 제목
  htmlContent: string;     // 이메일 본문 (HTML)
}

/**
 * 5. 강제 발송 요청 바디
 * POST /api/v1/billings/{billingId}/resend
 */
export interface BillingResendRequest {
  reason: string;          // 재발송 사유 (예: "고객 요청으로 인한 재발송")
}

/**
 * 6. 강제 발송 응답
 * POST /api/v1/billings/{billingId}/resend
 */
export interface BillingResendResponse {
  success: boolean;        // 성공 여부
  message: string;         // 응답 메시지
  billingId: string;       // 청구서 ID (Long 정밀도 손실 방지를 위해 string)
  requestedAt: string;     // 요청 시각 (ISO 8601 형식)
}
