import { LayoutDashboard } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center gap-3">
        <div className="p-3 bg-pink-100 rounded-lg">
          <LayoutDashboard className="w-6 h-6 text-[#E6007E]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            대시보드
            <span className="text-lg">👋</span>
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            LG U+ × 무너 관리자 포털 현황
          </p>
        </div>
      </div>

      {/* 임시 컨텐츠 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 flex flex-col items-center justify-center min-h-[400px]">
        <p className="text-gray-400 text-lg">대시보드 내용은 추후 구현 예정입니다.</p>
      </div>
    </div>
  );
};

export default Dashboard;
