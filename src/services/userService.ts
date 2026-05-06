// ============================================
// USER SERVICE
// ============================================

import api from './api';
import type { User, UsersApiResponse, UsersQueryParams } from '../types';

const ENDPOINT = '/users';

export const userService = {
  getUsers: async (params: UsersQueryParams = {}): Promise<UsersApiResponse> => {
    const { limit = 10, skip = 0, search = '' } = params;

    if (search) {
      const response = await api.get<UsersApiResponse>(`${ENDPOINT}/search`, {
        params: { q: search, limit, skip },
      });
      return response.data;
    }

    const response = await api.get<UsersApiResponse>(ENDPOINT, {
      params: { limit, skip },
    });
    return response.data;
  },

  getUser: async (id: number): Promise<User> => {
    const response = await api.get<User>(`${ENDPOINT}/${id}`);
    return response.data;
  },

  createUser: async (data: Partial<User>): Promise<User> => {
    const response = await api.post<User>(`${ENDPOINT}/add`, data);
    return response.data;
  },

  updateUser: async (id: number, data: Partial<User>): Promise<User> => {
    const response = await api.put<User>(`${ENDPOINT}/${id}`, data);
    return response.data;
  },

  deleteUser: async (id: number): Promise<User> => {
    const response = await api.delete<User>(`${ENDPOINT}/${id}`);
    return response.data;
  },
};