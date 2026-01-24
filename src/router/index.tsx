import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import UserSearchPage from '../pages/UserSearchPage';
import EmailFailurePage from '../pages/EmailFailurePage';
import NotFound from '../pages/NotFound';

/**
 * 애플리케이션 라우터
 * - 대시보드 (/)
 * - 유저 검색 및 강제 발송 (/user-search)
 * - SMS 전환 발송 (/email-failure)
 * - 404 페이지
 */
const AppRouter = () => {
  return (
    <Routes>
      {/* 대시보드 */}
      <Route path="/" element={<Dashboard />} />

      {/* 유저 검색 및 강제 발송 */}
      <Route path="/user-search" element={<UserSearchPage />} />

      {/* SMS 전환 발송 */}
      <Route path="/email-failure" element={<EmailFailurePage />} />

      {/* 404 페이지 */}
      <Route path="/404" element={<NotFound />} />
      
      {/* 잘못된 경로는 404로 리다이렉트 */}
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
};

export default AppRouter;
