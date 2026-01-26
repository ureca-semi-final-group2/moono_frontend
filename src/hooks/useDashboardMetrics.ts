import { useState, useEffect, useRef, useCallback } from 'react';
import { getDashboardMetrics } from '../services/api/dashboardApi';  // 실제 백엔드 API
// import { getDashboardMetrics } from '../services/api/dashboardApi.mock';  // Mock API (테스트용)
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
 * 3. 중복 요청 방지 (커넥션 풀 고갈 방지)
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
const useDashboardMetrics = (year?: number, month?: number): UseDashboardMetricsReturn => {
  // 데이터 상태
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  
  // 로딩 상태
  const [isLoading, setIsLoading] = useState(true);
  
  // 에러 상태
  const [error, setError] = useState<string | null>(null);

  // 요청 중복 방지를 위한 ref
  const isRequestingRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  /**
   * 대시보드 메트릭 조회
   * - 중복 요청 방지: 이미 요청 중이면 무시
   * - 이전 요청 취소: 새 요청 시 이전 요청 abort
   */
  const fetchMetrics = useCallback(async () => {
    // 이미 요청 중이면 중복 요청 방지
    if (isRequestingRef.current) {
      console.log('[Dashboard] 이미 요청 중입니다. 중복 요청을 무시합니다.');
      return;
    }

    // 이전 요청이 있으면 취소
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // 새 AbortController 생성
    abortControllerRef.current = new AbortController();
    isRequestingRef.current = true;

    try {
      setIsLoading(true);
      setError(null);

      // API 호출
      const response = await getDashboardMetrics(year, month);
      
      // 상태 업데이트
      setMetrics(response.data);

    } catch (err) {
      // abort된 요청은 에러 처리하지 않음
      if (err instanceof Error && err.name === 'AbortError') {
        console.log('[Dashboard] 요청이 취소되었습니다.');
        return;
      }

      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.FETCH_FAILED;
      setError(errorMessage);
      console.error('Fetch dashboard metrics error:', error);
    } finally {
      setIsLoading(false);
      isRequestingRef.current = false;
    }
  }, [year, month]);

  /**
   * 메트릭 새로고침
   */
  const refresh = useCallback(async () => {
    await fetchMetrics();
  }, [fetchMetrics]);

  // 초기 로드 (컴포넌트 마운트 시 자동 실행)
  useEffect(() => {
    fetchMetrics();

    // 컴포넌트 언마운트 시 요청 취소
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchMetrics]);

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