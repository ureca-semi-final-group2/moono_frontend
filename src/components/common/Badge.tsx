// src/components/common/Badge.tsx
import type { ReactNode } from 'react';

type Variant = 'success' | 'error' | 'warning' | 'info';

export interface BadgeProps {
  variant: Variant;
  children: ReactNode;
  className?: string;
}

const Badge = ({ variant, children, className = '' }: BadgeProps) => {
  const styles: Record<Variant, string> = {
    success: "bg-green-100 text-green-700 border-green-300",
    error: "bg-red-100 text-red-700 border-red-300",
    warning: "bg-orange-100 text-orange-700 border-orange-300",
    info: "bg-blue-100 text-blue-700 border-blue-300",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
