import Badge from '../common/Badge';
import { SEND_STATUS_LABELS } from '../../constants/status';
import { SendStatus } from '../../types/user.types';
import { Clock } from 'lucide-react';

interface RecentActivityItem {
  id: number;
  userName: string;
  phoneNumber: string;
  sendStatus: SendStatus;
  timestamp: string;
}

interface RecentActivityProps {
  activities: RecentActivityItem[];
  isLoading?: boolean;
}

const getStatusVariant = (status: SendStatus): 'success' | 'error' | 'warning' | 'info' | 'gray' => {
  switch (status) {
    case 'COMPLETED':
      return 'success';
    case 'FAILED':
      return 'error';
    case 'IN_QUIET_HOUR':
    case 'SEND_PENDING':
      return 'warning';
    case 'SENDING':
      return 'info';
    default:
      return 'gray';
  }
};

const RecentActivity = ({ activities, isLoading }: RecentActivityProps) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-dark-gray mb-4">최근 발송 내역</h3>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse flex items-center justify-between py-3">
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/4"></div>
              </div>
              <div className="h-6 bg-gray-200 rounded w-20"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-dark-gray">최근 발송 내역</h3>
        <Clock className="w-5 h-5 text-medium-gray" />
      </div>

      {activities.length === 0 ? (
        <div className="text-center py-8 text-medium-gray">
          최근 발송 내역이 없습니다.
        </div>
      ) : (
        <div className="space-y-3">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0 hover:bg-uplus-pink-light transition-colors rounded px-2"
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-dark-gray">
                  {activity.userName}
                </p>
                <p className="text-xs text-medium-gray mt-1">
                  {activity.phoneNumber}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant={getStatusVariant(activity.sendStatus)}>
                  {SEND_STATUS_LABELS[activity.sendStatus]}
                </Badge>
                <span className="text-xs text-medium-gray whitespace-nowrap">
                  {new Date(activity.timestamp).toLocaleString('ko-KR', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentActivity;
