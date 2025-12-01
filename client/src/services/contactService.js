import apiClient from './apiClient';

export const uploadContactsRequest = async (payload) => {
  const formData = new FormData();
  if (payload.file) {
    formData.append('file', payload.file);
  }
  if (payload.contacts?.length) {
    formData.append('contacts', JSON.stringify(payload.contacts));
  }
  return apiClient.post('/contacts/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

export const getContactsRequest = async (params) => {
  const { data } = await apiClient.get('/contacts', { params });
  return data;
};

export const updateTagsRequest = (id, tags) =>
  apiClient.put(`/contacts/${id}/tags`, { tags });

export const updateFollowUpRequest = (id, payload) =>
  apiClient.put(`/contacts/${id}/followup`, payload);

