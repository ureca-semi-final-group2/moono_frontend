import { useEffect, useState } from 'react';
import { FileText, Calendar, DollarSign } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import { getBillingDetail } from '../../services/api/billingApi';
import { BillingDetailResponse } from '../../types/billing.types';
import { ERROR_MESSAGES } from '../../constants/messages';

interface BillingDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  billingId: number | null;
}

/**
 * 청구서 상세 조회 모달
 * - 청구서 HTML 렌더링
 * - 메타 정보 표시 (금액, 날짜 등)
 */
const BillingDetailModal = ({ isOpen, onClose, billingId }: BillingDetailModalProps) => {
  const [data, setData] = useState<BillingDetailResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && billingId) {
      fetchBillingDetail();
    }

    // 모달 닫을 때 상태 초기화
    if (!isOpen) {
      setData(null);
      setError(null);
    }
  }, [isOpen, billingId]);

  const fetchBillingDetail = async () => {
    if (!billingId) return;

    try {
      setIsLoading(true);
      setError(null);
      const response = await getBillingDetail(billingId);
      setData(response);
    } catch (err: any) {
      console.error('Fetch billing detail error:', err);
      setError(err.message || ERROR_MESSAGES.FETCH_FAILED);
    } finally {
      setIsLoading(false);
    }
  };

  // 날짜 포맷팅
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // 금액 포맷팅
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('ko-KR');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="청구서 상세 조회"
      size="xl"
      footer={
        <Button variant="outline" onClick={onClose}>
          닫기
        </Button>
      }
    >
      {isLoading && (
        <LoadingSpinner size="md" text="청구서를 불러오는 중..." />
      )}

      {error && (
        <div className="text-center py-8">
          <p className="text-error text-base mb-4">{error}</p>
          <Button onClick={fetchBillingDetail} variant="outline" size="sm">
            다시 시도
          </Button>
        </div>
      )}

      {!isLoading && !error && data && (
        <div className="space-y-6">
          {/* 메타 정보 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 청구서 ID */}
            <div className="bg-light-gray rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-medium-gray" />
                <span className="text-xs text-medium-gray">청구서 ID</span>
              </div>
              <p className="text-lg font-bold text-dark-gray">
                #{data.billingId}
              </p>
            </div>

            {/* 청구 금액 */}
            <div className="bg-light-gray rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-4 h-4 text-medium-gray" />
                <span className="text-xs text-medium-gray">청구 금액</span>
              </div>
              <p className="text-lg font-bold text-uplus-pink">
                {formatAmount(data.billingFee)}원
              </p>
            </div>

            {/* 청구 날짜 */}
            <div className="bg-light-gray rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-medium-gray" />
                <span className="text-xs text-medium-gray">청구 날짜</span>
              </div>
              <p className="text-sm font-medium text-dark-gray">
                {formatDate(data.billingDate)}
              </p>
            </div>
          </div>

          {/* 구분선 */}
          <hr className="border-gray-200" />

          {/* HTML 청구서 렌더링 */}
          <div>
            <h4 className="text-sm font-bold text-dark-gray mb-3">
              청구서 본문
            </h4>
            <div
              className="bg-white border border-gray-200 rounded-lg p-6 overflow-auto max-h-[500px]"
              dangerouslySetInnerHTML={{ __html: data.emailHtml }}
            />
          </div>

          {/* 추가 정보 (선택사항) */}
          {data.billingDetails && (
            <div>
              <h4 className="text-sm font-bold text-dark-gray mb-3">
                상세 정보
              </h4>
              <div className="bg-light-gray rounded-lg p-4">
                <pre className="text-xs text-dark-gray overflow-auto">
                  {JSON.stringify(data.billingDetails, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
};

export default BillingDetailModal;
