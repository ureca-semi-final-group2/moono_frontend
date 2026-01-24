import { useState } from 'react';
import { 
  searchBillings, 
  getBillingPreview, 
  resendBilling 
// } from '../services/api/billingApi';   // 실제 백엔드 API
} from '../services/api/billingApi.mock';   // Mock API (테스트용)
import type { 
  BillingSearchParams, 
  BillingSearchResponse, 
  BillingDetailResponse,
  BillingItem 
} from '../types/billing';
import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../constants/messages';

interface UseBillingSearchReturn {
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
 * 
 * 기능:
 * 1. 청구서 목록 검색 (년/월/키워드/상태로 필터링)
 * 2. 청구서 상세 조회 (HTML 템플릿)
 * 3. 청구서 강제 재발송
 * 
 * @param onSuccess - 성공 시 호출될 콜백 (토스트 메시지 등)
 * @param onError - 실패 시 호출될 콜백 (토스트 메시지 등)
 * 
 * @example
 * ```tsx
 * const { 
 *   searchResult, 
 *   handleSearch, 
 *   handleLoadDetail 
 * } = useBillingSearch(
 *   (msg) => toast.success(msg),
 *   (msg) => toast.error(msg)
 * );
 * ```
 */
const useBillingSearch = (
  onSuccess?: (message: string) => void,
  onError?: (message: string) => void
): UseBillingSearchReturn => {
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
    try {
      // 필수 파라미터 검증
      if (!params.year || !params.month) {
        const errorMsg = ERROR_MESSAGES.REQUIRED_PARAMS;
        setError(errorMsg);
        onError?.(errorMsg);
        return;
      }

      setIsSearching(true);
      setError(null);

      const data = await searchBillings(params);
      setSearchResult(data);

    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.SEARCH_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
      console.error('Search error:', error);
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
      if (searchResult) {
        setSearchResult({
          ...searchResult,
          items: searchResult.items.map((item: BillingItem) =>
            item.billingId === billingId
              ? { ...item, sendStatus: 'SEND_PENDING' as const }
              : item
          ),
        });
      }

      onSuccess?.(SUCCESS_MESSAGES.RESEND_SUCCESS);

    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.RESEND_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
      console.error('Resend error:', error);
      throw error; // 상위에서 처리할 수 있도록 throw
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

export default useBillingSearch;
