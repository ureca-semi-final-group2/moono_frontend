import moonoLogo from '../assets/moono-logo.png';
import FailureListTable from '../components/email-failure/FailureListTable';
import { ToastContainer } from '../components/common/Toast';
import useEmailFailures from '../hooks/useEmailFailures';
import useToast from '../hooks/useToast';
import type { EmailFailLogItem } from '../types/failure';
import { CONFIRM_MESSAGES } from '../constants/messages';

const EmailFailurePage = () => {
  const { toasts, showToast, removeToast } = useToast();
  const { items, totalCount, currentPage, pageSize, isLoading, handlePageChange, handleBatchSendSms, refresh } = useEmailFailures(
    (message) => showToast(message, 'success'),
    (message) => showToast(message, 'error')
  );

  const handleBulkSend = async () => {
    const pendingCount = items.filter((item: EmailFailLogItem) => item.smsSendStatus === 'PENDING').length;
    if (pendingCount === 0) {
      showToast('발송할 SMS가 없습니다.', 'warning');
      return;
    }
    const confirmed = window.confirm(CONFIRM_MESSAGES.BULK_SMS_SEND(pendingCount));
    if (!confirmed) return;
    try {
      await handleBatchSendSms();
    } catch {
      // 에러는 useEmailFailures에서 처리됨
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <img src={moonoLogo} alt="무너" className="w-8 h-8" />
        <div><h1 className="text-2xl font-bold text-dark-gray">SMS 전환 발송 관리</h1><p className="text-sm text-medium-gray mt-1">이메일 발송 실패 건을 SMS로 전환 발송합니다.</p></div>
      </div>
      <FailureListTable data={items} totalItems={totalCount} currentPage={currentPage} pageSize={pageSize} onPageChange={handlePageChange} onBulkSendSms={handleBulkSend} onRefresh={refresh} isLoading={isLoading} />
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  );
};

export default EmailFailurePage;
