import { LayoutDashboard, AlertCircle, Search } from 'lucide-react';
import { NavLink } from 'react-router-dom';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: '대시보드',
    icon: <LayoutDashboard className="w-5 h-5" />,
    path: '/',
  },
  {
    id: 'email-failure',
    label: 'SMS 전환 발송',
    icon: <AlertCircle className="w-5 h-5" />,
    path: '/email-failure',
  },
  {
    id: 'user-search',
    label: '강제 발송',
    icon: <Search className="w-5 h-5" />,
    path: '/user-search',
  },
];

const Sidebar = () => {
  return (
    <aside className="w-64 bg-dark-gray min-h-screen sticky top-16 shadow-lg">
      <nav className="py-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-uplus-pink text-white border-l-4 border-uplus-pink-light'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* 하단 정보 */}
      <div className="absolute bottom-4 left-0 right-0 px-6">
        <div className="text-xs text-gray-500 space-y-1">
          <p>Version 1.0.0</p>
          <p>© 2026 Moono</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
