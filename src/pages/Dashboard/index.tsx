import { useState } from 'react';
import { 
  Users, 
  Send, 
  MessageSquare, 
  RefreshCw, 
  Calendar, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';
import useDashboardMetrics from '../../hooks/useDashboardMetrics';
import StatusDonutChart from '../../components/dashboard/StatusDonutChart';
import LoadingIndicator from '../../components/common/LoadingIndicator';
import { formatPercentage, formatNumber } from '../../utils/dashboard';

const Dashboard = () => {
  // 1. 조회 대상 날짜 상태 관리 (기본값: 현재 년/월)
  const [selectedDate, setSelectedDate] = useState({
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
  });

  // 2. 커스텀 훅에 선택된 날짜 전달
  // 훅 내부에서 selectedDate가 변할 때마다 자동으로 fetch 하도록 구성되어야 함
  const { metrics, isLoading, error, refresh } = useDashboardMetrics(
    selectedDate.year, 
    selectedDate.month
  );

  // 3. 월 이동 핸들러 (이전 달 / 다음 달)
  const handleMoveMonth = (offset: number) => {
    setSelectedDate(prev => {
      // JavaScript Date 객체를 이용해 월 이동 계산 (1월에서 이전 클릭 시 작년 12월 자동 처리)
      const date = new Date(prev.year, prev.month - 1 + offset);
      return { 
        year: date.getFullYear(), 
        month: date.getMonth() + 1 
      };
    });
  };

  return (
    <div className="space-y-6">
      {/* 상단 헤더 및 날짜 선택 영역 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#333333]">대시보드</h2>
          <p className="text-[#666666]">LG U+ x 무너 관리자 포털 현황</p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* 월 선택 컨트롤러 */}
          <div className="flex items-center bg-white border border-gray-300 rounded-md p-1 shadow-sm">
            <button 
              onClick={() => handleMoveMonth(-1)}
              className="p-1.5 hover:bg-gray-100 rounded transition-colors"
              title="이전 달"
            >
              <ChevronLeft size={18} className="text-gray-600" />
            </button>
            
            <div className="px-4 flex items-center gap-2 min-w-[130px] justify-center border-x border-gray-100">
              <Calendar size={14} className="text-[#E6007E]" />
              <span className="font-bold text-gray-700">
                {selectedDate.year}년 {selectedDate.month}월
              </span>
            </div>

            <button 
              onClick={() => handleMoveMonth(1)}
              className="p-1.5 hover:bg-gray-100 rounded transition-colors"
              title="다음 달"
            >
              <ChevronRight size={18} className="text-gray-600" />
            </button>
          </div>

          <button 
            onClick={refresh}
            disabled={isLoading}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50 shadow-sm"
          >
            <RefreshCw size={16} className={`mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            새로고침
          </button>
        </div>
      </div>

      {/* 에러 처리 UI */}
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

      {/* 데이터 표시 영역 */}
      {isLoading && !metrics ? (
        <LoadingIndicator
          isLoading={isLoading}
          message={`${selectedDate.month}월 데이터를 불러오는 중...`}
          showElapsedTime={true}
        />
      ) : metrics ? (
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 items-stretch">
          
          {/* 왼쪽 영역: 통계 카드 (4/10) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            
            {/* 총 회원 수 카드 */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex-1">
              <div className="p-3 rounded-lg bg-pink-500/10 w-fit">
                <Users size={24} className="text-pink-500" />
              </div>
              <div className="mt-4">
                <h3 className="text-4xl font-bold text-[#333333]">
                  {metrics.totalMembers.toLocaleString()}
                </h3>
                <p className="text-sm text-[#666666] mt-1 text-lg">총 회원 수</p>
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-100 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#666666]">📅 15일 발송 대상</span>
                  <div>
                    <span className="font-semibold text-[#333333]">
                      {formatNumber(metrics.memberDistribution.day15)}명
                    </span>
                    <span className="text-xs text-[#999999] ml-1">
                      ({formatPercentage(metrics.memberDistribution.day15, metrics.totalMembers)})
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#666666]">📅 21일 발송 대상</span>
                  <div>
                    <span className="font-semibold text-[#333333]">
                      {formatNumber(metrics.memberDistribution.day21)}명
                    </span>
                    <span className="text-xs text-[#999999] ml-1">
                      ({formatPercentage(metrics.memberDistribution.day21, metrics.totalMembers)})
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 하단 2열 카드 (선택된 월 기준) */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                <div className="p-2 rounded-lg bg-green-500/10 w-fit">
                  <Send size={20} className="text-green-500" />
                </div>
                <div className="mt-3">
                  <h3 className="text-2xl font-bold text-[#333333]">
                    {metrics.monthlyBillSent.toLocaleString()}
                  </h3>
                  <p className="text-xs text-[#666666] mt-1 italic">{selectedDate.month}월 청구서 발송</p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                <div className="p-2 rounded-lg bg-orange-500/10 w-fit">
                  <MessageSquare size={20} className="text-orange-500" />
                </div>
                <div className="mt-3">
                  <h3 className="text-2xl font-bold text-[#333333]">
                    {metrics.smsConversion.toLocaleString()}
                  </h3>
                  <p className="text-xs text-[#666666] mt-1 italic">{selectedDate.month}월 SMS 전환</p>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                  <span className="text-[#666666]">실패율</span>
                  <span className="font-bold text-[#EF4444]">
                    {formatPercentage(metrics.smsConversion, metrics.monthlyBillSent)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 오른쪽 영역: 차트 (6/10) */}
          <div className="lg:col-span-6">
            <div className="bg-white h-full rounded-xl shadow-sm border border-gray-100">
              <StatusDonutChart 
                title={`${selectedDate.month}월 발송 상태 분포`} 
                distribution={metrics.sendStatusDistribution}
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Dashboard;