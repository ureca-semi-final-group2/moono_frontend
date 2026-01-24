import { useState } from 'react';
import { MessageSquare, Phone } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { EmailFailLogItem } from '../../types/emailFailLog.types';
import { INFO_MESSAGES } from '../../constants/messages';

interface SmsSendModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (id: number, phoneNumber: string) => Promise<void>;
  item: EmailFailLogItem | null;
}

/**
 * SMS 전송 확인 모달
 * - 연락처 수정 가능
 * - 유저 정보 표시
 * - SMS 전환 발송 안내
 */
const SmsSendModal = ({
  isOpen,
  onClose,
  onConfirm,
  item,
}: SmsSendModalProps) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // 모달 열릴 때 초기 연락처 설정
  React.useEffect(() => {
    if (isOpen && item) {
      // payload 파싱 시도
      try {
        const parsed = JSON.parse(item.payload);
        setPhoneNumber(item.phoneNumber || parsed?.phoneNumber || '');
      } catch {
        setPhoneNumber(item.phoneNumber || '');
      }
    }
  }, [isOpen, item]);

  if (!item) return null;

  const handleConfirm = async () => {
    if (!phoneNumber.trim()) {
      alert('연락처를 입력해주세요.');
      return;
    }

    try {
      setIsLoading(true);
      await onConfirm(item.emailFailLogId, phoneNumber);
      onClose();
    } catch (error) {
      console.error('SMS send error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // payload에서 유저 이름 추출
  const getUserName = () => {
    try {
      const parsed = JSON.parse(item.payload);
      return item.userName || parsed?.userName || '알 수 없음';
    } catch {
      return item.userName || '알 수 없음';
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="SMS 전환 발송"
      size="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            취소
          </Button>
          <Button variant="primary" onClick={handleConfirm} isLoading={isLoading}>
            전송
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {/* SMS 아이콘 */}
        <div className="flex items-center justify-center">
          <div className="w-16 h-16 bg-uplus-pink-light rounded-full flex items-center justify-center">
            <MessageSquare className="w-8 h-8 text-uplus-pink" />
          </div>
        </div>

        {/* 안내 메시지 */}
        <div className="text-center">
          <p className="text-dark-gray text-base leading-relaxed">
            {INFO_MESSAGES.SMS_CONVERSION_INFO}
          </p>
        </div>

        {/* 유저 정보 카드 */}
        <div className="bg-light-gray rounded-lg p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-medium-gray">이름</span>
            <span className="text-sm font-medium text-dark-gray">
              {getUserName()}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-medium-gray">실패 ID</span>
            <span className="text-sm font-medium text-dark-gray">
              #{item.emailFailLogId}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-medium-gray">유저 ID</span>
            <span className="text-sm font-medium text-dark-gray">
              {item.publicInfoId}
            </span>
          </div>
        </div>

        {/* 연락처 입력 */}
        <div>
          <label
            htmlFor="phoneNumber"
            className="flex items-center gap-2 text-sm font-medium text-dark-gray mb-2"
          >
            <Phone className="w-4 h-4" />
            연락처 <span className="text-error">*</span>
          </label>
          <input
            id="phoneNumber"
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="010-1234-5678"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-uplus-pink focus:border-transparent"
            disabled={isLoading}
          />
          <p className="text-xs text-medium-gray mt-1">
            ⓘ 연락처를 확인하고 필요시 수정해주세요.
          </p>
        </div>

        {/* 주의 사항 */}
        <div className="bg-warning bg-opacity-10 border border-warning rounded-lg p-3">
          <p className="text-xs text-dark-gray">
            <strong>주의:</strong> SMS 전송 시 추가 요금이 발생할 수 있습니다.
          </p>
        </div>
      </div>
    </Modal>
  );
};

// React import 추가
import React from 'react';

export default SmsSendModal;
