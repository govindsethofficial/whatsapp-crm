import apiClient from './apiClient';

export const fetchDashboardStats = async () => {
  const { data } = await apiClient.get('/dashboard/stats');
  return data;
};

