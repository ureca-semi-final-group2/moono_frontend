import { NavLink } from 'react-router-dom';
import { LayoutDashboard, AlertCircle, Send } from 'lucide-react';
import moonoLogo from '../../assets/moono-logo.png';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    path: '/',
    label: '대시보드',
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
  {
    path: '/failure-history',
    label: '발송 실패 내역',
    icon: <AlertCircle className="w-5 h-5" />,
  },
  {
    path: '/send-force',
    label: '강제 발송',
    icon: <Send className="w-5 h-5" />,
  },
];

const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* 로고 영역 */}
      <div className="h-14 px-6 flex items-center border-b border-gray-200">
        <img src={moonoLogo} alt="무너 로고" className="w-8 h-8 mr-2" />
        <span className="text-lg font-bold text-uplus-pink">무너 관리자</span>
      </div>

      {/* 네비게이션 메뉴 */}
      <nav className="flex-1 py-4 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-uplus-pink text-white'
                      : 'text-medium-gray hover:bg-gray-100 hover:text-dark-gray'
                  }`
                }
              >
                {item.icon}
                <span className="text-sm font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* 하단 정보 */}
      <div className="p-4 border-t border-gray-200">
        <p className="text-xs text-medium-gray text-center">
          © 2024 LG U+ x 무너
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
