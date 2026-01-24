import { useNavigate } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';
import Button from '../components/common/Button';
import moonoLogo from '../assets/moono-logo.png';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-light-gray flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* 무너 로고 */}
        <div className="flex justify-center mb-8">
          <img src={moonoLogo} alt="무너" className="w-20 h-20" />
        </div>

        {/* 404 아이콘 */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-error bg-opacity-10 rounded-full flex items-center justify-center">
            <AlertCircle className="w-12 h-12 text-error" />
          </div>
        </div>

        {/* 에러 메시지 */}
        <h1 className="text-6xl font-bold text-dark-gray mb-4">404</h1>
        <h2 className="text-2xl font-bold text-dark-gray mb-2">
          페이지를 찾을 수 없습니다
        </h2>
        <p className="text-medium-gray mb-8">
          요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.
        </p>

        {/* 액션 버튼 */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            variant="primary"
            onClick={() => navigate('/')}
            className="min-w-[150px]"
          >
            <Home className="w-4 h-4" />
            홈으로 이동
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
            className="min-w-[150px]"
          >
            이전 페이지
          </Button>
        </div>

        {/* 추가 정보 */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-medium-gray">
            문제가 지속되면 관리자에게 문의하세요.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
