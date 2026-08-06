import axios from 'axios';
import { SubmitAttendanceInput } from '@/validation/attendance.schema';

export const teacherService = {
  async getAssignedClasses() {
    const res = await axios.get('/api/teacher/classes');
    return res.data;
  },

  async getClassStudents(classSectionId: string) {
    const res = await axios.get(`/api/teacher/classes/${classSectionId}/students`);
    return res.data;
  },

  async submitAttendance(data: SubmitAttendanceInput) {
    const res = await axios.post('/api/teacher/attendance', data);
    return res.data;
  },

  async getAttendanceSession(sessionId: string) {
    const res = await axios.get(`/api/teacher/attendance/${sessionId}`);
    return res.data;
  },

  async updateAttendance(sessionId: string, data: { topic?: string; records: any[] }) {
    const res = await axios.put(`/api/teacher/attendance/${sessionId}`, data);
    return res.data;
  },

  async searchStudents(query: string) {
    const res = await axios.get(`/api/teacher/students/search?q=${encodeURIComponent(query)}`);
    return res.data;
  },

  async getAttendanceReport(classSectionId: string) {
    const res = await axios.get(`/api/teacher/reports?classSectionId=${classSectionId}`);
    return res.data;
  },
};
