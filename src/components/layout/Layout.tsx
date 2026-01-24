import { ReactNode } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-light-gray">
      {/* 상단 헤더 */}
      <Header />
      
      {/* 메인 컨텐츠 영역 */}
      <div className="flex">
        {/* 좌측 사이드바 */}
        <Sidebar />
        
        {/* 페이지 컨텐츠 */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
