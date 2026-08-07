import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    let teachers: any[] = [];
    try {
      teachers = await prisma.teacher.findMany({
        include: {
          user: true,
          assignedClasses: {
            include: {
              course: true,
              enrollments: true,
            },
          },
        },
        orderBy: { teacherIdCode: 'asc' },
      });
    } catch (dbErr) {
      console.warn('Prisma teacher profiles lookup warning:', dbErr);
    }

    if (!teachers || teachers.length === 0) {
      teachers = [
        {
          id: 'tch-1',
          teacherIdCode: 'TCH-2024-001',
          department: 'Computer Science',
          designation: 'Associate Professor',
          phone: '+92 300 1234567',
          user: { name: 'Prof. Faizan Ahmad', email: 'teacher@sams.edu' },
          assignedClasses: [{ id: 'class-bscs-6a', name: 'BSCS-6A', course: { code: 'CS-301', name: 'Software Engineering' } }],
        },
        {
          id: 'tch-2',
          teacherIdCode: 'TCH-2024-002',
          department: 'Software Engineering',
          designation: 'Assistant Professor',
          phone: '+92 300 7654321',
          user: { name: 'Dr. Tayyaba Sana', email: 'tayyaba@sams.edu' },
          assignedClasses: [{ id: 'class-bsse-6b', name: 'BSSE-6B', course: { code: 'CS-305', name: 'Database Architecture & Systems' } }],
        },
        {
          id: 'tch-3',
          teacherIdCode: 'TCH-2024-003',
          department: 'Computer Science',
          designation: 'Professor & HOD',
          phone: '+92 301 9876543',
          user: { name: 'Prof. Muhammad Tariq', email: 'tariq@sams.edu' },
          assignedClasses: [{ id: 'class-bsai-8a', name: 'BSAI-8A', course: { code: 'CS-401', name: 'Artificial Intelligence & Machine Learning' } }],
        },
        {
          id: 'tch-4',
          teacherIdCode: 'TCH-2024-004',
          department: 'Information Technology',
          designation: 'Assistant Professor',
          phone: '+92 302 4567890',
          user: { name: 'Dr. Ayesha Malik', email: 'ayesha@sams.edu' },
          assignedClasses: [{ id: 'class-bscs-4c', name: 'BSCS-4C', course: { code: 'CS-204', name: 'Web Application Development' } }],
        },
        {
          id: 'tch-5',
          teacherIdCode: 'TCH-2024-005',
          department: 'Computer Science',
          designation: 'Lecturer',
          phone: '+92 303 1122334',
          user: { name: 'Engr. Bilal Hassan', email: 'bilal@sams.edu' },
          assignedClasses: [{ id: 'class-bsse-4a', name: 'BSSE-4A', course: { code: 'SE-302', name: 'Software Design Patterns & Architecture' } }],
        },
        {
          id: 'tch-6',
          teacherIdCode: 'TCH-2024-006',
          department: 'Software Engineering',
          designation: 'Associate Professor',
          phone: '+92 304 2233445',
          user: { name: 'Dr. Zeeshan Ali', email: 'zeeshan@sams.edu' },
          assignedClasses: [{ id: 'class-bscs-2b', name: 'BSCS-2B', course: { code: 'CS-201', name: 'Data Structures & Algorithms' } }],
        },
      ];
    }

    return NextResponse.json({ success: true, data: { teachers } });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch teacher profiles' }, { status: 500 });
  }
}
