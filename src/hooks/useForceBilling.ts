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
  
  // ✅ 검색 당시의 날짜를 기억하기 위한 상태
  const [currentDate, setCurrentDate] = useState<{ year: number; month: number } | null>(null);
  
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSearchingRef = useRef(false);
  const isLoadingDetailRef = useRef(false);
  const isResendingRef = useRef(false);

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
      // ✅ 검색 성공 시 날짜 저장
      setCurrentDate({ year: params.year, month: params.month });

    } catch (err) {
      const errorObj = err as Error;
      const errorMessage = errorObj.message || ERROR_MESSAGES.SEARCH_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
      setSearchResult(null);
    } finally {
      setIsSearching(false);
      isSearchingRef.current = false;
    }
  }, [onError]);

  const handleLoadDetail = useCallback(async (billingId: string) => {
    // ✅ 저장된 날짜가 있는지 먼저 체크
    if (!currentDate) {
      onError?.("검색 기준 날짜 정보가 없습니다.");
      return;
    }

    if (isLoadingDetailRef.current) return;
    isLoadingDetailRef.current = true;

    try {
      setIsLoadingDetail(true);
      setError(null);

      // ✅ currentDate에서 year와 month를 꺼내서 전달
      const data = await getBillingPreview(billingId, currentDate.year, currentDate.month);
      setBillingDetail(data);

    } catch (err) {
      const errorObj = err as Error;
      const errorMessage = errorObj.message || ERROR_MESSAGES.BILLING_DETAIL_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
    } finally {
      setIsLoadingDetail(false);
      isLoadingDetailRef.current = false;
    }
  }, [currentDate, onError]); // ✅ currentDate 의존성 추가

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

      // ✅ Shorthand property 에러 해결을 위해 명시적으로 변수 할당 또는 객체 구성
      // resendBilling(id, year, month, { reason }) 구조에 맞춤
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
      const errorMessage = errorObj.message || ERROR_MESSAGES.RESEND_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
    } finally {
      setIsResending(false);
      isResendingRef.current = false;
    }
  }, [currentDate, onSuccess, onError]); // ✅ currentDate 의존성 추가

  const clearDetail = useCallback(() => {
    setBillingDetail(null);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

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