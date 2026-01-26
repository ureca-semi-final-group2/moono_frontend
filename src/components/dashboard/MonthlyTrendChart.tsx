import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { DashboardMetrics } from '../../types/dashboard';

interface MonthlyTrendChartProps {
  data: DashboardMetrics['monthlyTrends'];
}

const MonthlyTrendChart = ({ data }: MonthlyTrendChartProps) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-[400px]">
      <h3 className="text-xl font-bold text-[#333333] mb-6">최근 6개월 발송 추이</h3>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={(value) => value.toLocaleString()} />
          <Tooltip 
            formatter={(value: number | string | undefined) => {
              if (value === undefined) return ['0건', ''];
              const numValue = typeof value === 'string' ? Number(value) : value;
              return [`${numValue.toLocaleString()}건`, ''];
            }}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend iconType="circle" />
          {/* ✅ 데이터 키가 types/dashboard.ts의 필드명(success, fail)과 일치하는지 꼭 확인하세요! */}
          <Bar dataKey="success" name="발송 성공" fill="#10B981" radius={[4, 4, 0, 0]} barSize={30} />
          <Bar dataKey="fail" name="발송 실패" fill="#EF4444" radius={[4, 4, 0, 0]} barSize={30} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlyTrendChart;