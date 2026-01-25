/** 발송일별 회원 분포 */
export interface MemberDistribution {
  day15: number;
  day21: number;
}

/** 발송 상태별 분포 */
export interface SendStatusDistribution {
  completed: number;
  failed: number;
  sendPending: number;
  inQuietHour: number;
}

/** 대시보드 메트릭 */
export interface DashboardMetrics {
  totalMembers: number;
  monthlyBillSent: number;
  smsConversion: number;
  memberDistribution: MemberDistribution;
  sendStatusDistribution: SendStatusDistribution;
}

export interface DashboardMetricsResponse {
  status: 'success';
  data: DashboardMetrics;
}