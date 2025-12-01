import apiClient from './apiClient';

export const loginRequest = async (credentials) => {
  const { data } = await apiClient.post('/auth/login', credentials);
  return data;
};

