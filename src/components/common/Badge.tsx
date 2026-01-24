// src/components/common/Badge.tsx
type Status = 'SUCCESS' | 'FAILURE' | 'PENDING';

interface BadgeProps {
  status: Status;
  text: string;
}

const Badge = ({ status, text }: BadgeProps) => {
  const styles = {
    SUCCESS: "bg-green-100 text-status-success border-status-success",
    FAILURE: "bg-red-100 text-status-error border-status-error",
    PENDING: "bg-orange-100 text-status-pending border-status-pending border", // PENDING은 outline 스타일
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold ${styles[status]}`}>
      {text}
    </span>
  );
};

export default Badge;
