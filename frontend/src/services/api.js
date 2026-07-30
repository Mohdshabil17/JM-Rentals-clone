import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1',
});

// Attach the auth token (if present) to every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('jm_access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// On a 401, clear the stale token so the UI can redirect to login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('jm_access_token');
    }
    return Promise.reject(error);
  }
);

export default api;
