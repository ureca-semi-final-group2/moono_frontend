import { useState } from 'react';
import { Search } from 'lucide-react';
import Button from '../common/Button';
import { UserSearchParams } from '../../types/user.types';

interface SearchBarProps {
  onSearch: (params: UserSearchParams) => void;
  isLoading?: boolean;
}

/**
 * 유저 검색 바 컴포넌트
 * - 키워드 입력 (이름 또는 전화번호)
 * - 대상 월 선택 (YYYY-MM)
 * - 검색 버튼
 */
const SearchBar = ({ onSearch, isLoading = false }: SearchBarProps) => {
  const [keyword, setKeyword] = useState('');
  const [targetMonth, setTargetMonth] = useState(() => {
    // 기본값: 현재 월
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!keyword.trim()) {
      alert('검색어를 입력해주세요.');
      return;
    }

    onSearch({
      keyword: keyword.trim(),
      targetMonth,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 검색어 입력 */}
          <div className="md:col-span-2">
            <label htmlFor="keyword" className="block text-sm font-medium text-dark-gray mb-2">
              검색어
            </label>
            <input
              id="keyword"
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="이름 또는 전화번호 입력"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-uplus-pink focus:border-transparent"
              disabled={isLoading}
            />
          </div>

          {/* 대상 월 선택 */}
          <div>
            <label htmlFor="targetMonth" className="block text-sm font-medium text-dark-gray mb-2">
              대상 월
            </label>
            <input
              id="targetMonth"
              type="month"
              value={targetMonth}
              onChange={(e) => setTargetMonth(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-uplus-pink focus:border-transparent"
              disabled={isLoading}
            />
          </div>
        </div>

        {/* 검색 버튼 */}
        <div className="flex justify-end">
          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isLoading}
            className="min-w-[120px]"
          >
            <Search className="w-4 h-4" />
            검색
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
