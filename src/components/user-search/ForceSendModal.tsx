import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { UserSearchResult } from '../../types/user.types';
import { CONFIRM_MESSAGES } from '../../constants/messages';

interface ForceSendModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (userId: string, targetMonth: string) => Promise<void>;
  user: UserSearchResult | null;
  targetMonth: string;
}

/**
 * 강제 발송 확인 모달
 * - 유저 정보 및 대상 월 표시
 * - 확인/취소 액션
 */
const ForceSendModal = ({
  isOpen,
  onClose,
  onConfirm,
  user,
  targetMonth,
}: ForceSendModalProps) => {
  const [isLoading, setIsLoading] = useState(false);

  if (!user) return null;

  const handleConfirm = async () => {
    try {
      setIsLoading(true);
      await onConfirm(user.userId, targetMonth);
      onClose();
    } catch (error) {
      console.error('Force send error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 월 포맷팅 (YYYY-MM -> YYYY년 MM월)
  const formatMonth = (month: string) => {
    const [year, monthNum] = month.split('-');
    return `${year}년 ${monthNum}월`;
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="강제 발송 확인"
      size="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            취소
          </Button>
          <Button variant="primary" onClick={handleConfirm} isLoading={isLoading}>
            확인
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {/* 경고 아이콘 */}
        <div className="flex items-center justify-center">
          <div className="w-16 h-16 bg-warning bg-opacity-10 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-warning" />
          </div>
        </div>

        {/* 확인 메시지 */}
        <div className="text-center">
          <p className="text-dark-gray text-base leading-relaxed">
            {CONFIRM_MESSAGES.FORCE_SEND(user.name, formatMonth(targetMonth))}
          </p>
        </div>

        {/* 유저 정보 카드 */}
        <div className="bg-light-gray rounded-lg p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-medium-gray">이름</span>
            <span className="text-sm font-medium text-dark-gray">{user.name}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-medium-gray">연락처</span>
            <span className="text-sm font-medium text-dark-gray">{user.phoneNumber}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-medium-gray">유저 ID</span>
            <span className="text-sm font-medium text-dark-gray">{user.userId}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-medium-gray">대상 월</span>
            <span className="text-sm font-medium text-uplus-pink">
              {formatMonth(targetMonth)}
            </span>
          </div>
        </div>

        {/* 안내 메시지 */}
        <div className="bg-uplus-pink-light rounded-lg p-3">
          <p className="text-xs text-medium-gray">
            ⓘ 강제 발송 시 현재 상태와 관계없이 즉시 이메일이 발송됩니다.
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default ForceSendModal;
