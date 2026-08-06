import { z } from 'zod';

export const createTeacherSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  teacherIdCode: z.string().min(2, 'Teacher ID Code is required (e.g. TCH-2024-001)'),
  department: z.string().min(2, 'Department is required'),
  designation: z.string().min(2, 'Designation is required'),
  phone: z.string().optional(),
});

export type CreateTeacherInput = z.infer<typeof createTeacherSchema>;

export const createStudentSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  studentIdCode: z.string().min(2, 'Student ID Code is required (e.g. STU-2024-001)'),
  department: z.string().min(2, 'Department is required'),
  semester: z.coerce.number().min(1, 'Semester must be between 1 and 12').max(12),
  phone: z.string().optional(),
  address: z.string().optional(),
  parentName: z.string().optional(),
  parentPhone: z.string().optional(),
});

export type CreateStudentInput = z.infer<typeof createStudentSchema>;

export const createCourseSchema = z.object({
  code: z.string().min(2, 'Course Code is required (e.g. CS-301)'),
  name: z.string().min(2, 'Course Name is required'),
  description: z.string().optional(),
  creditHours: z.coerce.number().min(1).max(6),
  department: z.string().min(2, 'Department is required'),
});

export type CreateCourseInput = z.infer<typeof createCourseSchema>;

export const createClassSectionSchema = z.object({
  name: z.string().min(2, 'Class Section Name is required (e.g. BSCS-6A)'),
  courseId: z.string().min(1, 'Course is required'),
  teacherId: z.string().min(1, 'Assigned Teacher is required'),
  academicYear: z.string().min(4, 'Academic Year is required (e.g. 2025-2026)'),
  semester: z.coerce.number().min(1).max(12),
});

export type CreateClassSectionInput = z.infer<typeof createClassSectionSchema>;

export const enrollStudentSchema = z.object({
  studentId: z.string().min(1, 'Student selection is required'),
  classSectionId: z.string().min(1, 'Class section selection is required'),
});

export type EnrollStudentInput = z.infer<typeof enrollStudentSchema>;

export const resetPasswordSchema = z.object({
  userId: z.string().min(1, 'User ID is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
