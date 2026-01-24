import { useState, useEffect } from 'react';
import {
  getFailures,
  sendBulkSms,
} from '../services/api/emailFailLogApi';
import type {
  EmailFailLogItem,
  EmailFailLogParams,
} from '../types/failure';
import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../constants/messages';

interface UseEmailFailuresReturn {
  data: EmailFailLogItem[];
  totalItems: number;
  currentPage: number;
  pageSize: number;
  isLoading: boolean;
  error: string | null;
  fetchFailures: (params?: Partial<EmailFailLogParams>) => Promise<void>;
  handlePageChange: (page: number) => void;
  handleBulkSendSms: (targetMonth?: string) => Promise<void>;
  refresh: () => Promise<void>;
}

/**
 * 이메일 실패 내역 관리 훅
 * - 페이징된 실패 내역 조회
 * - 전체 SMS 일괄 발송
 * - 새로고침
 */
const useEmailFailures = (
  onSuccess?: (message: string) => void,
  onError?: (message: string) => void,
  initialPageSize: number = 10
): UseEmailFailuresReturn => {
  const [data, setData] = useState<EmailFailLogItem[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(initialPageSize);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useState<EmailFailLogParams>({
    page: 1,
    size: initialPageSize,
  });

  /**
   * 실패 내역 조회
   */
  const fetchFailures = async (params?: Partial<EmailFailLogParams>) => {
    try {
      setIsLoading(true);
      setError(null);

      const queryParams: EmailFailLogParams = {
        ...searchParams,
        ...params,
      };

      const response = await getFailures(queryParams);
      
      setData(response.data);
      setTotalItems(response.total);
      setCurrentPage(queryParams.page);
      setSearchParams(queryParams);
    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.FETCH_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
      console.error('Fetch failures error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 페이지 변경
   */
  const handlePageChange = (page: number) => {
    fetchFailures({ page });
  };

  /**
   * 전체 SMS 일괄 발송
   */
  const handleBulkSendSms = async (targetMonth?: string) => {
    try {
      const response = await sendBulkSms(targetMonth);
      
      onSuccess?.(
        response.count > 0 
          ? `${response.count}건의 SMS가 발송되었습니다.` 
          : SUCCESS_MESSAGES.BULK_SMS_SEND
      );

      // 발송 후 목록 새로고침
      await refresh();
    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.SEND_FAILED;
      onError?.(errorMessage);
      throw error;
    }
  };

  /**
   * 새로고침
   */
  const refresh = async () => {
    await fetchFailures({ page: currentPage });
  };

  // 초기 로드
  useEffect(() => {
    fetchFailures();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    data,
    totalItems,
    currentPage,
    pageSize,
    isLoading,
    error,
    fetchFailures,
    handlePageChange,
    handleBulkSendSms,
    refresh,
  };
};

export default useEmailFailures;
