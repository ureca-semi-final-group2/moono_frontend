import api from '../api';
import {
  EmailFailLogParams,
  EmailFailLogResponse,
  EmailFailLogItem,
} from '../../types/emailFailLog.types';

/**
 * 이메일 실패 로그 목록 조회 (페이징)
 * @param params - 조회 파라미터 (targetMonth, page, size)
 * @returns 페이징된 실패 로그 목록
 */
export const getFailures = async (
  params: EmailFailLogParams
): Promise<EmailFailLogResponse> => {
  const response = await api.get<EmailFailLogResponse>('/api/emailFailLogs', {
    params,
  });
  
  // 총 페이지 수 계산
  const totalPages = Math.ceil(response.data.total / params.size);
  
  return {
    ...response.data,
    totalPages,
  };
};

/**
 * 개별 SMS 발송
 * @param id - 이메일 실패 로그 ID
 */
export const sendSms = async (id: number): Promise<void> => {
  await api.post(`/api/emailFailLogs/${id}`);
};

/**
 * 전체 SMS 일괄 발송
 * @param targetMonth - 대상 월 (YYYY-MM) (선택사항)
 * @returns 발송된 건수
 */
export const sendBulkSms = async (targetMonth?: string): Promise<{ count: number }> => {
  const response = await api.post<{ count: number }>('/api/emailFailLogs/bulk', {
    targetMonth,
  });
  return response.data;
};
