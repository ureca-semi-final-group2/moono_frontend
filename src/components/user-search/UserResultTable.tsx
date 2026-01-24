import { Eye, Send } from 'lucide-react';
import Button from '../common/Button';
import UserStatusBadge from './UserStatusBadge';
import { UserSearchResult } from '../../types/user.types';
import { isSendableStatus } from '../../constants/status';
import { INFO_MESSAGES } from '../../constants/messages';

interface UserResultTableProps {
  results: UserSearchResult[];
  onViewDetail: (billingId: number) => void;
  onForceSend: (user: UserSearchResult) => void;
  isLoading?: boolean;
}

/**
 * 유저 검색 결과 테이블 컴포넌트
 * - 검색 결과 목록 표시
 * - 상세 조회, 강제 발송 액션 버튼
 * - 상태에 따른 버튼 활성/비활성화
 */
const UserResultTable = ({
  results,
  onViewDetail,
  onForceSend,
  isLoading = false,
}: UserResultTableProps) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <p className="text-medium-gray text-lg">{INFO_MESSAGES.NO_SEARCH_RESULT}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* 테이블 헤더 */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-light-gray">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-bold text-dark-gray">
                이름
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold text-dark-gray">
                연락처
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold text-dark-gray">
                현재 상태
              </th>
              <th className="px-6 py-4 text-center text-sm font-bold text-dark-gray">
                액션
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {results.map((user) => {
              const canSend = isSendableStatus(user.sendStatus);

              return (
                <tr
                  key={user.userId}
                  className="hover:bg-uplus-pink-light transition-colors"
                >
                  {/* 이름 */}
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-dark-gray">
                      {user.name}
                    </p>
                    <p className="text-xs text-medium-gray mt-1">
                      ID: {user.userId}
                    </p>
                  </td>

                  {/* 연락처 */}
                  <td className="px-6 py-4">
                    <p className="text-sm text-dark-gray">{user.phoneNumber}</p>
                  </td>

                  {/* 현재 상태 */}
                  <td className="px-6 py-4">
                    <UserStatusBadge status={user.sendStatus} />
                  </td>

                  {/* 액션 버튼 */}
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      {/* 상세 조회 버튼 */}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onViewDetail(user.billingId)}
                        title="청구서 상세 조회"
                      >
                        <Eye className="w-4 h-4" />
                        상세
                      </Button>

                      {/* 강제 발송 버튼 */}
                      <Button
                        size="sm"
                        variant={canSend ? 'primary' : 'secondary'}
                        onClick={() => onForceSend(user)}
                        disabled={!canSend}
                        title={
                          canSend
                            ? '강제 발송'
                            : '이미 발송 완료된 청구서입니다'
                        }
                      >
                        <Send className="w-4 h-4" />
                        {canSend ? '발송' : '완료'}
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 하단 정보 */}
      <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
        <p className="text-sm text-medium-gray">
          총 <span className="font-medium text-dark-gray">{results.length}</span>
          개의 검색 결과
        </p>
      </div>
    </div>
  );
};

export default UserResultTable;
