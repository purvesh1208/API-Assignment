import axios from 'axios';
import { storage } from '../utils/storage';


const API_BASE_URL = 'https://api.freeapi.app/api/v1'; 

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = storage.getToken();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: async (credentials: any) => {
    const response = await api.post('/users/login', credentials);
    return response.data;
  },
  getCurrentUser: async () => {
    const response = await api.get('/users/current-user');
    return response.data;
  },
};

export const userService = {
  getUsers: async (page: number, limit: number, search: string) => {
    const response = await api.get('/users', {
      params: { page, limit, q: search },
    });
    return response.data;
  },
  getUserById: async (id: string) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },
  createUser: async (userData: any) => {
    const response = await api.post('/users', userData);
    return response.data;
  },
  updateUser: async (id: string, userData: any) => {
    const response = await api.put(`/users/${id}`, userData);
    return response.data;
  },
  deleteUser: async (id: string) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },
};

export default api;