import axios from 'axios';
import { UserProfileUpdateInput } from '@/validation/auth.schema';

export const studentService = {
  async getAttendanceSummary() {
    const res = await axios.get('/api/student/attendance');
    return res.data;
  },

  async getAttendanceHistory() {
    const res = await axios.get('/api/student/history');
    return res.data;
  },

  async updateProfile(data: UserProfileUpdateInput) {
    const res = await axios.put('/api/student/profile', data);
    return res.data;
  },
};
