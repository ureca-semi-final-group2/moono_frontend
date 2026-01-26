import { useState, useEffect } from 'react';

interface LoadingIndicatorProps {
  /** 로딩 상태 */
  isLoading: boolean;
  /** 표시할 메시지 */
  message?: string;
  /** 경과 시간 표시 여부 (기본: true) */
  showElapsedTime?: boolean;
  /** 오래 걸린다는 안내 표시까지의 시간(초) (기본: 5초) */
  longLoadingThreshold?: number;
  /** 커스텀 스타일 클래스 */
  className?: string;
}

/**
 * 로딩 인디케이터 컴포넌트
 * - 경과 시간 표시
 * - 오래 걸릴 경우 안내 메시지 표시
 */
const LoadingIndicator = ({
  isLoading,
  message = '데이터를 불러오는 중...',
  showElapsedTime = true,
  longLoadingThreshold = 5,
  className = '',
}: LoadingIndicatorProps) => {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null;

    if (isLoading) {
      setElapsedSeconds(0);
      timer = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setElapsedSeconds(0);
    }

    return () => {
      if (timer) {
        clearInterval(timer);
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

      {/* 메인 메시지 */}
      <p className="text-gray-600 font-medium text-lg">{message}</p>

      {/* 경과 시간 표시 */}
      {showElapsedTime && elapsedSeconds > 0 && (
        <p className="text-gray-400 text-sm mt-2">
          경과 시간: {elapsedSeconds}초
        </p>
      )}

      {/* 오래 걸릴 때 추가 안내 */}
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
