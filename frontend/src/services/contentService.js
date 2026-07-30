import api from './api';

export const getSiteContent = (section) =>
  api.get('/content/', { params: section ? { section } : {} }).then((r) => r.data);
export const upsertSiteContent = (payload) => api.put('/content/', payload).then((r) => r.data);
