/** 발송일별 회원 분포 */

export interface MonthlyTrend {
  month: string;    // 예: "2025-11", "2025-12"
  success: number;  // 성공 건수
  fail: number;     // 실패 건수
}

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
  // ✅ 최근 6개월 추이 데이터를 위해 추가됨
  monthlyTrends: MonthlyTrend[];
  
}

export interface DashboardMetricsResponse {
  status: 'success';
  data: DashboardMetrics;
}