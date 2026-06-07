import axios from 'axios';
import Cookies from 'js-cookie';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL + '/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = Cookies.get('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== 'undefined') {
      Cookies.remove('token');
      Cookies.remove('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
  me:       ()     => api.get('/auth/me'),
};

export const reportsAPI = {
  getAll:       (params)   => api.get('/reports', { params }),
  getOne:       (id)       => api.get(`/reports/${id}`),
  create:       (data)     => api.post('/reports', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  updateStatus: (id, data) => api.patch(`/reports/${id}/status`, data),
  remove:       (id)       => api.delete(`/reports/${id}`),
};

export const categoriesAPI = {
  getAll: ()         => api.get('/categories'),
  create: (data)     => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  remove: (id)       => api.delete(`/categories/${id}`),
};

export const commentsAPI = {
  create: (data) => api.post('/comments', data),
  remove: (id)   => api.delete(`/comments/${id}`),
};

export const usersAPI = {
  getAll: (params)   => api.get('/users', { params }),
  update: (id, data) => api.put(`/users/${id}`, data),
  remove: (id)       => api.delete(`/users/${id}`),
};

export const notificationsAPI = {
  getAll:      () => api.get('/notifications'),
  markAllRead: () => api.patch('/notifications/read-all'),
  markOneRead: (id) => api.patch(`/notifications/${id}/read`),
};

export default api;