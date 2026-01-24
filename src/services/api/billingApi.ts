import api from '../api';
import type { BillingDetailResponse } from '../../types/billing.types';

/**
 * 청구서 상세 조회 API
 * @param billingId - 청구서 ID
 * @returns 청구서 상세 정보 (HTML 포함)
 */
export const getBillingDetail = async (billingId: number): Promise<BillingDetailResponse> => {
  const response = await api.get<BillingDetailResponse>(`/api/admin/billing/${billingId}/detail`);
  return response.data;
};
