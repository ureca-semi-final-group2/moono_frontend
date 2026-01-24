import { Users, Send, CheckCircle, MessageSquare, LayoutDashboard } from 'lucide-react';
import StatCard from '../components/dashboard/StatCard';
import RecentActivity from '../components/dashboard/RecentActivity';
import LoadingSpinner from '../components/common/LoadingSpinner';
import useDashboard from '../hooks/useDashboard';

interface SystemStatusItemProps {
  icon: string;
  label: string;
  status: string;
  statusType: 'success' | 'warning' | 'error';
}

const SystemStatusItem = ({ icon, label, status, statusType }: SystemStatusItemProps) => {
  const statusColors = {
    success: 'bg-green-100 text-green-700 border-green-200',
    warning: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    error: 'bg-red-100 text-red-700 border-red-200',
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <span className="text-sm font-medium text-dark-gray">{label}</span>
      </div>
      <span className={`px-3 py-1 text-xs font-medium rounded-full border ${statusColors[statusType]}`}>
        {status}
      </span>
    </div>
  );
};

const Dashboard = () => {
  const { data, isLoading, error } = useDashboard();

  if (isLoading && !data) {
    return <LoadingSpinner size="lg" text="대시보드 로딩 중..." />;
  }

  if (error && !data) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-center">
          <p className="text-error text-lg font-medium mb-4">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center gap-3">
        <div className="p-3 bg-pink-100 rounded-lg">
          <LayoutDashboard className="w-6 h-6 text-uplus-pink" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-dark-gray flex items-center gap-2">
            대시보드
            <span className="text-lg">👋</span>
          </h1>
          <p className="text-sm text-medium-gray mt-1">
            LG U+ × 무너 관리자 포털 현황
          </p>
        </div>
      </div>

      {/* 통계 카드 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="총 회원 수"
          value={data?.stats.totalUsers.toLocaleString() || '0'}
          icon={Users}
          iconColor="text-purple-600"
          trend={{ value: '+5.2%', isPositive: true }}
        />
        <StatCard
          title="이번 달 발송"
          value={data?.stats.monthlyDeliveries.toLocaleString() || '0'}
          icon={Send}
          iconColor="text-green-600"
          trend={{ value: '+12.3%', isPositive: true }}
        />
        <StatCard
          title="발송 성공률"
          value={`${data?.stats.successRate || 0}%`}
          icon={CheckCircle}
          iconColor="text-success"
          trend={{ value: '+2.1%', isPositive: true }}
        />
        <StatCard
          title="SMS 전환"
          value={data?.stats.smsConversions.toLocaleString() || '0'}
          icon={MessageSquare}
          iconColor="text-orange-600"
          trend={{ value: '-8.4%', isPositive: false }}
        />
      </div>

      {/* 하단 2열 그리드 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 최근 활동 */}
        <RecentActivity
          activities={data?.recentActivities || []}
          isLoading={isLoading}
        />

        {/* 시스템 상태 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold text-dark-gray">시스템 상태</h3>
            <button className="px-3 py-1 text-xs font-medium bg-green-500 text-white rounded-full">
              정상
            </button>
          </div>
          <div className="space-y-3">
            <SystemStatusItem 
              icon="💾"
              label="데이터베이스"
              status="정상"
              statusType="success"
            />
            <SystemStatusItem 
              icon="📧"
              label="메일 서비스"
              status="정상"
              statusType="success"
            />
            <SystemStatusItem 
              icon="📱"
              label="SMS 서비스"
              status="점검"
              statusType="warning"
            />
            <SystemStatusItem 
              icon="🖥️"
              label="서버"
              status="정상"
              statusType="success"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
