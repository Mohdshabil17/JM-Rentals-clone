import api from './api';

export const submitContactForm = (payload) => api.post('/contact/', payload).then((r) => r.data);
export const getContactMessages = (params = {}) => api.get('/contact/', { params }).then((r) => r.data);
export const markMessageRead = (id) => api.patch(`/contact/${id}/read`).then((r) => r.data);
export const deleteMessage = (id) => api.delete(`/contact/${id}`);
