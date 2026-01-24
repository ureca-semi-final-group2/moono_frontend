import Badge from '../common/Badge';
import { SendStatus } from '../../types/user.types';
import { SEND_STATUS_LABELS, SEND_STATUS_COLORS } from '../../constants/status';

interface UserStatusBadgeProps {
  status: SendStatus;
  className?: string;
}

/**
 * 유저 발송 상태 뱃지 컴포넌트
 * - SendStatus에 따라 자동으로 색상과 라벨 표시
 */
const UserStatusBadge = ({ status, className = '' }: UserStatusBadgeProps) => {
  // 상태별 variant 매핑
  const getVariant = (status: SendStatus): 'success' | 'error' | 'warning' | 'info' | 'gray' => {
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
      case 'CREATED':
      default:
        return 'gray';
    }
  };

  return (
    <Badge variant={getVariant(status)} className={className}>
      {SEND_STATUS_LABELS[status]}
    </Badge>
  );
};

export default UserStatusBadge;
