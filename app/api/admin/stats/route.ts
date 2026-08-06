import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const totalTeachers = await prisma.teacher.count();
    const totalStudents = await prisma.student.count();
    const totalCourses = await prisma.course.count();
    const totalClasses = await prisma.classSection.count();
    const totalSessions = await prisma.attendanceSession.count();
    const totalRecords = await prisma.attendanceRecord.count();
    const presentRecords = await prisma.attendanceRecord.count({ where: { status: 'PRESENT' } });

    const avgAttendance = totalRecords > 0 ? Math.round((presentRecords / totalRecords) * 100) : 100;

    return NextResponse.json({
      success: true,
      data: {
        totalTeachers,
        totalStudents,
        totalCourses,
        totalClasses,
        totalSessions,
        totalRecords,
        avgAttendance,
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch statistics' }, { status: 500 });
  }
}
