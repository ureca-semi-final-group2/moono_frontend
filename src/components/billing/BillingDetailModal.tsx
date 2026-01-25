import { X } from 'lucide-react';
import type { BillingDetailResponse } from '../../types/billing';

interface BillingDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  detail: BillingDetailResponse | null;
  isLoading: boolean;
}

/**
 * 청구서 상세 모달 (HTML 템플릿 미리보기)
 * 
 * 기능:
 * - 이메일 제목 표시
 * - HTML 콘텐츠 전체 렌더링 (백엔드에서 완성된 HTML)
 * - iframe을 사용하여 안전하게 HTML 렌더링
 */
const BillingDetailModal = ({ isOpen, onClose, detail, isLoading }: BillingDetailModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* 헤더 */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex-1 pr-4">
            <h3 className="font-bold text-lg text-gray-800">
              {isLoading ? '로딩 중...' : detail?.htmlSubject || '청구서 상세'}
            </h3>
            {detail && (
              <p className="text-sm text-gray-500 mt-1">
                <span className="font-medium">{detail.userName}</span> ({detail.userEmail})
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
            aria-label="닫기"
          >
            <X size={24} />
          </button>
        </div>

        {/* 본문 - HTML 콘텐츠 */}
        <div className="flex-1 overflow-auto p-6 bg-gray-50">
          {isLoading ? (
            // 로딩 상태
            <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#E6007E] border-t-transparent"></div>
              <p className="mt-4 text-gray-600 font-medium">청구서를 불러오는 중...</p>
            </div>
          ) : detail ? (
            // HTML 콘텐츠 렌더링
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <iframe
                title="청구서 미리보기"
                srcDoc={detail.htmlContent} // 백에서 만든 HTML 스크립트 들어감.
                className="w-full min-h-[600px] border-0"
                sandbox="allow-same-origin"
                style={{ 
                  height: 'calc(90vh - 200px)',
                  minHeight: '600px'
                }}
              />
            </div>
          ) : (
            // 에러 상태
            <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
              <div className="text-6xl mb-4">⚠️</div>
              <p className="text-gray-600 font-medium">청구서를 불러올 수 없습니다.</p>
              <p className="text-gray-400 text-sm mt-2">잠시 후 다시 시도해주세요.</p>
            </div>
          )}
        </div>

        {/* 푸터 */}
        <div className="flex justify-end gap-2 px-6 py-4 bg-gray-50 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-medium text-white bg-[#E6007E] rounded-lg 
                       hover:bg-[#C2006A] transition-colors shadow-sm hover:shadow-md active:scale-95"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};

export default BillingDetailModal;
