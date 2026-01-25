import { useState } from 'react';
import { RefreshCw, Send, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import Modal from '../../components/common/Modal';
import { ToastContainer } from '../../components/common/Toast';
import useEmailFailures from '../../hooks/useEmailFailures';
import useToast from '../../hooks/useToast';

const FailureHistory = () => {
  // 모달 상태
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Toast 훅
  const { toasts, showToast, removeToast } = useToast();

  // Toast 메시지 함수
  const showSuccess = (msg: string) => showToast(msg, 'success');
  const showError = (msg: string) => showToast(msg, 'error');

  // Hook 사용 (Mock API 연동)
  const {
    items,
    totalCount,
    currentPage,
    totalPages,
    isLoading,
    isSending,
    handlePageChange,
    handleBatchSendSms,
    refresh,
  } = useEmailFailures(showSuccess, showError, 20);

  // 일괄 발송 핸들러
  const onBatchSendConfirm = async () => {
    try {
      await handleBatchSendSms();
      setIsModalOpen(false);
    } catch (error) {
      // 에러는 Hook에서 처리됨
    }
  };

  return (
    <div className="space-y-6">
      {/* 헤더 & 액션 버튼 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#333333]">발송 실패 내역</h2>
          <p className="text-[#666666]">SMS 전환이 필요한 회원 목록입니다. (총 {totalCount}명)</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={refresh}
            disabled={isLoading}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={16} className={`mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            새로고침
          </button>
          
          <button 
            onClick={() => {
              if (totalCount === 0) {
                showToast('발송할 내역이 없습니다.', 'warning');
                return;
              }
              setIsModalOpen(true);
            }}
            disabled={totalCount === 0 || isSending}
            className={`flex items-center px-4 py-2 text-white rounded-md shadow-md transition-colors ${
              totalCount === 0 || isSending
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-[#E6007E] hover:bg-[#C2006A]'
            }`}
          >
            <Send size={16} className="mr-2" />
            {isSending ? '발송 중...' : 'SMS 일괄 발송'}
          </button>
        </div>
      </div>

      {/* 테이블 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden min-h-[400px] flex flex-col justify-between">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F4F4F4] text-[#333333] text-sm uppercase tracking-wider">
              <th className="px-6 py-4 font-bold border-b border-gray-200">ID</th>
              <th className="px-6 py-4 font-bold border-b border-gray-200">회원명</th>
              <th className="px-6 py-4 font-bold border-b border-gray-200">전화번호</th>
              <th className="px-6 py-4 font-bold border-b border-gray-200">상태</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
               <tr>
                 <td colSpan={4} className="px-6 py-12 text-center text-gray-500">로딩 중...</td>
               </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-gray-500">조회된 실패 내역이 없습니다.</td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="hover:bg-[#FCE4EC] transition-colors">
                  <td className="px-6 py-4 text-gray-500">{item.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                  <td className="px-6 py-4 text-gray-500">{item.phoneNumber}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-white border border-[#FF9800] text-[#FF9800]">
                      <AlertTriangle size={12} className="mr-1" />
                      전환 대기
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        
        {/* 페이지네이션 UI */}
        {totalCount > 0 && (
          <div className="px-6 py-4 border-t border-gray-200 flex justify-center items-center gap-2">
            <button 
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 0 || isLoading}
              className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-sm text-gray-600 px-2">
              Page <span className="font-bold text-[#E6007E]">{currentPage + 1}</span> of {totalPages}
            </span>
            <button 
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage + 1 >= totalPages || isLoading}
              className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* 모달 */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={onBatchSendConfirm}
        title="SMS 일괄 발송"
        confirmText="전송"
        cancelText="취소"
      >
        <p className="text-base">
          현재 대기 중인 <span className="font-bold text-[#E6007E]">{totalCount}명</span>의 회원에게<br/>
          SMS를 일괄 발송하시겠습니까?
        </p>
        <p className="text-xs text-gray-400 mt-2">
          * 발송 완료된 건은 자동으로 목록에서 사라집니다.
        </p>
      </Modal>

      {/* 토스트 알림 */}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  );
};

export default FailureHistory;