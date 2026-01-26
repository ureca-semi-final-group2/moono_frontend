import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import type { SendStatusDistribution } from '../../types/dashboard';
import { calcPercentage, formatNumber } from '../../utils/dashboard';

interface StatusDonutChartProps {
  distribution: SendStatusDistribution;
}

// 상태별 색상 및 라벨 정의
const STATUS_CONFIG = {
  completed: { color: '#22C55E', label: '발송 성공' },
  failed: { color: '#EF4444', label: '발송 실패' },
  sendPending: { color: '#F59E0B', label: '발송 대기' },
  inQuietHour: { color: '#6366F1', label: '야간 대기' },
} as const;

type StatusKey = keyof typeof STATUS_CONFIG;

const StatusDonutChart = ({ distribution }: StatusDonutChartProps) => {
  // 4개 상태의 합계 계산
  const total = distribution.completed + distribution.failed + distribution.sendPending + distribution.inQuietHour;

  // 차트 데이터 변환
  const chartData = (Object.keys(STATUS_CONFIG) as StatusKey[]).map((key) => ({
    name: STATUS_CONFIG[key].label,
    value: distribution[key],
    color: STATUS_CONFIG[key].color,
    percentage: calcPercentage(distribution[key], total),
  }));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-full flex flex-col">
      <h3 className="text-2xl font-bold text-[#333333] mb-6">이번 달 발송 상태 분포</h3>
      
      <div className="flex flex-col items-center justify-center flex-1">
        {/* 도넛 차트 */}
        <div className="relative w-64 h-64 min-w-[256px] min-h-[256px]">
          <ResponsiveContainer width="100%" height="100%" minWidth={256} minHeight={256}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          
          {/* 중앙 텍스트 */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-[#333333]">
              {formatNumber(total)}
            </span>
            <span className="text-sm text-[#666666]">전체</span>
          </div>
        </div>

        {/* 범례 */}
        <div className="w-full max-w-sm mt-8 space-y-4">
          {chartData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center">
                <div 
                  className="w-4 h-4 rounded-full mr-3 flex-shrink-0" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-base text-[#666666]">{item.name}</span>
              </div>
              <div className="text-right">
                <span className="text-base font-semibold text-[#333333]">
                  {formatNumber(item.value)}
                </span>
                <span className="text-sm text-[#999999] ml-2">
                  ({item.percentage.toFixed(1)}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatusDonutChart;
