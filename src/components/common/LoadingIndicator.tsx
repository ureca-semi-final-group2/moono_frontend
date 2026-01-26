import { useState, useEffect, useRef } from 'react'; // ✅ useRef 추가

interface LoadingIndicatorProps {
  isLoading: boolean;
  message?: string;
  showElapsedTime?: boolean;
  longLoadingThreshold?: number;
  className?: string;
}

const LoadingIndicator = ({
  isLoading,
  message = '데이터를 불러오는 중...',
  showElapsedTime = true,
  longLoadingThreshold = 5,
  className = '',
}: LoadingIndicatorProps) => {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  
  // ✅ 1. useRef는 반드시 컴포넌트 최상단에서 선언해야 합니다.
  // ✅ 2. 브라우저 환경의 타이머는 number 타입을 가집니다. (NodeJS 에러 방지)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isLoading) {
      setElapsedSeconds(0);
      // ✅ 기존의 중복 타이머가 있다면 제거
      if (timerRef.current) clearInterval(timerRef.current);
      
      timerRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      // 로딩 종료 시 초기화
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setElapsedSeconds(0);
    }

    // ✅ 클린업 함수
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isLoading]);

  if (!isLoading) return null;

  const isLongLoading = elapsedSeconds >= longLoadingThreshold;

  return (
    <div className={`bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center ${className}`}>
      {/* 로딩 아이콘 */}
      <div className="flex justify-center mb-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-gray-200 border-t-[#E6007E] rounded-full animate-spin" />
          {showElapsedTime && elapsedSeconds > 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-gray-600">{elapsedSeconds}s</span>
            </div>
          )}
        </div>
      </div>

      <p className="text-gray-600 font-medium text-lg">{message}</p>

      {showElapsedTime && elapsedSeconds > 0 && (
        <p className="text-gray-400 text-sm mt-2">
          경과 시간: {elapsedSeconds}초
        </p>
      )}

      {isLongLoading && (
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-amber-700 text-sm">
            ⏳ 데이터가 많아 조회에 시간이 걸리고 있습니다.
          </p>
          <p className="text-amber-600 text-xs mt-1">
            잠시만 기다려주세요. 조회가 완료되면 자동으로 표시됩니다.
          </p>
        </div>
      )}
    </div>
  );
};

export default LoadingIndicator;