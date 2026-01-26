import React from 'react';
import { Users, Send, MessageSquare, RefreshCw, Calendar } from 'lucide-react';
import useDashboardMetrics from '../../hooks/useDashboardMetrics';
import StatusDonutChart from '../../components/dashboard/StatusDonutChart';
import LoadingIndicator from '../../components/common/LoadingIndicator';
import { formatPercentage, formatNumber } from '../../utils/dashboard';

// 기본 카드 컴포넌트
interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  children?: React.ReactNode; // 추가 정보 영역
}

const StatCard = ({ title, value, icon, color, children }: StatCardProps) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col flex-1">
      {/* 아이콘 */}
      <div className={`p-3 rounded-lg bg-opacity-10 ${color.replace('text-', 'bg-')} w-fit`}>
        <span className={color}>{icon}</span>
      </div>
      
      {/* 메인 콘텐츠 (숫자 + 타이틀) */}
      <div className="mt-4">
        <h3 className="text-3xl font-bold text-[#333333]">
          {value.toLocaleString()}
        </h3>
        <p className="text-sm text-[#666666] mt-1">{title}</p>
      </div>
      
      {/* 추가 정보 영역 */}
      {children && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          {children}
        </div>
      )}
    </div>
  );
};

const Dashboard = () => {
  const { metrics, isLoading, error, refresh } = useDashboardMetrics();

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#333333]">대시보드</h2>
          <p className="text-[#666666]">LG U+ x 무너 관리자 포털 현황</p>
        </div>
        
        <button 
          onClick={refresh}
          disabled={isLoading}
          className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          <RefreshCw size={16} className={`mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          새로고침
        </button>
      </div>

      {/* 에러 처리 */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="text-red-500 text-xl">⚠️</div>
            <div className="flex-1">
              <p className="text-red-700 font-medium">{error}</p>
              <button
                onClick={refresh}
                className="mt-2 px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 text-sm rounded-md transition-colors"
              >
                다시 시도
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 로딩 상태 */}
      {isLoading && !metrics ? (
        <LoadingIndicator
          isLoading={isLoading}
          message="대시보드 데이터를 불러오는 중..."
          showElapsedTime={true}
          longLoadingThreshold={5}
        />
      ) : metrics ? (
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 items-stretch">
          {/* 왼쪽: 카드 영역 (4/10) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* 총 회원 수 카드 (발송일별 분포 포함) - 더 크게 */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex-1">
              <div className="p-3 rounded-lg bg-pink-500/10 w-fit">
                <Users size={24} className="text-pink-500" />
              </div>
              <div className="mt-4">
                <h3 className="text-4xl font-bold text-[#333333]">
                  {metrics.totalMembers.toLocaleString()}
                </h3>
                <p className="text-sm text-[#666666] mt-1">총 회원 수</p>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-[#666666]">
                    <Calendar size={14} className="mr-1" />
                    <span>15일</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#333333]">
                      {formatNumber(metrics.memberDistribution.day15)}
                    </span>
                    <span className="text-xs text-[#999999] ml-1">
                      ({formatPercentage(metrics.memberDistribution.day15, metrics.totalMembers)})
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-[#666666]">
                    <Calendar size={14} className="mr-1" />
                    <span>21일</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#333333]">
                      {formatNumber(metrics.memberDistribution.day21)}
                    </span>
                    <span className="text-xs text-[#999999] ml-1">
                      ({formatPercentage(metrics.memberDistribution.day21, metrics.totalMembers)})
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 하단 2열 그리드: 이번 달 청구서 발송 + SMS 전환 */}
            <div className="grid grid-cols-2 gap-4">
              {/* 이번 달 청구서 발송 */}
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="p-2 rounded-lg bg-green-500/10 w-fit">
                  <Send size={20} className="text-green-500" />
                </div>
                <div className="mt-3">
                  <h3 className="text-2xl font-bold text-[#333333]">
                    {metrics.monthlyBillSent.toLocaleString()}
                  </h3>
                  <p className="text-xs text-[#666666] mt-1">이번 달 청구서 발송</p>
                </div>
              </div>

              {/* SMS 전환 (실패 건) */}
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="p-2 rounded-lg bg-orange-500/10 w-fit">
                  <MessageSquare size={20} className="text-orange-500" />
                </div>
                <div className="mt-3">
                  <h3 className="text-2xl font-bold text-[#333333]">
                    {metrics.smsConversion.toLocaleString()}
                  </h3>
                  <p className="text-xs text-[#666666] mt-1">SMS 전환 (실패 건)</p>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#666666]">실패율</span>
                    <span className="font-semibold text-[#EF4444]">
                      {formatPercentage(metrics.smsConversion, metrics.monthlyBillSent)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 오른쪽: 발송 상태 분포 차트 (6/10) */}
          <div className="lg:col-span-6">
          <StatusDonutChart 
            distribution={metrics.sendStatusDistribution}
          />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Dashboard;