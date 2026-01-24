import { useState } from 'react';
import moonoLogo from '../assets/moono-logo.png';
import FailureListTable from '../components/email-failure/FailureListTable';
import BillingDetailModal from '../components/user-search/BillingDetailModal';
import { ToastContainer } from '../components/common/Toast';
import useEmailFailures from '../hooks/useEmailFailures';
import useToast from '../hooks/useToast';
import { EmailFailLogItem } from '../types/emailFailLog.types';
import { CONFIRM_MESSAGES } from '../constants/messages';

const EmailFailurePage = () => {
  const { toasts, showToast, removeToast } = useToast();

  const {
    data,
    totalItems,
    currentPage,
    pageSize,
    isLoading,
    handlePageChange,
    handleBulkSendSms,
    refresh,
  } = useEmailFailures(
    (message) => showToast(message, 'success'),
    (message) => showToast(message, 'error')
  );

  // 청구서 상세 모달 상태
  const [billingDetailModal, setBillingDetailModal] = useState<{
    isOpen: boolean;
    billingId: number | null;
  }>({
    isOpen: false,
    billingId: null,
  });

  // 청구서 상세 모달 열기
  const handleOpenBillingDetailModal = (item: EmailFailLogItem) => {
    // payload에서 billingId 추출
    try {
      const parsed = JSON.parse(item.payload);
      const billingId = parsed?.billingId;
      
      if (billingId) {
        setBillingDetailModal({
          isOpen: true,
          billingId,
        });
      } else {
        showToast('청구서 ID를 찾을 수 없습니다.', 'error');
      }
    } catch (err) {
      console.error('Parse payload error:', err);
      showToast('청구서 정보를 불러올 수 없습니다.', 'error');
    }
  };

  // 청구서 상세 모달 닫기
  const handleCloseBillingDetailModal = () => {
    setBillingDetailModal({
      isOpen: false,
      billingId: null,
    });
  };

  // 전체 SMS 일괄 발송 (확인 다이얼로그 포함)
  const handleBulkSend = async () => {
    // PENDING 상태인 항목 수 계산
    const pendingCount = data.filter(
      (item) => item.smsSendStatus === 'PENDING'
    ).length;

    if (pendingCount === 0) {
      showToast('발송할 SMS가 없습니다.', 'warning');
      return;
    }

    // 확인 다이얼로그
    const confirmed = window.confirm(
      CONFIRM_MESSAGES.BULK_SMS_SEND(pendingCount)
    );

    if (!confirmed) return;

    try {
      await handleBulkSendSms();
    } catch (error) {
      // 에러는 이미 useEmailFailures에서 처리됨
    }
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center gap-3">
        <img src={moonoLogo} alt="무너" className="w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-dark-gray">
            SMS 전환 발송 관리
          </h1>
          <p className="text-sm text-medium-gray mt-1">
            이메일 발송 실패 건을 SMS로 전환 발송합니다.
          </p>
        </div>
      </div>

      {/* 실패 내역 테이블 */}
      <FailureListTable
        data={data}
        totalItems={totalItems}
        currentPage={currentPage}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        onViewDetail={handleOpenBillingDetailModal}
        onBulkSendSms={handleBulkSend}
        onRefresh={refresh}
        isLoading={isLoading}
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

export default EmailFailurePage;
