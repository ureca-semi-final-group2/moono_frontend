import { useState, useRef, useCallback } from 'react';
import { 
  searchBillings, 
  getBillingPreview, 
  resendBilling 
} from '../services/api/billingApi';   

import type { 
  BillingSearchParams, 
  BillingSearchResponse, 
  BillingDetailResponse,
} from '../types/billing';
import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../constants/messages';

interface UseForceBillingReturn {
  searchResult: BillingSearchResponse | null;
  billingDetail: BillingDetailResponse | null;
  isSearching: boolean;
  isLoadingDetail: boolean;
  isResending: boolean;
  error: string | null;
  
  handleSearch: (params: BillingSearchParams) => Promise<void>;
  // ✅ 인터페이스 인자 정의 수정 (내부에서 currentDate를 쓰므로 인자에서 제거 가능)
  handleLoadDetail: (billingId: string) => Promise<void>;
  handleResend: (billingId: string, reason: string) => Promise<void>;
  clearDetail: () => void;
  clearError: () => void;
}

const useForceBilling = (
  onSuccess?: (message: string) => void,
  onError?: (message: string) => void
): UseForceBillingReturn => {
  const [searchResult, setSearchResult] = useState<BillingSearchResponse | null>(null);
  const [billingDetail, setBillingDetail] = useState<BillingDetailResponse | null>(null);
  const [currentDate, setCurrentDate] = useState<{ year: number; month: number } | null>(null);
  
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSearchingRef = useRef(false);
  const isLoadingDetailRef = useRef(false);
  const isResendingRef = useRef(false);

  /** 1. 목록 검색 */
  const handleSearch = useCallback(async (params: BillingSearchParams) => {
    if (!params.year || !params.month) {
      const msg = '년도와 월을 선택해주세요.';
      setError(msg);
      onError?.(msg);
      return;
    }

    if (isSearchingRef.current) return;
    isSearchingRef.current = true;

    try {
      setIsSearching(true);
      setError(null);
      const data = await searchBillings(params);
      setSearchResult(data);
      setCurrentDate({ year: params.year, month: params.month });
    } catch (err) {
      const errorObj = err as Error;
      setError(errorObj.message || ERROR_MESSAGES.SEARCH_FAILED);
      onError?.(errorObj.message || ERROR_MESSAGES.SEARCH_FAILED);
      setSearchResult(null);
    } finally {
      setIsSearching(false);
      isSearchingRef.current = false;
    }
  }, [onError]);

  /** 2. 상세 조회 */
  const handleLoadDetail = useCallback(async (billingId: string) => {
    if (!currentDate) {
      onError?.("검색 기준 날짜 정보가 없습니다.");
      return;
    }

    if (isLoadingDetailRef.current) return;
    isLoadingDetailRef.current = true;

    try {
      setIsLoadingDetail(true);
      setError(null);
      const data = await getBillingPreview(billingId, currentDate.year, currentDate.month);
      setBillingDetail(data);
    } catch (err: unknown) { // ✅ any 대신 unknown 사용
      // 에러 객체의 타입을 안전하게 처리하기 위한 타입 단언
      const errorObj = err as { 
        message?: string; 
        status?: number; 
        responseData?: string | { message?: string; error?: string };
      };
      
      // ✅ [수정] 존재하지 않는 year, month 참조 에러 해결
      console.error('Load detail error:', {
        message: errorObj.message,
        billingId,
        year: currentDate.year,
        month: currentDate.month,
        status: errorObj.status,
      });
      
      // ✅ [수정] 중복 선언된 errorMessage 로직 단일화
      let finalMessage = errorObj.message || ERROR_MESSAGES.BILLING_DETAIL_FAILED;
      
      if (errorObj.status === 400 && errorObj.responseData) {
        const resData = errorObj.responseData;
        finalMessage = typeof resData === 'string' ? resData : (resData.message || resData.error || finalMessage);
      }
      
      setError(finalMessage);
      onError?.(finalMessage);
    } finally {
      setIsLoadingDetail(false);
      isLoadingDetailRef.current = false;
    }
  }, [currentDate, onError]);

  /** 3. 강제 재발송 */
  const handleResend = useCallback(async (billingId: string, reason: string) => {
    if (!currentDate) {
      onError?.("검색 기준 날짜 정보가 없습니다.");
      return;
    }
    
    if (isResendingRef.current) return;
    isResendingRef.current = true;

    try {
      setIsResending(true);
      setError(null);
      await resendBilling(billingId, currentDate.year, currentDate.month, { reason });
      
      setSearchResult((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          content: prev.content.map((content) =>
            content.billingId === billingId
              ? { ...content, sendStatus: 'SEND_PENDING' as const } 
              : content
          ),
        };
      });

      onSuccess?.(SUCCESS_MESSAGES.RESEND_SUCCESS || '재발송 요청 성공');
    } catch (err) {
      const errorObj = err as Error;
      setError(errorObj.message || ERROR_MESSAGES.RESEND_FAILED);
      onError?.(errorObj.message || ERROR_MESSAGES.RESEND_FAILED);
    } finally {
      setIsResending(false);
      isResendingRef.current = false;
    }
  }, [currentDate, onSuccess, onError]);

  const clearDetail = useCallback(() => setBillingDetail(null), []);
  const clearError = useCallback(() => setError(null), []);

  return {
    searchResult,
    billingDetail,
    isSearching,
    isLoadingDetail,
    isResending,
    error,
    handleSearch,
    handleLoadDetail,
    handleResend,
    clearDetail,
    clearError,
  };
};

export default useForceBilling;