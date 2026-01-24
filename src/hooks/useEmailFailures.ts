import { useState, useEffect } from 'react';
import {
  getFailLogs,
  sendBatchSms,
} from '../services/api/emailFailLogApi.mock';  // Mock API 사용 (테스트용)
// } from '../services/api/emailFailLogApi';     // 실제 API 사용 시 주석 해제
import type {
  FailLogItem,
  FailLogResponse,
} from '../types/failure';
import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../constants/messages';

interface UseEmailFailuresReturn {
  // 데이터
  items: FailLogItem[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  totalPages: number;
  
  // 상태
  isLoading: boolean;
  isSending: boolean;
  error: string | null;
  
  // 액션
  fetchFailLogs: (page?: number) => Promise<void>;
  handlePageChange: (page: number) => void;
  handleBatchSendSms: () => Promise<void>;
  refresh: () => Promise<void>;
}

/**
 * 발송 실패 내역 관리 커스텀 훅
 * 
 * 기능:
 * 1. 실패 내역 목록 조회 (페이지네이션)
 * 2. SMS 일괄 발송
 * 3. 목록 새로고침
 * 
 * @param onSuccess - 성공 시 호출될 콜백 (토스트 메시지 등)
 * @param onError - 실패 시 호출될 콜백 (토스트 메시지 등)
 * @param initialPageSize - 초기 페이지당 항목 수 (기본값: 20)
 * 
 * @example
 * ```tsx
 * const { 
 *   items, 
 *   totalCount,
 *   handleBatchSendSms,
 *   refresh
 * } = useEmailFailures(
 *   (msg) => toast.success(msg),
 *   (msg) => toast.error(msg)
 * );
 * ```
 */
const useEmailFailures = (
  onSuccess?: (message: string) => void,
  onError?: (message: string) => void,
  initialPageSize: number = 20
): UseEmailFailuresReturn => {
  // 데이터 상태
  const [items, setItems] = useState<FailLogItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(0); // 0부터 시작
  const [pageSize] = useState(initialPageSize);
  
  // 로딩 상태
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  
  // 에러 상태
  const [error, setError] = useState<string | null>(null);

  /**
   * 1. 실패 내역 목록 조회 (페이지네이션)
   * 
   * @param page - 페이지 번호 (0부터 시작, 생략 시 currentPage 유지)
   */
  const fetchFailLogs = async (page: number = currentPage) => {
    try {
      setIsLoading(true);
      setError(null);

      // API 호출 (page는 0-based)
      const response: FailLogResponse = await getFailLogs(page, pageSize);
      
      // 상태 업데이트
      setItems(response.items);
      setTotalCount(response.totalCount);
      setCurrentPage(page);

    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.FAILURE_FETCH_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
      console.error('Fetch fail logs error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 2. 페이지 변경
   * 
   * @param page - 이동할 페이지 번호 (0부터 시작)
   */
  const handlePageChange = (page: number) => {
    fetchFailLogs(page);
  };

  /**
   * 3. SMS 일괄 발송
   * 
   * - 현재 PENDING 상태인 모든 항목에 SMS 발송
   * - 발송 후 목록 자동 새로고침 (첫 페이지로 이동)
   */
  const handleBatchSendSms = async () => {
    try {
      setIsSending(true);
      setError(null);

      // API 호출
      const response = await sendBatchSms();
      
      // 성공 메시지 표시
      const successMessage = response.successCount > 0 
        ? `${response.successCount}건 발송 완료!` 
        : SUCCESS_MESSAGES.BULK_SMS_SEND;
      
      onSuccess?.(successMessage);

      // 발송 후 목록 새로고침 (첫 페이지로 이동)
      await fetchFailLogs(0);

    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.SMS_SEND_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
      console.error('Batch send SMS error:', error);
      throw error; // 상위에서 처리할 수 있도록 throw
    } finally {
      setIsSending(false);
    }
  };

  /**
   * 4. 목록 새로고침
   * 
   * - 현재 페이지를 다시 조회
   */
  const refresh = async () => {
    await fetchFailLogs(0); // 첫 페이지로 이동하여 새로고침
  };

  // 초기 로드 (컴포넌트 마운트 시 자동 실행)
  useEffect(() => {
    fetchFailLogs(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 총 페이지 수 계산
  const totalPages = Math.ceil(totalCount / pageSize);

  return {
    // 데이터
    items,
    totalCount,
    currentPage,
    pageSize,
    totalPages,
    
    // 상태
    isLoading,
    isSending,
    error,
    
    // 액션
    fetchFailLogs,
    handlePageChange,
    handleBatchSendSms,
    refresh,
  };
};

export default useEmailFailures;
