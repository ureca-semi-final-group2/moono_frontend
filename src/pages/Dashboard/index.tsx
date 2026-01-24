import React from 'react';
import { Users, Send, MessageSquare, RefreshCw } from 'lucide-react';
import useDashboardMetrics from '../../hooks/useDashboardMetrics';

// 카드 컴포넌트 (증감률 제거 버전)
interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string; // 아이콘 배경색 포인트
}

const StatCard = ({ title, value, icon, color }: StatCardProps) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between h-36">
      <div className="flex justify-between items-start">
        <div className={`p-3 rounded-lg bg-opacity-10 ${color.replace('text-', 'bg-')}`}>
          {/* 아이콘 색상은 부모에서 전달받은 컬러 클래스 활용 */}
          <span className={color}>{icon}</span>
        </div>
      </div>
      <div>
        <h3 className="text-3xl font-bold text-[#333333] mt-2">
          {value.toLocaleString()}
        </h3>
        <p className="text-sm text-[#666666] mt-1">{title}</p>
      </div>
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
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          {error}
        </div>
      )}

      {/* 로딩 상태 */}
      {isLoading && !metrics ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center text-gray-500">
          데이터 로딩 중...
        </div>
      ) : metrics ? (
        <>
          {/* 3열 그리드로 변경 (lg:grid-cols-3) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard 
              title="총 회원 수" 
              value={metrics.totalMembers} 
              icon={<Users size={24} />}
              color="text-pink-500" // U+ 핑크 계열
            />
            <StatCard 
              title="이번 달 청구서 발송" 
              value={metrics.monthlyBillSent} 
              icon={<Send size={24} />}
              color="text-green-500" // 성공 녹색 계열
            />
            <StatCard 
              title="SMS 전환 (실패 건)" 
              value={metrics.smsConversion} 
              icon={<MessageSquare size={24} />}
              color="text-orange-500" // 대기/경고 주황 계열
            />
          </div>
          
          {/* 하단 여백 채우기용 (추후 개발) */}
          <div className="h-96 bg-white rounded-xl shadow-sm border border-gray-100 p-8 flex flex-col items-center justify-center text-gray-400">
            <span>차트 영역 준비 중...</span>
          </div>
        </>
      ) : null}
    </div>
  );
};

export default Dashboard;