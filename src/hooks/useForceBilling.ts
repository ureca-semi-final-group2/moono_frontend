import { useState } from 'react';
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
  handleLoadDetail: (billingId: number) => Promise<void>;
  handleResend: (billingId: number, reason: string) => Promise<void>;
  clearDetail: () => void;
  clearError: () => void;
}

/**
 * 청구서 검색 및 관리 커스텀 훅
 */
const useForceBilling = (
  onSuccess?: (message: string) => void,
  onError?: (message: string) => void
): UseForceBillingReturn => {
  // 검색 결과 상태
  const [searchResult, setSearchResult] = useState<BillingSearchResponse | null>(null);
  
  // 청구서 상세 상태
  const [billingDetail, setBillingDetail] = useState<BillingDetailResponse | null>(null);
  
  // 로딩 상태
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [isResending, setIsResending] = useState(false);
  
  // 에러 상태
  const [error, setError] = useState<string | null>(null);

  /**
   * 1. 청구서 목록 검색
   */
  const handleSearch = async (params: BillingSearchParams) => {
    // 필수 파라미터 검증 (try 밖에서 하는 게 깔끔합니다)
    if (!params.year || !params.month) {
      const msg = '년도와 월을 선택해주세요.';
      setError(msg);
      onError?.(msg);
      return;
    }

    try {
      setIsSearching(true);
      setError(null);

      // 백엔드 API 호출 (Page 객체 반환됨)
      const data = await searchBillings(params);
      setSearchResult(data);

    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.SEARCH_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
      setSearchResult(null); // 에러나면 결과 초기화
    } finally {
      setIsSearching(false);
    }
  };

  /**
   * 2. 청구서 상세 조회 (HTML 템플릿)
   */
  const handleLoadDetail = async (billingId: number) => {
    try {
      setIsLoadingDetail(true);
      setError(null);

      const data = await getBillingPreview(billingId);
      setBillingDetail(data);

    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.BILLING_DETAIL_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
      console.error('Load detail error:', error);
    } finally {
      setIsLoadingDetail(false);
    }
  };

  /**
   * 3. 청구서 강제 재발송
   */
  const handleResend = async (billingId: number, reason: string) => {
    try {
      setIsResending(true);
      setError(null);

      await resendBilling(billingId, { reason });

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
      // throw error; // 여기서 에러를 다시 던질지 말지는 선택사항 (UI에서 별도 처리 안하면 제거)
    } finally {
      setIsResending(false);
    }
  };

  /**
   * 상세 정보 초기화 (모달 닫을 때 사용)
   */
  const clearDetail = () => {
    setBillingDetail(null);
  };

  /**
   * 에러 초기화
   */
  const clearError = () => {
    setError(null);
  };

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