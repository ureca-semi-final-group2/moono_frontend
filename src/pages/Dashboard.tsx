import { Users, Send, CheckCircle, MessageSquare, RefreshCw } from 'lucide-react';
import StatCard from '../components/dashboard/StatCard';
import RecentActivity from '../components/dashboard/RecentActivity';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';
import useDashboard from '../hooks/useDashboard';

const Dashboard = () => {
  const { data, isLoading, error, refetch } = useDashboard();

  if (isLoading && !data) {
    return <LoadingSpinner size="lg" text="대시보드 로딩 중..." />;
  }

  if (error && !data) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-center">
          <p className="text-error text-lg font-medium mb-4">{error}</p>
          <Button onClick={refetch} variant="outline">
            <RefreshCw className="w-4 h-4" />
            다시 시도
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark-gray">대시보드</h1>
          <p className="text-sm text-medium-gray mt-1">
            LG U+ × 무너 관리자 포털 통계 현황
          </p>
        </div>
        <Button onClick={refetch} variant="outline" size="sm" isLoading={isLoading}>
          <RefreshCw className="w-4 h-4" />
          새로고침
        </Button>
      </div>

      {/* 통계 카드 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="총 회원 수"
          value={data?.stats.totalUsers.toLocaleString() || '0'}
          icon={Users}
          iconColor="text-blue-600"
          trend={{ value: '+5.2%', isPositive: true }}
        />
        <StatCard
          title="이번 달 발송"
          value={data?.stats.monthlyDeliveries.toLocaleString() || '0'}
          icon={Send}
          iconColor="text-uplus-pink"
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
          title="SMS 전환 수"
          value={data?.stats.smsConversions.toLocaleString() || '0'}
          icon={MessageSquare}
          iconColor="text-warning"
          trend={{ value: '-8.4%', isPositive: false }}
        />
      </div>

      {/* 최근 발송 내역 */}
      <div className="grid grid-cols-1 gap-6">
        <RecentActivity
          activities={data?.recentActivities || []}
          isLoading={isLoading}
        />
      </div>

      {/* 추가 정보 영역 (선택사항) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 시스템 상태 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-dark-gray mb-4">시스템 상태</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-medium-gray">이메일 발송 서비스</span>
              <span className="flex items-center gap-2 text-sm font-medium text-success">
                <span className="w-2 h-2 bg-success rounded-full"></span>
                정상
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-medium-gray">SMS 발송 서비스</span>
              <span className="flex items-center gap-2 text-sm font-medium text-success">
                <span className="w-2 h-2 bg-success rounded-full"></span>
                정상
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-medium-gray">API 서버</span>
              <span className="flex items-center gap-2 text-sm font-medium text-success">
                <span className="w-2 h-2 bg-success rounded-full"></span>
                정상
              </span>
            </div>
          </div>
        </div>

        {/* 빠른 메뉴 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-dark-gray mb-4">빠른 메뉴</h3>
          <div className="space-y-2">
            <Button
              fullWidth
              variant="outline"
              onClick={() => (window.location.href = '/user-search')}
            >
              강제 발송 관리
            </Button>
            <Button
              fullWidth
              variant="outline"
              onClick={() => (window.location.href = '/email-failure')}
            >
              SMS 전환 발송
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
