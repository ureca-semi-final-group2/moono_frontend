import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, AlertCircle, Search, Settings, Bell } from 'lucide-react';
import logo from '../../assets/logo.png';

const MainLayout = () => {
  const menus = [
    { name: '대시보드', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: '발송 실패 내역 (SMS 전환)', path: '/failure-history', icon: <AlertCircle size={20} /> },
    { name: '유저 검색 및 강제 발송', path: '/user-search', icon: <Search size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      
      {/* 좌측 사이드바 */}
      <aside className="w-[230px] bg-[#2B2D31] flex flex-col shadow-xl shrink-0">
        
        {/* 로고 영역 */}
        <div className="h-16 flex items-center px-5 border-b border-[#1F2023]">
          {/* <div className="w-9 h-9 bg-gradient-to-br from-[#E6007E] to-[#FF1493] rounded-lg flex items-center justify-center mr-3 text-white font-bold text-base shadow-md">
            무
          </div> */}
          <img src={logo} alt="로고" className="w-9 h-9 mr-3" />
          <div className="flex flex-col">
            <span className="font-bold text-base leading-tight text-white">무너 관리자 포털</span>
            <span className="text-xs text-gray-400 mt-0.5">LG U+ x Moono</span>
          </div>
        </div>

        {/* 메뉴 리스트 */}
        <nav className="flex-1 py-8 px-3 space-y-3 overflow-y-auto">
          {menus.map((menu) => (
            <NavLink
              key={menu.path}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center px-4 py-4 rounded-lg transition-all duration-150 text-sm font-medium ${
                  isActive 
                    ? 'bg-[#E6007E] text-white shadow-sm' 
                    : 'text-white hover:bg-[#35373C]'
                }`
              }
            >
              <span className="mr-3">{menu.icon}</span>
              <span className="truncate">{menu.name}</span>
            </NavLink>
          ))}
        </nav>
        
        {/* 하단 시스템 설정 */}
        <div className="p-3 border-t border-[#1F2023]">
          <button className="flex items-center text-white hover:bg-[#35373C] w-full px-4 py-3 rounded-lg transition-all duration-150 text-sm font-medium">
            <Settings size={20} className="mr-3"/>
            <span>시스템 설정</span>
          </button>
        </div>
      </aside>

      {/* 우측 메인 영역 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 헤더 */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm relative">
          {/* 상단 핑크 라인 */}
          <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#E6007E] to-[#FF1493]"></div>
          
          <h1 className="text-xl font-bold text-gray-800">관리자 포털</h1>
          
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors relative">
              <Bell size={20} className="text-gray-600" />
              <span className="w-2 h-2 bg-[#E6007E] rounded-full absolute top-1.5 right-1.5 ring-2 ring-white"></span>
            </button>
            <div className="flex items-center gap-2.5 pl-4 border-l border-gray-200">
              <div className="w-9 h-9 bg-gradient-to-br from-[#E6007E] to-[#FF1493] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                M
              </div>
              <span className="text-sm font-semibold text-gray-800">관리자 님</span>
            </div>
          </div>
        </header>

        {/* 컨텐츠 영역 */}
        <main className="flex-1 overflow-auto bg-gray-50">
          <div className="max-w-7xl mx-auto p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;