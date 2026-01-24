import api from '../api';
import type { FailLogResponse, BatchSmsResponse } from '../../types/failure';

/**
 * 이메일 발송 실패 내역 조회 API
 * 
 * @param page - 페이지 번호 (0부터 시작)
 * @param size - 페이지당 항목 수 (기본값: 20)
 * @returns 실패 내역 목록과 전체 개수
 * 
 * **설명:**
 * - GET /api/v1/emailFailLogs?page=0&size=20
 * - PENDING 상태의 실패 내역을 페이지네이션하여 조회
 * - 전화번호는 마스킹된 상태로 반환됨 (***-****-5678)
 */
export const getFailLogs = async (
  page: number = 0,
  size: number = 20
): Promise<FailLogResponse> => {
  const response = await api.get<FailLogResponse>('/api/v1/emailFailLogs', {
    params: { page, size },
  });
  return response.data;
};

/**
 * SMS 일괄 발송 API
 * 
 * @returns 발송 결과 (성공 수, 실패 수, 전체 처리 수)
 * 
 * **설명:**
 * - POST /api/v1/emailFailLogs/batch-sms
 * - 현재 PENDING 상태인 모든 실패 내역에 SMS를 일괄 발송
 * - 발송 후 상태가 SUCCESS로 변경되어 목록에서 사라짐
 * - 항상 성공 처리됨 (failedCount는 통상 0)
 * 
 * **주의사항:**
 * - Request Body는 비어있음 (빈 객체 전송)
 * - 발송 후 목록을 다시 조회해야 UI 갱신 가능
 * - 대량 발송 시 시간이 오래 걸릴 수 있음 (timeout 5분 설정)
 */
export const sendBatchSms = async (): Promise<BatchSmsResponse> => {
  const response = await api.post<BatchSmsResponse>(
    '/api/v1/emailFailLogs/batch-sms',
    {}, // 빈 Body 전송 (API 명세상 Request Body 없음)
    {
      timeout: 300000, // 5분 (대량 발송 대비)
    }
  );
  return response.data;
};
