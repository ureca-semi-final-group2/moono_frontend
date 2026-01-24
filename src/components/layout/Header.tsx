import { Bell } from 'lucide-react';
import moonoLogo from '../../assets/moono-logo.png';

const Header = () => {
  return (
    <header className="bg-white h-16 border-b-2 border-uplus-pink shadow-sm sticky top-0 z-50">
      <div className="h-full px-6 flex items-center justify-between">
        {/* 좌측: 로고 + 타이틀 */}
        <div className="flex items-center gap-3">
          <img 
            src={moonoLogo} 
            alt="무너" 
            className="h-10 w-10 object-contain"
          />
          <div>
            <h1 className="text-xl font-bold text-dark-gray">
              U+ 관리자 포털
            </h1>
            <p className="text-xs text-medium-gray">
              {import.meta.env.VITE_APP_NAME || 'Moono'}
            </p>
          </div>
        </div>

        {/* 우측: 알림 + 프로필 */}
        <div className="flex items-center gap-4">
          {/* 알림 아이콘 */}
          <button
            className="relative p-2 hover:bg-uplus-pink-light rounded-full transition-colors"
            aria-label="알림"
          >
            <Bell className="w-6 h-6 text-medium-gray" />
            {/* 알림 배지 (예시) */}
            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
          </button>

          {/* 프로필 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-uplus-pink rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">관</span>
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
