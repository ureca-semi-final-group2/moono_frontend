import type { DashboardMetricsResponse } from '../../types/dashboard';

/**
 * Mock API - 대시보드 메트릭 관련 API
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
 * 대시보드 메트릭 조회 - Mock
 * GET /api/v1/dashboard/metrics
 * 
 * @returns 대시보드 메트릭 데이터 (총 회원 수, 이번 달 발송 개수, SMS 전환 개수)
 */
export const getDashboardMetrics = async (): Promise<DashboardMetricsResponse> => {
  console.log('🎭 [Mock API] getDashboardMetrics 호출');

  // 네트워크 지연 시뮬레이션 (500ms)
  await delay(500);

  const response: DashboardMetricsResponse = {
    status: 'success',
    data: {
      totalMembers: 1000000,
      monthlyBillSent: 1847,
      smsConversion: 45,
      memberDistribution: {
        day15: 580000,
        day21: 420000,
      },
      sendStatusDistribution: {
        completed: 1570,
        failed: 148,
        sendPending: 92,
        inQuietHour: 37,
      },
      monthlyTrends: [
        { month: '2025-08', success: 780000, fail: 12000 },
        { month: '2025-09', success: 800000, fail: 11000 },
        { month: '2025-10', success: 820000, fail: 14000 },
        { month: '2025-11', success: 840000, fail: 13000 },
        { month: '2025-12', success: 850000, fail: 15000 },
        { month: '2026-01', success: 0, fail: 0 }, // 현재 달 데이터가 없는 경우 시뮬레이션
      ],
    },
  };

  console.log('✅ [Mock API] getDashboardMetrics 성공:', response.data);

  return response;
};

/**
 * Mock API 활성화 확인 로그
 */
console.log('🎭 Mock API 모듈 로드됨 (dashboardApi.mock.ts)');