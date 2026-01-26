import api from '../api';
import type { DashboardMetricsResponse } from '../../types/dashboard';

/**
 * 대시보드 메트릭 조회
 * GET /api/v1/dashboard/metrics
 * 
 * @returns 대시보드 메트릭 데이터 (총 회원 수, 이번 달 발송 개수, SMS 전환 개수)
 * 
 * @example
 * ```ts
 * const result = await getDashboardMetrics();
 * console.log(result.data.totalMembers); // 15847
 * ```
 */
export const getDashboardMetrics = async (year?: number, month?: number): Promise<DashboardMetricsResponse> => {
  // params를 추가하여 백엔드 컨트롤러의 @RequestParam과 매핑되도록 합니다.
  const response = await api.get<DashboardMetricsResponse>('/api/v1/dashboard/metrics', {
    params: { 
      year, 
      month 
    }
  });
  return response.data;
};

// Alias exports for backward compatibility
export const getDashboardData = getDashboardMetrics;
export type DashboardData = DashboardMetricsResponse;