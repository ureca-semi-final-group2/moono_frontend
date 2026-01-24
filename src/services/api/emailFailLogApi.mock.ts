import type { FailLogResponse, BatchSmsResponse } from '../../types/failure';
import { getCurrentFailLogs, clearMockFailLogs, resetMockFailLogs } from '../../mocks/failureMockData';

/**
 * Mock API - 발송 실패 내역 관련 API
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
 * 1. 발송 실패 내역 조회 - Mock
 * GET /api/v1/emailFailLogs
 * 
 * @param page - 페이지 번호 (0부터 시작)
 * @param size - 페이지당 개수
 * @returns 실패 내역 목록과 전체 개수
 */
export const getFailLogs = async (
  page: number = 0,
  size: number = 20
): Promise<FailLogResponse> => {
  console.log('🎭 [Mock API] getFailLogs 호출:', { page, size });

  // 네트워크 지연 시뮬레이션 (500ms)
  await delay(500);

  // Mock 데이터 페이지네이션
  const result = getCurrentFailLogs(page, size);

  console.log('✅ [Mock API] getFailLogs 성공:', {
    totalCount: result.totalCount,
    page,
    itemsCount: result.items.length,
  });

  return result;
};

/**
 * 2. SMS 일괄 발송 - Mock
 * POST /api/v1/emailFailLogs/batch-sms
 * 
 * @returns 발송 결과 (성공 수, 실패 수, 전체 처리 수)
 */
export const sendBatchSms = async (): Promise<BatchSmsResponse> => {
  console.log('🎭 [Mock API] sendBatchSms 호출');

  // 네트워크 지연 시뮬레이션 (1초 - 발송 처리 시간)
  await delay(1000);

  // 발송 성공 (모든 PENDING을 SUCCESS로 변경 = Mock 데이터 비우기)
  const clearedCount = clearMockFailLogs();

  const response: BatchSmsResponse = {
    successCount: clearedCount,
    failedCount: 0, // Mock에서는 항상 성공
    totalProcessed: clearedCount,
  };

  console.log('✅ [Mock API] sendBatchSms 성공:', response);

  return response;
};

/**
 * Mock 데이터 리셋 (개발/테스트용)
 * - 일괄 발송 후 다시 데이터를 복원하고 싶을 때 사용
 */
export const resetFailLogsMockData = () => {
  console.log('🔄 [Mock API] Mock 데이터 리셋');
  resetMockFailLogs();
};

/**
 * Mock API 활성화 확인 로그
 */
console.log('🎭 Mock API 모듈 로드됨 (emailFailLogApi.mock.ts)');
