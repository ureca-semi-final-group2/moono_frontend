import { useState, useEffect } from 'react';
// import { getDashboardMetrics } from '../services/api/dashboardApi';  // 실제 백엔드 API
import { getDashboardMetrics } from '../services/api/dashboardApi.mock';  // Mock API (테스트용)
import type { DashboardMetrics } from '../types/dashboard';
import { ERROR_MESSAGES } from '../constants/messages';

interface UseDashboardMetricsReturn {
  // 데이터
  metrics: DashboardMetrics | null;
  
  // 상태
  isLoading: boolean;
  error: string | null;
  
  // 액션
  refresh: () => Promise<void>;
}

/**
 * 대시보드 메트릭 관리 커스텀 훅
 * 
 * 기능:
 * 1. 대시보드 메트릭 조회 (총 회원 수, 이번 달 발송 개수, SMS 전환 개수)
 * 2. 메트릭 새로고침
 * 
 * @example
 * ```tsx
 * const { 
 *   metrics, 
 *   isLoading,
 *   error,
 *   refresh
 * } = useDashboardMetrics();
 * 
 * if (isLoading) return <div>Loading...</div>;
 * if (error) return <div>Error: {error}</div>;
 * 
 * return (
 *   <div>
 *     <h1>Total Members: {metrics?.totalMembers}</h1>
 *     <button onClick={refresh}>Refresh</button>
 *   </div>
 * );
 * ```
 */
const useDashboardMetrics = (): UseDashboardMetricsReturn => {
  // 데이터 상태
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  
  // 로딩 상태
  const [isLoading, setIsLoading] = useState(true);
  
  // 에러 상태
  const [error, setError] = useState<string | null>(null);

  /**
   * 대시보드 메트릭 조회
   */
  const fetchMetrics = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // API 호출
      const response = await getDashboardMetrics();
      
      // 상태 업데이트
      setMetrics(response.data);

    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.FETCH_FAILED;
      setError(errorMessage);
      console.error('Fetch dashboard metrics error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 메트릭 새로고침
   */
  const refresh = async () => {
    await fetchMetrics();
  };

  // 초기 로드 (컴포넌트 마운트 시 자동 실행)
  useEffect(() => {
    fetchMetrics();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    // 데이터
    metrics,
    
    // 상태
    isLoading,
    error,
    
    // 액션
    refresh,
  };
};

export default useDashboardMetrics;
