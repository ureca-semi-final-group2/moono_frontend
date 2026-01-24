import type { BillingItem } from '../../types/billing';

interface BillingTableProps {
  items: BillingItem[];
  onViewDetail: (billingId: number) => void;
  onResend: (billingId: number) => void;
  isResending: boolean;
}

/**
 * 청구서 목록 테이블 컴포넌트
 * 
 * 기능:
 * - 청구서 목록 표시
 * - 상태 뱃지 (색상별 구분)
 * - 상세보기 버튼
 * - 강제발송 버튼 (상태에 따라 활성/비활성)
 */
const BillingTable = ({ items, onViewDetail, onResend, isResending }: BillingTableProps) => {
  /**
   * 발송 상태에 따른 뱃지 스타일 반환
   */
  const getStatusBadge = (status: BillingItem['sendStatus']) => {
    const statusConfig = {
      COMPLETED: {
        bg: 'bg-green-50',
        text: 'text-green-700',
        label: '✅ 발송 성공',
      },
      FAILED: {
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

    const config = statusConfig[status];

    return (
      <span
        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold ${config.bg} ${config.text}`}
      >
        {config.label}
      </span>
    );
  };

  /**
   * 금액 포맷팅 (천 단위 콤마)
   */
  const formatAmount = (amount: number) => {
    return `${amount.toLocaleString('ko-KR')}원`;
  };

  /**
   * 날짜 포맷팅 (YYYY-MM-DD HH:MM)
   */
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  };

  /**
   * Empty State - 데이터가 없을 때
   */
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
          {/* 테이블 헤더 */}
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                청구서 ID
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                사용자명
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                이메일
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                청구금액
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                청구월
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                발송일시
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                상태
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                액션
              </th>
            </tr>
          </thead>

          {/* 테이블 바디 */}
          <tbody className="bg-white divide-y divide-gray-200">
            {items.map((item) => {
              const isCompleted = item.sendStatus === 'COMPLETED';

              return (
                <tr
                  key={item.billingId}
                  className="hover:bg-[#FCE4EC] transition-colors duration-150"
                >
                  {/* 청구서 ID */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {item.billingId}
                  </td>

                  {/* 사용자명 */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.userName}
                  </td>

                  {/* 이메일 */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {item.userEmail}
                  </td>

                  {/* 청구금액 */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {formatAmount(item.totalAmount)}
                  </td>

                  {/* 청구월 */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {item.billingMonth}
                  </td>

                  {/* 발송일시 */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {formatDate(item.billingDate)}
                  </td>

                  {/* 상태 뱃지 */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(item.sendStatus)}
                  </td>

                  {/* 액션 버튼들 */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      {/* 상세보기 버튼 */}
                      <button
                        onClick={() => onViewDetail(item.billingId)}
                        className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg 
                                   hover:bg-gray-50 transition-colors duration-150"
                      >
                        📄 상세보기
                      </button>

                      {/* 강제발송 버튼 */}
                      <button
                        onClick={() => onResend(item.billingId)}
                        disabled={isCompleted || isResending}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-150 ${
                          isCompleted
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                            : 'bg-white text-[#E6007E] border-2 border-[#E6007E] hover:bg-[#E6007E] hover:text-white active:scale-95'
                        }`}
                      >
                        {isCompleted ? '🔒 발송완료' : '📤 강제발송'}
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
