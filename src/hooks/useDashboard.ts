import { useState, useEffect } from 'react';
import { getDashboardData, type DashboardData } from '../services/api/dashboardApi';
import { ERROR_MESSAGES } from '../constants/messages';

interface UseDashboardReturn {
  data: DashboardData | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

const useDashboard = (): UseDashboardReturn => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await getDashboardData();
      setData(result);
    } catch (err) {
      const error = err as Error;
      console.error('Dashboard fetch error:', error);
      setError(error.message || ERROR_MESSAGES.FETCH_FAILED);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    data,
    isLoading,
    error,
    refetch: fetchData,
  };
};

export default useDashboard;
