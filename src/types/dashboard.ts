export interface DashboardMetrics {
  totalMembers: number;
  monthlyBillSent: number;
  smsConversion: number;
}

export interface DashboardMetricsResponse {
  status: 'success';
  data: DashboardMetrics;
}