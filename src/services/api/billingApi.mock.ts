import type { 
  BillingSearchParams,
  BillingSearchResponse,
  BillingDetailResponse,
  BillingResendRequest,
  BillingResendResponse
} from '../../types/billing';
import {
  filterMockBillingItems,
  paginateMockData,
  generateMockBillingDetail,
} from '../../mocks/billingMockData';

/**
 * Mock API - 청구서 관련 API
 * 
 * 실제 API와 동일한 인터페이스를 제공하며,
 * 네트워크 지연을 시뮬레이션합니다.
 */

/**
 * 지연 시뮬레이션 (실제 API 호출처럼 딜레이 추가)
 */
const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * 1. 청구서 목록 조회 (검색) - Mock
 * GET /api/v1/billings
 * 
 * @param params - 검색 파라미터
 * @returns 청구서 목록 및 페이지네이션 정보
 */
export const searchBillings = async (params: BillingSearchParams): Promise<BillingSearchResponse> => {
  console.log('🎭 [Mock API] searchBillings 호출:', params);

  // 네트워크 지연 시뮬레이션 (500ms)
  await delay(500);

  // 필수 파라미터 검증
  if (!params.year || !params.month) {
    throw new Error('year와 month는 필수 파라미터입니다.');
  }

  // Mock 데이터 필터링
  const filteredItems = filterMockBillingItems(
    params.keyword,
    params.sendStatus
  );

  // 페이지네이션 적용
  const result = paginateMockData(
    filteredItems,
    params.page || 0,
    params.size || 10
  );

  console.log('✅ [Mock API] searchBillings 성공:', {
    totalElements: result.totalElements,
    currentPage: result.number,
    itemsCount: result.content.length,
  });

  return result;
};

/**
 * 2. 청구서 상세 조회 (HTML 템플릿 미리보기) - Mock
 * GET /api/v1/billings/{billingId}/preview
 * 
 * @param billingId - 청구서 ID (string 타입)
 * @returns 청구서 상세 정보 (HTML 포함)
 */
export const getBillingPreview = async (billingId: string): Promise<BillingDetailResponse> => {
  console.log('🎭 [Mock API] getBillingPreview 호출:', billingId);

  // 네트워크 지연 시뮬레이션 (300ms)
  await delay(300);

  // Mock 데이터 생성
  const detail = generateMockBillingDetail(billingId);

  // 404 에러 시뮬레이션
  if (!detail) {
    console.error('❌ [Mock API] 청구서를 찾을 수 없음:', billingId);
    throw new Error('청구서를 찾을 수 없습니다.');
  }

  console.log('✅ [Mock API] getBillingPreview 성공:', {
    billingId: detail.billingId,
    userName: detail.userName,
  });

  return detail;
};

/**
 * 3. 강제 발송 요청 (청구서 즉시 재발송) - Mock
 * POST /api/v1/billings/{billingId}/resend
 * 
 * @param billingId - 청구서 ID (string 타입)
 * @param request - 재발송 사유
 * @returns 발송 요청 결과
 */
export const resendBilling = async (
  billingId: string,
  request: BillingResendRequest
): Promise<BillingResendResponse> => {
  console.log('🎭 [Mock API] resendBilling 호출:', { billingId, request });

  // 네트워크 지연 시뮬레이션 (500ms)
  await delay(500);

  // 청구서 존재 여부 확인
  const detail = generateMockBillingDetail(billingId);

  if (!detail) {
    // 404 에러 시뮬레이션
    console.error('❌ [Mock API] 청구서를 찾을 수 없음:', billingId);
    throw new Error('청구서를 찾을 수 없습니다.');
  }

  // 이미 발송 완료된 청구서인 경우 (409 Conflict 시뮬레이션)
  if (detail.sendStatus === 'COMPLETED') {
    console.warn('⚠️ [Mock API] 이미 발송 완료된 청구서:', billingId);
    // 실제로는 에러를 던지지만, Mock에서는 경고만 출력하고 진행
    // throw new Error('이미 발송 완료된 청구서입니다.');
  }

  // 성공 응답
  const response: BillingResendResponse = {
    success: true,
    message: '청구서 발송이 요청되었습니다. Kafka를 통해 비동기로 처리됩니다.',
    billingId,
    requestedAt: new Date().toISOString(),
  };

  console.log('✅ [Mock API] resendBilling 성공:', response);

  return response;
};

/**
 * Mock API 활성화 확인 로그
 */
console.log('🎭 Mock API 모듈 로드됨 (billingApi.mock.ts)');
