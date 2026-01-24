import { useState } from 'react';
import BillingSearchFilter from '../../components/billing/BillingSearchFilter';
import BillingTable from '../../components/billing/BillingTable';
import BillingDetailModal from '../../components/billing/BillingDetailModal';
import useBillingSearch from '../../hooks/useBillingSearch';
import type { BillingSearchParams } from '../../types/billing';

/**
 * 유저 검색 및 강제 발송 페이지
 * 
 * 기능:
 * 1. 청구서 검색 (검색어, 년/월, 상태 필터)
 * 2. 검색 결과 테이블 표시
 * 3. 청구서 상세보기 (HTML 템플릿)
 * 4. 청구서 강제 재발송
 * 5. 더보기 버튼으로 페이지네이션
 */
const UserSearch = () => {
  // 토스트 메시지 상태 (간단한 alert로 대체)
  const showSuccessToast = (message: string) => {
    // TODO: 추후 Toast 컴포넌트로 교체
    alert(`✅ ${message}`);
  };

  const showErrorToast = (message: string) => {
    // TODO: 추후 Toast 컴포넌트로 교체
    alert(`❌ ${message}`);
  };

  // 청구서 검색 훅
  const {
    searchResult,
    billingDetail,
    isSearching,
    isLoadingDetail,
    isResending,
    handleSearch,
    handleLoadDetail,
    handleResend,
    clearDetail,
  } = useBillingSearch(showSuccessToast, showErrorToast);

  // 현재 검색 파라미터 저장 (더보기 버튼용)
  const [currentSearchParams, setCurrentSearchParams] = useState<BillingSearchParams | null>(null);

  /**
   * 검색 핸들러
   */
  const onSearch = (params: BillingSearchParams) => {
    setCurrentSearchParams(params);
    handleSearch(params);
  };

  /**
   * 상세보기 핸들러
   */
  const onViewDetail = (billingId: number) => {
    handleLoadDetail(billingId);
  };

  /**
   * 강제발송 핸들러
   */
  const onResend = async (billingId: number) => {
    const confirmed = window.confirm(
      '청구서를 강제 발송하시겠습니까?\n\n비동기로 처리되며, 완료까지 시간이 소요될 수 있습니다.'
    );

    if (confirmed) {
      try {
        await handleResend(billingId, '관리자 강제 발송 요청');
      } catch (error) {
        // 에러는 훅에서 처리됨
      }
    }
  };

  /**
   * 더보기 버튼 핸들러 (다음 페이지 로드)
   */
  const onLoadMore = () => {
    if (currentSearchParams && searchResult) {
      const nextPage = searchResult.currentPage + 1;
      handleSearch({
        ...currentSearchParams,
        page: nextPage,
      });
    }
  };

  // 더보기 버튼 표시 조건
  const hasMorePages = searchResult && searchResult.currentPage + 1 < searchResult.totalPages;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* 페이지 헤더 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h1 className="text-3xl font-bold text-gray-900">
            🔍 유저 검색 및 강제 발송
          </h1>
          <p className="text-gray-600 mt-2">
            청구서를 검색하고 상세 내역을 확인하거나 강제 발송할 수 있습니다.
          </p>
        </div>

        {/* 검색 필터 */}
        <BillingSearchFilter onSearch={onSearch} isLoading={isSearching} />

        {/* 검색 결과 요약 */}
        {searchResult && (
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                총 <span className="font-bold text-[#E6007E] text-lg">{searchResult.totalCount}</span>건
                {searchResult.totalPages > 1 && (
                  <span className="ml-2">
                    | {searchResult.currentPage + 1} / {searchResult.totalPages} 페이지
                  </span>
                )}
              </p>
              {searchResult.totalCount > 0 && (
                <p className="text-xs text-gray-500">
                  현재 {searchResult.items.length}개 표시 중
                </p>
              )}
            </div>
          </div>
        )}

        {/* 결과 테이블 */}
        {searchResult && searchResult.items.length > 0 && (
          <>
            <BillingTable
              items={searchResult.items}
              onViewDetail={onViewDetail}
              onResend={onResend}
              isResending={isResending}
            />

            {/* 더보기 버튼 */}
            {hasMorePages && (
              <div className="flex justify-center">
                <button
                  onClick={onLoadMore}
                  disabled={isSearching}
                  className="px-8 py-3 bg-white text-[#E6007E] border-2 border-[#E6007E] rounded-lg font-semibold 
                             hover:bg-[#E6007E] hover:text-white transition-all duration-200 
                             shadow-sm hover:shadow-md active:scale-95
                             disabled:bg-gray-100 disabled:border-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  {isSearching ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      로딩 중...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      ⬇️ 더보기 ({searchResult.totalPages - searchResult.currentPage - 1}페이지 남음)
                    </span>
                  )}
                </button>
              </div>
            )}
          </>
        )}

        {/* 검색 결과 없음 */}
        {searchResult && searchResult.items.length === 0 && (
          <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-600 font-medium text-lg">검색 결과가 없습니다.</p>
            <p className="text-gray-400 text-sm mt-2">다른 검색 조건으로 시도해보세요.</p>
          </div>
        )}

        {/* 초기 상태 (검색 전) */}
        {!searchResult && !isSearching && (
          <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-600 font-medium text-lg">검색 조건을 입력하고 검색 버튼을 클릭하세요.</p>
            <p className="text-gray-400 text-sm mt-2">
              년도와 월은 필수 입력 항목입니다.
            </p>
          </div>
        )}
      </div>

      {/* 상세보기 모달 */}
      <BillingDetailModal
        isOpen={!!billingDetail}
        onClose={clearDetail}
        detail={billingDetail}
        isLoading={isLoadingDetail}
      />
    </div>
  );
};

export default UserSearch;
