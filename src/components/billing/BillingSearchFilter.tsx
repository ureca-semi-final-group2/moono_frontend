import { useState } from 'react';
import type { BillingSearchParams, SendStatus } from '../../types/billing';

interface BillingSearchFilterProps {
  onSearch: (params: BillingSearchParams) => void;
  isLoading: boolean;
}

/**
 * 청구서 검색 필터 컴포넌트
 * 
 * 기능:
 * - 검색어 입력 (이름 또는 이메일)
 * - 년도/월 선택
 * - 발송 상태 필터
 * - 검색 버튼 클릭 시 상위 컴포넌트로 검색 파라미터 전달
 */
const BillingSearchFilter = ({ onSearch, isLoading }: BillingSearchFilterProps) => {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;

  // 폼 상태
  const [keyword, setKeyword] = useState('');
  const [year, setYear] = useState(currentYear);
  const [month, setMonth] = useState(currentMonth);
  const [sendStatus, setSendStatus] = useState<SendStatus | ''>('');

  // 년도 옵션 (최근 5년)
  const yearOptions = Array.from({ length: 5 }, (_, i) => currentYear - i);

  // 월 옵션 (1-12월)
  const monthOptions = Array.from({ length: 12 }, (_, i) => i + 1);

  // 발송 상태 옵션
  const statusOptions: { value: SendStatus | ''; label: string }[] = [
    { value: '', label: '전체' },
    { value: 'CREATED', label: '미발송' },
    { value: 'COMPLETED', label: '발송 성공' },
    { value: 'FAILED', label: '발송 실패' },
    { value: 'SEND_PENDING', label: '발송 대기' },
    { value: 'IN_QUIET_HOUR', label: '야간 대기' },
  ];

  /**
   * 검색 버튼 클릭 핸들러
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const params: BillingSearchParams = {
      year,
      month,
      keyword: keyword.trim() || undefined,
      sendStatus: sendStatus || undefined,
      page: 0, // 검색 시 첫 페이지로
      size: 10,
    };

    onSearch(params);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* 검색어 입력 */}
        <div className="lg:col-span-2">
          <label htmlFor="keyword" className="block text-sm font-medium text-gray-700 mb-2">
            검색어
          </label>
          <input
            id="keyword"
            type="text"
            placeholder="이름 또는 이메일 입력"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="input-field"
            disabled={isLoading}
          />
        </div>

        {/* 년도 선택 */}
        <div>
          <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
            년도
          </label>
          <select
            id="year"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="input-field"
            disabled={isLoading}
          >
            {yearOptions.map((y) => (
              <option key={y} value={y}>
                {y}년
              </option>
            ))}
          </select>
        </div>

        {/* 월 선택 */}
        <div>
          <label htmlFor="month" className="block text-sm font-medium text-gray-700 mb-2">
            월
          </label>
          <select
            id="month"
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="input-field"
            disabled={isLoading}
          >
            {monthOptions.map((m) => (
              <option key={m} value={m}>
                {m}월
              </option>
            ))}
          </select>
        </div>

        {/* 발송 상태 선택 */}
        <div>
          <label htmlFor="sendStatus" className="block text-sm font-medium text-gray-700 mb-2">
            발송 상태
          </label>
          <select
            id="sendStatus"
            value={sendStatus}
            onChange={(e) => setSendStatus(e.target.value as SendStatus | '')}
            className="input-field"
            disabled={isLoading}
          >
            {statusOptions.map((option) => (
              <option key={option.value || 'all'} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 검색 버튼 */}
      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="bg-[#E6007E] text-white px-8 py-3 rounded-lg font-semibold 
                     hover:bg-[#C2006A] transition-all duration-200 
                     shadow-sm hover:shadow-md active:scale-95
                     disabled:bg-gray-300 disabled:cursor-not-allowed disabled:hover:shadow-sm"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle 
                  className="opacity-25" 
                  cx="12" 
                  cy="12" 
                  r="10" 
                  stroke="currentColor" 
                  strokeWidth="4" 
                  fill="none"
                />
                <path 
                  className="opacity-75" 
                  fill="currentColor" 
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              검색 중...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              🔍 검색
            </span>
          )}
        </button>
      </div>
    </form>
  );
};

export default BillingSearchFilter;
