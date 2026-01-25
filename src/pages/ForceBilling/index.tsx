import { useState, useEffect, useCallback } from 'react';
import BillingSearchFilter from '../../components/billing/BillingSearchFilter';
import BillingTable from '../../components/billing/BillingTable';
import BillingDetailModal from '../../components/billing/BillingDetailModal';
import useForceBilling from '../../hooks/useForceBilling';
import type { BillingSearchParams } from '../../types/billing';

/**
 * 청구서 강제 발송 관리 페이지
 */
const ForceBilling = () => {
  const showSuccessToast = (message: string) => {
    alert(`✅ ${message}`);
  };

  const showErrorToast = (message: string) => {
    alert(`❌ ${message}`);
  };

  // 커스텀 훅 연결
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
  } = useForceBilling(showSuccessToast, showErrorToast);

  // 현재 년/월을 기본값으로 설정
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;

  const [currentSearchParams, setCurrentSearchParams] = useState<BillingSearchParams>({
    year: currentYear,
    month: currentMonth,
    page: 0,
    size: 10,
  });

  // 페이지 진입 시 자동 조회
  useEffect(() => {
    handleSearch(currentSearchParams);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const onSearch = (params: BillingSearchParams) => {
    setCurrentSearchParams(params);
    handleSearch(params);
  };

  /**
   * 새로고침 버튼 핸들러
   */
  const onRefresh = useCallback(() => {
    if (currentSearchParams) {
      handleSearch(currentSearchParams);
    }
  }, [currentSearchParams, handleSearch]);

  const onViewDetail = (billingId: number) => {
    handleLoadDetail(billingId);
  };

  const onResend = async (billingId: number) => {
    const confirmed = window.confirm(
      '청구서를 강제 발송하시겠습니까?\n\n비동기로 처리되며, 완료까지 시간이 소요될 수 있습니다.'
    );

    if (confirmed) {
      try {
        await handleResend(billingId, '관리자 강제 발송 요청');
      } catch {
        // 에러는 훅에서 처리됨
      }
    }
  };

  /**
   * 더보기 버튼 핸들러 (다음 페이지 로드)
   */
  const onLoadMore = () => {
    if (currentSearchParams && searchResult) {
      // [수정] currentPage + 1 -> number + 1 (백엔드 Page 객체 기준)
      const nextPage = searchResult.number + 1;
      handleSearch({
        ...currentSearchParams,
        page: nextPage,
      });
    }
  };

  // [수정] currentPage -> number (백엔드 Page 객체 기준)
  const hasMorePages = searchResult && searchResult.number + 1 < searchResult.totalPages;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* 페이지 헤더 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h1 className="text-3xl font-bold text-gray-900">
            🔍 청구서 강제 발송 관리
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
                {/* [수정] totalCount -> totalElements */}
                총 <span className="font-bold text-[#E6007E] text-lg">{searchResult.totalElements}</span>건
                {searchResult.totalPages > 1 && (
                  <span className="ml-2">
                    {/* [수정] currentPage -> number (표시는 +1) */}
                    | {searchResult.number + 1} / {searchResult.totalPages} 페이지
                  </span>
                )}
              </p>
              <div className="flex items-center gap-3">
                {/* [수정] totalCount -> totalElements, items -> content */}
                {searchResult.totalElements > 0 && (
                  <p className="text-xs text-gray-500">
                    현재 {searchResult.content.length}개 표시 중
                  </p>
                )}
                {/* 새로고침 버튼 */}
                <button
                  onClick={onRefresh}
                  disabled={isSearching}
                  className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg 
                             hover:bg-gray-50 transition-all duration-200 
                             disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed
                             flex items-center gap-1.5"
                >
                  <svg 
                    className={`w-4 h-4 ${isSearching ? 'animate-spin' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" 
                    />
                  </svg>
                  {isSearching ? '새로고침 중...' : '새로고침'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 결과 테이블 */}
        {/* [수정] items -> content */}
        {searchResult && searchResult.content.length > 0 && (
          <>
            <BillingTable
              items={searchResult.content}
              onViewDetail={onViewDetail}
              onResend={onResend}
              isResending={isResending}
            />

            {/* 더보기 버튼 */}
            {hasMorePages && (
              <div className="flex justify-center mt-6">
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
                      {/* 로딩 아이콘 생략 (기존과 동일) */}
                      로딩 중...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      {/* [수정] currentPage -> number */}
                      ⬇️ 더보기 ({searchResult.totalPages - (searchResult.number + 1)}페이지 남음)
                    </span>
                  )}
                </button>
              </div>
            )}
          </>
        )}

        {/* 검색 결과 없음 */}
        {/* [수정] items -> content */}
        {searchResult && searchResult.content.length === 0 && (
          <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-600 font-medium text-lg">검색 결과가 없습니다.</p>
            <p className="text-gray-400 text-sm mt-2">다른 검색 조건으로 시도해보세요.</p>
          </div>
        )}

        {/* 로딩 상태 */}
        {!searchResult && isSearching && (
          <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
            <div className="text-6xl mb-4 animate-pulse">⏳</div>
            <p className="text-gray-600 font-medium text-lg">데이터를 불러오는 중...</p>
          </div>
        )}
      </div>

      <BillingDetailModal
        isOpen={!!billingDetail}
        onClose={clearDetail}
        detail={billingDetail}
        isLoading={isLoadingDetail}
      />
    </div>
  );
};

export default ForceBilling;