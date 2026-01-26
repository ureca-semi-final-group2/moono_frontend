import api from '../api';
import type { 
  BillingSearchParams,
  BillingSearchResponse,
  BillingDetailResponse,
  BillingResendRequest,
  BillingResendResponse
} from '../../types/billing';

// 목업 데이터 지움
// 이미 biilingApi 에서 청구서 검색 시 유저 검색 기능도 포함하고 있기때문에
// userApi.ts 삭제

/**
 * billingId를 string으로 변환하는 헬퍼 함수
 * - 백엔드에서 number로 올 수 있으므로 항상 string으로 변환
 */
const normalizeBillingId = (id: string | number): string => {
  return String(id);
};

/**
 * 1. 청구서 목록 조회 (검색)
 * GET /api/v1/billings
 * 
 * @param params - 검색 파라미터 (year, month, keyword, sendStatus, page, size)
 * @returns 청구서 목록 및 페이지네이션 정보
 * 
 * @example
 * ```ts
 * const result = await searchBillings({ 
 *   year: 2024, 
 *   month: 1, 
 *   keyword: '김무너',
 *   page: 0,
 *   size: 10
 * });
 * ```
 */
export const searchBillings = async (params: BillingSearchParams): Promise<BillingSearchResponse> => {
  const response = await api.get<BillingSearchResponse>('/api/v1/billings', {
    params,
  });
  
  // billingId를 string으로 정규화 (백엔드에서 number로 올 수 있음)
  const normalizedData: BillingSearchResponse = {
    ...response.data,
    content: response.data.content.map(item => ({
      ...item,
      billingId: normalizeBillingId(item.billingId),
    })),
  };
  
  return normalizedData;
};

/**
 * 2. 청구서 상세 조회 (HTML 템플릿 미리보기)
 * GET /api/v1/billings/{billingId}/preview
 * 
 * @param billingId - 청구서 ID (string 타입 - Long 정밀도 손실 방지)
 * @returns 청구서 상세 정보 (이메일 제목 + HTML 본문 포함)
 * 
 * @example
 * ```ts
 * const detail = await getBillingPreview("1001");
 * console.log(detail.htmlContent); // HTML 본문
 * ```
 */
export const getBillingPreview = async (billingId: string): Promise<BillingDetailResponse> => {
  // billingId 검증 및 로깅
  if (!billingId) {
    throw new Error(`Invalid billingId: ${billingId} (type: ${typeof billingId})`);
  }
  
  // number 타입이면 string으로 변환
  const stringBillingId = String(billingId).trim();
  if (!stringBillingId) {
    throw new Error('billingId cannot be empty');
  }
  
  console.log('[API] getBillingPreview 호출:', { 
    billingId: stringBillingId, 
    type: typeof stringBillingId,
    url: `/api/v1/billings/${stringBillingId}/preview`
  });
  
  const response = await api.get<BillingDetailResponse>(`/api/v1/billings/${stringBillingId}/preview`);
  
  // billingId를 string으로 정규화
  return {
    ...response.data,
    billingId: normalizeBillingId(response.data.billingId),
  };
};

/**
 * 3. 강제 발송 요청 (청구서 즉시 재발송)
 * POST /api/v1/billings/{billingId}/resend
 * 
 * @param billingId - 청구서 ID (string 타입 - Long 정밀도 손실 방지)
 * @param request - 재발송 사유
 * @returns 발송 요청 결과
 * 
 * @example
 * ```ts
 * const result = await resendBilling("1001", {
 *   reason: '고객 요청으로 인한 재발송'
 * });
 * ```
 */
export const resendBilling = async (
  billingId: string,
  request: BillingResendRequest
): Promise<BillingResendResponse> => {
  // billingId 검증 및 로깅
  if (!billingId) {
    throw new Error(`Invalid billingId: ${billingId} (type: ${typeof billingId})`);
  }
  
  // number 타입이면 string으로 변환
  const stringBillingId = String(billingId).trim();
  if (!stringBillingId) {
    throw new Error('billingId cannot be empty');
  }
  
  console.log('[API] resendBilling 호출:', { 
    billingId: stringBillingId, 
    type: typeof stringBillingId,
    url: `/api/v1/billings/${stringBillingId}/resend`,
    request
  });
  
  const response = await api.post<BillingResendResponse>(
    `/api/v1/billings/${stringBillingId}/resend`,
    request
  );
  
  // billingId를 string으로 정규화
  return {
    ...response.data,
    billingId: normalizeBillingId(response.data.billingId),
  };
};
