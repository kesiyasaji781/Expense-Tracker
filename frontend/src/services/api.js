import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
});

/** Fire-and-forget ping to wake a sleeping backend without blocking the UI. */
export const warmUpBackend = () => {
  const rootUrl = API_BASE_URL.replace(/\/api\/?$/, '/');
  fetch(rootUrl, { method: 'GET' }).catch(() => {});
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
