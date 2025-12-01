import apiClient from './apiClient';

export const sendTextMessageRequest = (payload) =>
  apiClient.post('/whatsapp/send-text', payload);

export const sendPdfMessageRequest = (payload) => {
  const formData = new FormData();
  payload.files.forEach((file) => formData.append('files', file));
  formData.append('phoneNumbers', JSON.stringify(payload.phoneNumbers));
  if (payload.caption) {
    formData.append('caption', payload.caption);
  }
  return apiClient.post('/whatsapp/send-pdf', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

export const getMessageLogsRequest = async (params) => {
  const { data } = await apiClient.get('/whatsapp/logs', { params });
  return data;
};

