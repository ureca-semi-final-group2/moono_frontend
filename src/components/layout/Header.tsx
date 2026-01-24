import { Bell } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white h-14 border-b border-gray-200 shadow-sm">
      <div className="h-full px-6 flex items-center justify-end">
        {/* 우측: 알림 + 프로필 */}
        <div className="flex items-center gap-3">
          {/* 알림 아이콘 */}
          <button
            className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="알림"
          >
            <Bell className="w-5 h-5 text-medium-gray" />
            {/* 알림 배지 (예시) */}
            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
          </button>

          {/* 프로필 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-uplus-pink rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">관</span>
            </div>
            <span className="text-sm font-medium text-dark-gray">
              관리자
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
