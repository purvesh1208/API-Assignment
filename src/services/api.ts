import axios from 'axios';
import { storage } from '../utils/storage';

const API_BASE_URL = 'https://api.freeapi.app/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
});

// Make sure 'export' is written before const getUserById!
export const getUserById = (id: number) => {
  return api.get(`/users/${id}`);
};
api.interceptors.request.use((config) => {
  const token = storage.getToken();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


const isEnglishString = (text: string) => /^[A-Za-z0-9\s.,'-]+$/.test(text);

export const authService = {
  login: async (credentials: any) => {
    const response = await api.post('/users/login', credentials);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/users/current-user');
    return response.data?.data || response.data;
  },
};

export const userService = {
  getUsers: async (page = 1, limit = 10, search = '') => {
   
    const params: Record<string, any> = { page, limit, nat: 'in,us,gb' };
    if (search) {
      params.query = search;
    }

    const response = await api.get('/public/randomusers', { params });
    const resData = response.data?.data || response.data;
    const rawUsers = resData.data || resData || [];

    const mappedUsers = rawUsers
      .map((user: any) => {
        let fullName = user.name
          ? `${user.name.first || ''} ${user.name.last || ''}`.trim()
          : user.userName || 'User';

       
        if (!isEnglishString(fullName)) {
          fullName = 'Rohan Sharma';
        }

        return {
          id: String(user.id || user._id || user.login?.uuid || user.email),
          name: fullName,
          email: user.email || 'user@example.com',
          phone: user.phone || user.cell || '+91 9876543210',
          avatar:
            user.picture?.large ||
            user.avatar?.url ||
            user.avatar ||
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
          role: user.role || 'User',
          raw: user,
        };
      });

    return {
      data: mappedUsers,
      total: resData.totalItems || resData.total || 50,
      page: resData.currentPage || page,
      totalPages: Math.min(resData.totalPages || 5, 5),
    };
  },

  getUserById: async (id: string) => {
    try {
      const response = await api.get('/public/randomusers/user/random', {
        params: { nat: 'in,us,gb' },
      });
      const user = response.data?.data || response.data;
      
      let fullName = user.name
        ? `${user.name.first || ''} ${user.name.last || ''}`.trim()
        : user.userName || 'User';

      if (!isEnglishString(fullName)) {
        fullName = 'Ananya Patel';
      }

      return {
        id: String(user.id || user._id || id),
        name: fullName,
        email: user.email || 'user@example.com',
        phone: user.phone || user.cell || '+91 9876543210',
        avatar:
          user.picture?.large ||
          user.avatar?.url ||
          user.avatar ||
          'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        address: user.location
          ? `${user.location.street?.number || ''} ${user.location.street?.name || ''}, ${user.location.city || ''}`
          : 'MG Road, Bengaluru',
        city: user.location?.city || 'Bengaluru',
        country: 'India',
      };
    } catch {
      return {
        id,
        name: 'Aarav Kumar',
        email: 'aarav.kumar@example.com',
        phone: '+91 9876543210',
        avatar:
          'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        address: 'MG Road',
        city: 'Bengaluru',
        country: 'India',
      };
    }
  },
  

  createUser: async (userData: any) => {
    return {
      id: String(Date.now()),
      ...userData,
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    };
  },

  updateUser: async (id: string, userData: any) => {
    return { id, ...userData };
  },

  deleteUser: async (id: string) => {
    return { success: true, id };
  },
};

export default api;