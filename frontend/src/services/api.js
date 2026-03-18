import axios from 'axios';

const apiBaseUrl =
  import.meta.env.VITE_API_URL ??
  (import.meta.env.MODE === 'production' ? '/api' : '');

const api = axios.create({
  baseURL: apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
});

// Order APIs
export const getOrders = (params) => api.get('/orders', { params });
export const createOrder = (data) => api.post('/orders', data);
export const updateOrder = (id, data) => api.put(`/orders/${id}`, data);
export const deleteOrder = (id) => api.delete(`/orders/${id}`);

// Dashboard Data API
export const getDashboardData = (filter = 'all') =>
  api.get('/dashboard-data', { params: { filter } });

export const getDashboardConfig = () => api.get('/dashboard-config');
export const saveDashboardConfig = (config) => api.post('/dashboard-config', config);

export default api;
