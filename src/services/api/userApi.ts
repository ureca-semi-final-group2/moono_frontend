import api from '../api';
import type { UserSearchParams, UserSearchResult } from '../../types/user.types';

/**
 * 유저 검색 API
 * @param params - 검색 파라미터 (keyword, targetMonth)
 * @returns 검색 결과 배열
 */
export const searchUsers = async (params: UserSearchParams): Promise<UserSearchResult[]> => {
  const response = await api.get<UserSearchResult[]>('/api/admin/users/search', {
    params,
  });
  return response.data;
};

/**
 * 강제 발송 API
 * @param userId - 유저 ID
 * @param targetMonth - 대상 월 (YYYY-MM)
 */
export const forceSend = async (userId: string, targetMonth: string): Promise<void> => {
  await api.post('/api/admin/billing/force-send', {
    userId,
    targetMonth,
  });
};
