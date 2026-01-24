import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  iconColor?: string;
}

const StatCard = ({ title, value, icon: Icon, trend, iconColor = 'text-uplus-pink' }: StatCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        {/* 좌측: 타이틀 + 값 */}
        <div className="flex-1">
          <p className="text-sm font-medium text-medium-gray mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-dark-gray">{value}</h3>
          
          {/* 증감률 표시 */}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span
                className={`text-sm font-medium ${
                  trend.isPositive ? 'text-success' : 'text-error'
                }`}
              >
                {trend.isPositive ? '+' : ''}{trend.value}
              </span>
              <span className="text-xs text-medium-gray">전월 대비</span>
            </div>
          )}
        </div>

        {/* 우측: 아이콘 */}
        <div className={`p-3 bg-uplus-pink-light rounded-full ${iconColor}`}>
          <Icon className="w-8 h-8" />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
