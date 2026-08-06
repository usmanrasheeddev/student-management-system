import axios from 'axios';
import {
  CreateTeacherInput,
  CreateStudentInput,
  CreateCourseInput,
  CreateClassSectionInput,
  EnrollStudentInput,
} from '@/validation/admin.schema';

export const adminService = {
  // Teachers
  async getTeachers() {
    const res = await axios.get('/api/admin/teachers');
    return res.data;
  },
  async createTeacher(data: CreateTeacherInput) {
    const res = await axios.post('/api/admin/teachers', data);
    return res.data;
  },
  async deleteTeacher(id: string) {
    const res = await axios.delete(`/api/admin/teachers/${id}`);
    return res.data;
  },

  // Students
  async getStudents() {
    const res = await axios.get('/api/admin/students');
    return res.data;
  },
  async createStudent(data: CreateStudentInput) {
    const res = await axios.post('/api/admin/students', data);
    return res.data;
  },
  async deleteStudent(id: string) {
    const res = await axios.delete(`/api/admin/students/${id}`);
    return res.data;
  },

  // Courses
  async getCourses() {
    const res = await axios.get('/api/admin/courses');
    return res.data;
  },
  async createCourse(data: CreateCourseInput) {
    const res = await axios.post('/api/admin/courses', data);
    return res.data;
  },
  async deleteCourse(id: string) {
    const res = await axios.delete(`/api/admin/courses/${id}`);
    return res.data;
  },

  // Classes
  async getClasses() {
    const res = await axios.get('/api/admin/classes');
    return res.data;
  },
  async createClass(data: CreateClassSectionInput) {
    const res = await axios.post('/api/admin/classes', data);
    return res.data;
  },
  async deleteClass(id: string) {
    const res = await axios.delete(`/api/admin/classes/${id}`);
    return res.data;
  },

  // Enrollments
  async getEnrollments() {
    const res = await axios.get('/api/admin/enrollments');
    return res.data;
  },
  async enrollStudent(data: EnrollStudentInput) {
    const res = await axios.post('/api/admin/enrollments', data);
    return res.data;
  },
  async deleteEnrollment(id: string) {
    const res = await axios.delete(`/api/admin/enrollments/${id}`);
    return res.data;
  },

  // Users & Password Reset / Deactivation
  async getUsers() {
    const res = await axios.get('/api/admin/users');
    return res.data;
  },
  async resetPassword(userId: string, newPassword: string) {
    const res = await axios.post(`/api/admin/users/${userId}/reset-password`, { newPassword });
    return res.data;
  },
  async updateUserStatus(userId: string, status: 'ACTIVE' | 'INACTIVE') {
    const res = await axios.patch(`/api/admin/users/${userId}/status`, { status });
    return res.data;
  },
  async getStats() {
    const res = await axios.get('/api/admin/stats');
    return res.data;
  },
};
