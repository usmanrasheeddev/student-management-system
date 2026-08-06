import axios from 'axios';
import { LoginInput } from '@/validation/auth.schema';
import { ApiResponse } from '@/types';

export const authService = {
  async login(data: LoginInput): Promise<ApiResponse> {
    const res = await axios.post('/api/auth/login', data);
    return res.data;
  },

  async logout(): Promise<ApiResponse> {
    const res = await axios.post('/api/auth/logout');
    return res.data;
  },

  async getCurrentUser(): Promise<ApiResponse> {
    const res = await axios.get('/api/auth/me');
    return res.data;
  },
};
