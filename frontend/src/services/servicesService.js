import api from './api';

export const getServices = () => api.get('/services/').then((r) => r.data);
export const getServiceBySlug = (slug) => api.get(`/services/${slug}`).then((r) => r.data);
export const createService = (payload) => api.post('/services/', payload).then((r) => r.data);
export const updateService = (id, payload) => api.put(`/services/${id}`, payload).then((r) => r.data);
export const deleteService = (id) => api.delete(`/services/${id}`);
