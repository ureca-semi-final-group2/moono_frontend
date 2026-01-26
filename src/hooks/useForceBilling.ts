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
  // 상태
  searchResult: BillingSearchResponse | null;
  billingDetail: BillingDetailResponse | null;
  isSearching: boolean;
  isLoadingDetail: boolean;
  isResending: boolean;
  error: string | null;
  
  // 액션
  handleSearch: (params: BillingSearchParams) => Promise<void>;
  handleLoadDetail: (billingId: string, year: number, month: number) => Promise<void>;
  handleResend: (billingId: string, year: number, month: number, reason: string) => Promise<void>;
  clearDetail: () => void;
  clearError: () => void;
}

/**
 * 청구서 검색 및 관리 커스텀 훅
 * - 중복 요청 방지 기능 포함 (커넥션 풀 고갈 방지)
 */
const useForceBilling = (
  onSuccess?: (message: string) => void,
  onError?: (message: string) => void
): UseForceBillingReturn => {
  // 검색 결과 상태
  const [searchResult, setSearchResult] = useState<BillingSearchResponse | null>(null);
  
  // 청구서 상세 상태
  const [billingDetail, setBillingDetail] = useState<BillingDetailResponse | null>(null);
  
  const [currentDate, setCurrentDate] = useState<{ year: number; month: number } | null>(null);
  // 로딩 상태
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [isResending, setIsResending] = useState(false);
  
  // 에러 상태
  const [error, setError] = useState<string | null>(null);

  // 중복 요청 방지를 위한 ref
  const isSearchingRef = useRef(false);
  const isLoadingDetailRef = useRef(false);
  const isResendingRef = useRef(false);

  /**
   * 1. 청구서 목록 검색
   * - 중복 요청 방지: 이미 검색 중이면 무시
   */
  const handleSearch = useCallback(async (params: BillingSearchParams) => {
    // 필수 파라미터 검증
    if (!params.year || !params.month) {
      const msg = '년도와 월을 선택해주세요.';
      setError(msg);
      onError?.(msg);
      return;
    }

    // 이미 검색 중이면 중복 요청 방지
    if (isSearchingRef.current) {
      console.log('[Billing] 이미 검색 중입니다. 중복 요청을 무시합니다.');
      return;
    }

    isSearchingRef.current = true;

    try {
      setIsSearching(true);
      setError(null);

      // 백엔드 API 호출 (Page 객체 반환됨)
      const data = await searchBillings(params);
      setSearchResult(data);
      setCurrentDate({ year: params.year, month: params.month });

    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.SEARCH_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
      setSearchResult(null); // 에러나면 결과 초기화
    } finally {
      setIsSearching(false);
      isSearchingRef.current = false;
    }
  }, [onError]);

  /**
   * 2. 청구서 상세 조회 (HTML 템플릿)
   * - 중복 요청 방지
   */
  const handleLoadDetail = useCallback(async (billingId: string) => {
    if (!currentDate) {
      onError?.("검색 기준 날짜 정보가 없습니다.");
      return;
    }

    // 이미 상세 조회 중이면 중복 요청 방지
    if (isLoadingDetailRef.current) {
      console.log('[Billing] 이미 상세 조회 중입니다. 중복 요청을 무시합니다.');
      return;
    }

    isLoadingDetailRef.current = true;

    try {
      setIsLoadingDetail(true);
      setError(null);

      //const data = await getBillingPreview(billingId);
      const data = await getBillingPreview(billingId, currentDate.year, currentDate.month);
      setBillingDetail(data);

    } catch (err) {
      const error = err as Error;
      
      // 에러 상세 정보 로깅
      console.error('Load detail error:', {
        message: error.message,
        billingId: billingId,
        year,
        month,
        error: error,
        status: (error as any).status,
        responseData: (error as any).responseData,
        stack: error.stack
      });
      
      // 백엔드에서 보낸 상세 에러 메시지가 있으면 사용
      let errorMessage = error.message || ERROR_MESSAGES.BILLING_DETAIL_FAILED;
      
      // 400 에러인 경우 더 자세한 메시지 제공
      if ((error as any).status === 400) {
        const responseData = (error as any).responseData;
        if (responseData) {
          if (typeof responseData === 'string') {
            errorMessage = responseData;
          } else if (responseData.message) {
            errorMessage = responseData.message;
          } else if (responseData.error) {
            errorMessage = responseData.error;
          } else {
            errorMessage = `잘못된 요청입니다. (청구서 ID: ${billingId})`;
          }
        } else {
          errorMessage = `잘못된 요청입니다. 청구서 ID를 확인해주세요. (ID: ${billingId})`;
        }
      }
      
      setError(errorMessage);
      onError?.(errorMessage);
    } finally {
      setIsLoadingDetail(false);
      isLoadingDetailRef.current = false;
    }
  }, [onError]);

  /**
   * 3. 청구서 강제 재발송
   * - 중복 요청 방지
   */
  const handleResend = useCallback(async (billingId: string, reason: string) => {
    if (!currentDate) {
      onError?.("검색 기준 날짜 정보가 없습니다.");
      return;
    }
    
    // 이미 재발송 중이면 중복 요청 방지
    if (isResendingRef.current) {
      console.log('[Billing] 이미 재발송 중입니다. 중복 요청을 무시합니다.');
      return;
    }

    isResendingRef.current = true;

    try {
      setIsResending(true);
      setError(null);

      //await resendBilling(billingId, { reason });
      await resendBilling(billingId, currentDate.year, currentDate.month, { reason });
      // 성공 시 검색 결과에서 해당 청구서의 상태를 업데이트 (낙관적 UI)
      setSearchResult((prev) => {
        if (!prev) return null; // 데이터가 없으면 패스

        return {
          ...prev, // 전체 개수 등 다른 정보 유지
          content: prev.content.map((content) =>
            content.billingId === billingId
              // as const를 붙여야 타입 에러가 안 납니다.
              ? { ...content, sendStatus: 'SEND_PENDING' as const } 
              : content
          ),
        };
      });

      onSuccess?.(SUCCESS_MESSAGES.RESEND_SUCCESS || '재발송 요청 성공');

    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.RESEND_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
      console.error('Resend error:', error);
    } finally {
      setIsResending(false);
      isResendingRef.current = false;
    }
  }, [onSuccess, onError]);

  /**
   * 상세 정보 초기화 (모달 닫을 때 사용)
   */
  const clearDetail = useCallback(() => {
    setBillingDetail(null);
  }, []);

  /**
   * 에러 초기화
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    // 상태
    searchResult,
    billingDetail,
    isSearching,
    isLoadingDetail,
    isResending,
    error,
    
    // 액션
    handleSearch,
    handleLoadDetail,
    handleResend,
    clearDetail,
    clearError,
  };
};

export default useForceBilling;