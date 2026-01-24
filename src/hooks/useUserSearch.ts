import { useState } from 'react';
import { searchUsers, forceSend } from '../services/api/userApi';
import type { UserSearchParams, UserSearchResult } from '../types/user.types';
import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../constants/messages';

interface UseUserSearchReturn {
  results: UserSearchResult[];
  isLoading: boolean;
  error: string | null;
  searchParams: UserSearchParams | null;
  handleSearch: (params: UserSearchParams) => Promise<void>;
  handleForceSend: (userId: string, targetMonth: string) => Promise<void>;
}

/**
 * 유저 검색 및 강제 발송 관리 훅
 */
const useUserSearch = (
  onSuccess?: (message: string) => void,
  onError?: (message: string) => void
): UseUserSearchReturn => {
  const [results, setResults] = useState<UserSearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useState<UserSearchParams | null>(null);

  /**
   * 유저 검색
   */
  const handleSearch = async (params: UserSearchParams) => {
    try {
      setIsLoading(true);
      setError(null);
      setSearchParams(params);

      const data = await searchUsers(params);
      setResults(data);
    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.SEARCH_FAILED;
      setError(errorMessage);
      onError?.(errorMessage);
      console.error('Search error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 강제 발송
   */
  const handleForceSend = async (userId: string, targetMonth: string) => {
    try {
      await forceSend(userId, targetMonth);
      
      // 성공 시 해당 유저의 상태를 SENDING으로 업데이트 (낙관적 UI)
      setResults((prev) =>
        prev.map((user) =>
          user.userId === userId
            ? { ...user, sendStatus: 'SENDING' }
            : user
        )
      );

      onSuccess?.(SUCCESS_MESSAGES.FORCE_SEND);
    } catch (err) {
      const error = err as Error;
      const errorMessage = error.message || ERROR_MESSAGES.SEND_FAILED;
      onError?.(errorMessage);
      throw error; // 상위에서 처리할 수 있도록 throw
    }
  };

  return {
    results,
    isLoading,
    error,
    searchParams,
    handleSearch,
    handleForceSend,
  };
};

export default useUserSearch;
