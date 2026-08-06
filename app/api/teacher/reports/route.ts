import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const classSectionId = searchParams.get('classSectionId');

    if (!classSectionId) {
      return NextResponse.json({ success: false, message: 'Class Section ID required' }, { status: 400 });
    }

    const classSection = await prisma.classSection.findUnique({
      where: { id: classSectionId },
      include: {
        course: true,
        teacher: { include: { user: true } },
        enrollments: {
          include: {
            student: {
              include: {
                user: true,
                attendanceRecords: {
                  include: { session: true },
                },
              },
            },
          },
        },
        attendanceSessions: {
          orderBy: { date: 'asc' },
        },
      },
    });

    if (!classSection) {
      return NextResponse.json({ success: false, message: 'Class section not found' }, { status: 404 });
    }

    const totalSessions = classSection.attendanceSessions.length;

    const reportRows = classSection.enrollments.map((e) => {
      const student = e.student;
      const classRecords = student.attendanceRecords.filter(
        (r) => r.session.classSectionId === classSectionId
      );

      const presentCount = classRecords.filter((r) => r.status === 'PRESENT').length;
      const absentCount = classRecords.filter((r) => r.status === 'ABSENT').length;
      const leaveCount = classRecords.filter((r) => r.status === 'LEAVE').length;

      const percentage = totalSessions > 0 ? Math.round((presentCount / totalSessions) * 100) : 0;

      return {
        studentIdCode: student.studentIdCode,
        name: student.user.name,
        email: student.user.email,
        totalSessions,
        presentCount,
        absentCount,
        leaveCount,
        percentage: `${percentage}%`,
        status: percentage >= 75 ? 'Eligible' : 'Low Attendance',
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        classSection: {
          id: classSection.id,
          name: classSection.name,
          courseCode: classSection.course.code,
          courseName: classSection.course.name,
          teacherName: classSection.teacher.user.name,
          totalSessions,
        },
        reportRows,
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to generate attendance report' }, { status: 500 });
  }
}
