import Badge from '../common/Badge';
import { ParseStatus } from '../../types/emailFailLog.types';
import { PARSE_STATUS_LABELS } from '../../constants/status';

interface ParseStatusBadgeProps {
  status: ParseStatus;
  className?: string;
}

/**
 * 파싱 상태 뱃지 컴포넌트
 * - ParseStatus에 따라 자동으로 색상과 라벨 표시
 */
const ParseStatusBadge = ({ status, className = '' }: ParseStatusBadgeProps) => {
  const getVariant = (status: ParseStatus): 'success' | 'error' => {
    return status === 'SUCCESS' ? 'success' : 'error';
  };

  return (
    <Badge variant={getVariant(status)} className={className}>
      {PARSE_STATUS_LABELS[status]}
    </Badge>
  );
};

export default ParseStatusBadge;
