import { Eye, Send, RefreshCw } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import Pagination from '../common/Pagination';
import ParseStatusBadge from './ParseStatusBadge';
import { EmailFailLogItem } from '../../types/emailFailLog.types';
import { SMS_STATUS_LABELS } from '../../constants/status';
import { INFO_MESSAGES } from '../../constants/messages';

interface FailureListTableProps {
  data: EmailFailLogItem[];
  totalItems: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onViewDetail: (item: EmailFailLogItem) => void;
  onSendSms: (item: EmailFailLogItem) => void;
  onBulkSendSms: () => void;
  onRefresh: () => void;
  isLoading?: boolean;
}

/**
 * 이메일 발송 실패 내역 테이블
 * - 실패 로그 목록 표시 (페이징)
 * - 개별 SMS 발송
 * - 전체 SMS 일괄 발송
 */
const FailureListTable = ({
  data,
  totalItems,
  currentPage,
  pageSize,
  onPageChange,
  onViewDetail,
  onSendSms,
  onBulkSendSms,
  onRefresh,
  isLoading = false,
}: FailureListTableProps) => {
  // SMS 상태별 뱃지 variant
  const getSmsStatusVariant = (status: 'SUCCESS' | 'PENDING'): 'success' | 'warning' => {
    return status === 'SUCCESS' ? 'success' : 'warning';
  };

  // payload에서 데이터 파싱 (에러 처리 포함)
  const parsePayload = (payload: string) => {
    try {
      return JSON.parse(payload);
    } catch {
      return null;
    }
  };

  if (isLoading && data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* 헤더 영역 */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-dark-gray">
            이메일 발송 실패 목록
          </h3>
          <p className="text-sm text-medium-gray mt-1">
            총 <span className="font-medium text-uplus-pink">{totalItems}</span>개의 실패 건
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* 새로고침 버튼 */}
          <Button
            variant="outline"
            size="sm"
            onClick={onRefresh}
            isLoading={isLoading}
          >
            <RefreshCw className="w-4 h-4" />
            새로고침
          </Button>
          {/* 전체 SMS 발송 버튼 */}
          <Button
            variant="primary"
            size="sm"
            onClick={onBulkSendSms}
            disabled={data.length === 0 || isLoading}
          >
            <Send className="w-4 h-4" />
            전체 SMS 발송
          </Button>
        </div>
      </div>

      {/* 테이블 */}
      {data.length === 0 ? (
        <div className="text-center py-12 text-medium-gray">
          {INFO_MESSAGES.NO_DATA}
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-light-gray">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-dark-gray">
                    실패 ID
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-dark-gray">
                    유저 정보
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-dark-gray">
                    파싱 상태
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-dark-gray">
                    SMS 상태
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-dark-gray">
                    액션
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {data.map((item) => {
                  const parsedData = parsePayload(item.payload);
                  const canSendSms = item.smsSendStatus === 'PENDING';

                  return (
                    <tr
                      key={item.emailFailLogId}
                      className="hover:bg-uplus-pink-light transition-colors"
                    >
                      {/* 실패 ID */}
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-dark-gray">
                          #{item.emailFailLogId}
                        </p>
                        <p className="text-xs text-medium-gray mt-1">
                          {item.publicInfoId}
                        </p>
                      </td>

                      {/* 유저 정보 */}
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-dark-gray">
                          {item.userName || parsedData?.userName || '-'}
                        </p>
                        <p className="text-xs text-medium-gray mt-1">
                          {item.phoneNumber || parsedData?.phoneNumber || '-'}
                        </p>
                      </td>

                      {/* 파싱 상태 */}
                      <td className="px-6 py-4">
                        <ParseStatusBadge status={item.parseStatus} />
                      </td>

                      {/* SMS 상태 */}
                      <td className="px-6 py-4">
                        <Badge variant={getSmsStatusVariant(item.smsSendStatus)}>
                          {SMS_STATUS_LABELS[item.smsSendStatus]}
                        </Badge>
                      </td>

                      {/* 액션 버튼 */}
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          {/* 상세 조회 버튼 */}
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onViewDetail(item)}
                            title="청구서 상세 조회"
                          >
                            <Eye className="w-4 h-4" />
                            상세
                          </Button>

                          {/* SMS 발송 버튼 */}
                          <Button
                            size="sm"
                            variant={canSendSms ? 'primary' : 'secondary'}
                            onClick={() => onSendSms(item)}
                            disabled={!canSendSms}
                            title={
                              canSendSms
                                ? 'SMS 발송'
                                : '이미 SMS가 전송되었습니다'
                            }
                          >
                            <Send className="w-4 h-4" />
                            {canSendSms ? 'SMS' : '완료'}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* 페이지네이션 */}
          <Pagination
            currentPage={currentPage}
            totalPages={Math.ceil(totalItems / pageSize)}
            onPageChange={onPageChange}
            totalItems={totalItems}
            itemsPerPage={pageSize}
          />
        </>
      )}
    </div>
  );
};

export default FailureListTable;
