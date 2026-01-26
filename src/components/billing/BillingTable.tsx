import type { BillingItem } from '../../types/billing';

interface BillingTableProps {
  items: BillingItem[];
  onViewDetail: (billingId: string) => void;
  onResend: (billingId: string) => void;
  isResending: boolean;
}

const BillingTable = ({ items, onViewDetail, onResend, isResending }: BillingTableProps) => {
  /**
   * 발송 상태에 따른 뱃지 스타일 반환
   */
  const getStatusBadge = (status: BillingItem['sendStatus']) => {
    // [수정] 백엔드에서 내려올 수 있는 다양한 상태값을 모두 매핑합니다.
    const statusConfig = {
      CREATED: {
        bg: 'bg-gray-50',
        text: 'text-gray-700',
        label: '📋 미발송',
      },
      COMPLETED: {
        bg: 'bg-green-50',
        text: 'text-green-700',
        label: '✅ 발송 성공',
      },
      SEND_SUCCESS: { // 명칭 차이가 있을 수 있어 추가
        bg: 'bg-green-50',
        text: 'text-green-700',
        label: '✅ 발송 성공',
      },
      FAILED: {
        bg: 'bg-red-50',
        text: 'text-red-700',
        label: '❌ 발송 실패',
      },
      SEND_FAIL: { // 명칭 차이가 있을 수 있어 추가
        bg: 'bg-red-50',
        text: 'text-red-700',
        label: '❌ 발송 실패',
      },
      SEND_PENDING: {
        bg: 'bg-orange-50',
        text: 'text-orange-700',
        label: '⏳ 발송 대기',
      },
      IN_QUIET_HOUR: {
        bg: 'bg-orange-50',
        text: 'text-orange-700',
        label: '🌙 야간 대기',
      },
    };

    // [중요] 방어 코드 추가: 정의되지 않은 상태가 올 경우 기본 스타일 적용
    const config = statusConfig[status as keyof typeof statusConfig] || {
      bg: 'bg-gray-100',
      text: 'text-gray-600',
      label: status || '알 수 없음',
    };

    return (
      <span
        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold ${config.bg} ${config.text}`}
      >
        {config.label}
      </span>
    );
  };

  const formatAmount = (amount: number) => {
    return `${amount.toLocaleString('ko-KR')}원`;
  };

  /**
   * 이메일 마스킹 처리
   * 예: moono@uplus.co.kr → mo***@uplus.co.kr
   */
  const maskEmail = (email: string) => {
    if (!email) return '-';
    return email.replace(/(.{2})(.*)(@.*)/, '$1***$3');
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  };

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="text-gray-400 text-lg mb-2">📭</div>
        <p className="text-gray-500 font-medium">검색 결과가 없습니다.</p>
        <p className="text-gray-400 text-sm mt-1">다른 검색 조건으로 시도해보세요.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">청구서 ID</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">사용자명</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">이메일</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">청구금액</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">청구월</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">발송일시</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">상태</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">액션</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {items.map((item) => {
              // [수정] 완료 상태 및 발송 대기 상태 체크 로직
              const isCompleted = item.sendStatus === 'COMPLETED' || item.sendStatus === 'SEND_SUCCESS';
              const isPending = item.sendStatus === 'SEND_PENDING';
              const isDisabled = isCompleted || isPending;

              // 버튼 텍스트 결정
              const getButtonText = () => {
                if (isCompleted) return '🔒 발송완료';
                if (isPending) return '⏳ 발송중';
                return '📤 강제발송';
              };

              return (
                <tr key={item.billingId} className="hover:bg-[#FCE4EC] transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.billingId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.userName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{maskEmail(item.userEmail)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{formatAmount(item.totalAmount)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.billingMonth}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{formatDate(item.billingDate)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(item.sendStatus)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onViewDetail(String(item.billingId))}
                        className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        📄 상세보기
                      </button>
                      <button
                        onClick={() => onResend(String(item.billingId))}
                        disabled={isDisabled || isResending}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                          isDisabled
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200 opacity-60'
                            : 'bg-white text-[#E6007E] border-2 border-[#E6007E] hover:bg-[#E6007E] hover:text-white'
                        }`}
                      >
                        {getButtonText()}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BillingTable;