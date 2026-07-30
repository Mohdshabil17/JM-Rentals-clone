import api from './api';

export const getPartners = (category) =>
  api.get('/partners/', { params: category ? { category } : {} }).then((r) => r.data);
export const createPartner = (payload) => api.post('/partners/', payload).then((r) => r.data);
export const updatePartner = (id, payload) => api.put(`/partners/${id}`, payload).then((r) => r.data);
export const deletePartner = (id) => api.delete(`/partners/${id}`);
