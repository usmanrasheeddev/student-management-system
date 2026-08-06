import { z } from 'zod';

export const attendanceRecordItemSchema = z.object({
  studentId: z.string().min(1, 'Student ID required'),
  status: z.enum(['PRESENT', 'ABSENT', 'LEAVE']),
  remarks: z.string().optional(),
});

export const submitAttendanceSchema = z.object({
  classSectionId: z.string().min(1, 'Class section required'),
  date: z.string().min(1, 'Date required'),
  topic: z.string().optional(),
  records: z.array(attendanceRecordItemSchema).min(1, 'At least one student record required'),
});

export type SubmitAttendanceInput = z.infer<typeof submitAttendanceSchema>;

export const updateAttendanceRecordSchema = z.object({
  recordId: z.string().min(1, 'Record ID required'),
  status: z.enum(['PRESENT', 'ABSENT', 'LEAVE']),
  remarks: z.string().optional(),
});

export type UpdateAttendanceRecordInput = z.infer<typeof updateAttendanceRecordSchema>;
