import api from '../api';
import type { DashboardStats } from '../../types/common.types';
import type { SendStatus } from '../../types/user.types';

// 대시보드 통계 조회
export const getDashboardStats = async (): Promise<DashboardStats> => {
  const response = await api.get<DashboardStats>('/api/admin/dashboard/stats');
  return response.data;
};

// 최근 발송 내역 조회
export interface RecentActivity {
  id: number;
  userName: string;
  phoneNumber: string;
  sendStatus: SendStatus;
  timestamp: string;
}

export const getRecentActivities = async (limit: number = 10): Promise<RecentActivity[]> => {
  const response = await api.get<RecentActivity[]>('/api/admin/dashboard/recent-activities', {
    params: { limit },
  });
  return response.data;
};

// 대시보드 전체 데이터 조회 (통계 + 최근 내역)
export interface DashboardData {
  stats: DashboardStats;
  recentActivities: RecentActivity[];
}

export const getDashboardData = async (): Promise<DashboardData> => {
  const [stats, recentActivities] = await Promise.all([
    getDashboardStats(),
    getRecentActivities(10),
  ]);

  return {
    stats,
    recentActivities,
  };
};
