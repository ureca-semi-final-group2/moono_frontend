import { useState } from 'react';
import moonoLogo from '../assets/moono-logo.png';
import SearchBar from '../components/user-search/SearchBar';
import UserResultTable from '../components/user-search/UserResultTable';
import ForceSendModal from '../components/user-search/ForceSendModal';
import BillingDetailModal from '../components/user-search/BillingDetailModal';
import { ToastContainer } from '../components/common/Toast';
import useUserSearch from '../hooks/useUserSearch';
import useToast from '../hooks/useToast';
import { UserSearchResult } from '../types/user.types';

const UserSearchPage = () => {
  const { toasts, showToast, removeToast } = useToast();
  
  const {
    results,
    isLoading,
    searchParams,
    handleSearch,
    handleForceSend,
  } = useUserSearch(
    (message) => showToast(message, 'success'),
    (message) => showToast(message, 'error')
  );

  // 모달 상태 관리
  const [forceSendModal, setForceSendModal] = useState<{
    isOpen: boolean;
    user: UserSearchResult | null;
  }>({
    isOpen: false,
    user: null,
  });

  const [billingDetailModal, setBillingDetailModal] = useState<{
    isOpen: boolean;
    billingId: number | null;
  }>({
    isOpen: false,
    billingId: null,
  });

  // 강제 발송 모달 열기
  const handleOpenForceSendModal = (user: UserSearchResult) => {
    setForceSendModal({
      isOpen: true,
      user,
    });
  };

  // 강제 발송 모달 닫기
  const handleCloseForceSendModal = () => {
    setForceSendModal({
      isOpen: false,
      user: null,
    });
  };

  // 강제 발송 확인
  const handleConfirmForceSend = async (userId: string, targetMonth: string) => {
    await handleForceSend(userId, targetMonth);
  };

  // 청구서 상세 모달 열기
  const handleOpenBillingDetailModal = (billingId: number) => {
    setBillingDetailModal({
      isOpen: true,
      billingId,
    });
  };

  // 청구서 상세 모달 닫기
  const handleCloseBillingDetailModal = () => {
    setBillingDetailModal({
      isOpen: false,
      billingId: null,
    });
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center gap-3">
        <img src={moonoLogo} alt="무너" className="w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-dark-gray">
            청구 발송 관리 &gt; 유저 검색
          </h1>
          <p className="text-sm text-medium-gray mt-1">
            특정 유저를 검색하여 강제 발송하거나 청구서를 확인할 수 있습니다.
          </p>
        </div>
      </div>

      {/* 검색 바 */}
      <SearchBar onSearch={handleSearch} isLoading={isLoading} />

      {/* 검색 결과 테이블 */}
      {searchParams && (
        <UserResultTable
          results={results}
          onViewDetail={handleOpenBillingDetailModal}
          onForceSend={handleOpenForceSendModal}
          isLoading={isLoading}
        />
      )}

      {/* 강제 발송 모달 */}
      <ForceSendModal
        isOpen={forceSendModal.isOpen}
        onClose={handleCloseForceSendModal}
        onConfirm={handleConfirmForceSend}
        user={forceSendModal.user}
        targetMonth={searchParams?.targetMonth || ''}
      />

      {/* 청구서 상세 모달 */}
      <BillingDetailModal
        isOpen={billingDetailModal.isOpen}
        onClose={handleCloseBillingDetailModal}
        billingId={billingDetailModal.billingId}
      />

      {/* 토스트 컨테이너 */}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  );
};

export default UserSearchPage;
