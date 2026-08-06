import axios from 'axios';
import { ApiResponse } from '@/types';

export const userService = {
  async getProfile(): Promise<ApiResponse> {
    const res = await axios.get('/api/auth/me');
    return res.data;
  },
};
