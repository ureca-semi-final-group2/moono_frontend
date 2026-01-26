import api from '../api';
import type { 
  BillingSearchParams,
  BillingSearchResponse,
  BillingDetailResponse,
  BillingResendRequest,
  BillingResendResponse
} from '../../types/billing';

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
 * @param params - year, month 필수를 포함한 검색 파라미터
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
 * GET /api/v1/billings/{billingId}/preview?year=2026&month=1
 * * @param billingId - 청구서 ID
 * @param year - 조회 연도 (복합키 조회를 위해 필수)
 * @param month - 조회 월 (복합키 조회를 위해 필수)
 */
export const getBillingPreview = async (
  billingId: string,
  year: number,
  month: number
): Promise<BillingDetailResponse> => {
  const response = await api.get<BillingDetailResponse>(`/api/v1/billings/${billingId}/preview`, {
    params: { year, month } // 쿼리 스트링으로 전달
  });
  return response.data;
};

/**
 * 3. 강제 발송 요청 (청구서 즉시 재발송)
 * POST /api/v1/billings/{billingId}/resend?year=2026&month=1
 * * @param billingId - 청구서 ID
 * @param year - 대상 연도
 * @param month - 대상 월
 * @param request - 재발송 사유
 */
export const resendBilling = async (
  billingId: string,
  year: number,
  month: number,
  request: BillingResendRequest
): Promise<BillingResendResponse> => {
  const response = await api.post<BillingResendResponse>(
    `/api/v1/billings/${billingId}/resend`,
    request,
    { 
      params: { year, month } // URL 파라미터로 year, month 추가
    }
  );
  return response.data;
};
