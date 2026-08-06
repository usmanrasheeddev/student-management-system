import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    const roleHeader = request.headers.get('x-user-role');

    if (!userId || (roleHeader !== 'STUDENT' && roleHeader !== 'ADMIN')) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const student = await prisma.student.findUnique({
      where: { userId },
      include: {
        user: true,
        enrollments: {
          include: {
            classSection: {
              include: {
                course: true,
                teacher: { include: { user: true } },
                attendanceSessions: true,
              },
            },
          },
        },
        attendanceRecords: {
          include: {
            session: {
              include: {
                classSection: {
                  include: { course: true },
                },
              },
            },
          },
        },
      },
    });

    if (!student) {
      return NextResponse.json({ success: false, message: 'Student profile not found' }, { status: 404 });
    }

    // Automatic Percentage Calculation Engine per Course/Class
    const courseSummaries = student.enrollments.map((e) => {
      const classSection = e.classSection;
      const totalSessions = classSection.attendanceSessions.length;

      const recordsForClass = student.attendanceRecords.filter(
        (r) => r.session.classSectionId === classSection.id
      );

      const present = recordsForClass.filter((r) => r.status === 'PRESENT').length;
      const absent = recordsForClass.filter((r) => r.status === 'ABSENT').length;
      const leave = recordsForClass.filter((r) => r.status === 'LEAVE').length;

      const percentage = totalSessions > 0 ? Math.round((present / totalSessions) * 100) : 100;

      return {
        classSectionId: classSection.id,
        className: classSection.name,
        courseCode: classSection.course.code,
        courseName: classSection.course.name,
        teacherName: classSection.teacher.user.name,
        creditHours: classSection.course.creditHours,
        totalSessions,
        present,
        absent,
        leave,
        percentage,
        isEligible: percentage >= 75,
      };
    });

    const totalAllSessions = courseSummaries.reduce((sum, c) => sum + c.totalSessions, 0);
    const totalAllPresent = courseSummaries.reduce((sum, c) => sum + c.present, 0);
    const overallPercentage = totalAllSessions > 0 ? Math.round((totalAllPresent / totalAllSessions) * 100) : 100;

    return NextResponse.json({
      success: true,
      data: {
        student: {
          id: student.id,
          name: student.user.name,
          email: student.user.email,
          studentIdCode: student.studentIdCode,
          department: student.department,
          semester: student.semester,
          avatarUrl: student.user.avatarUrl,
        },
        overallPercentage,
        courseSummaries,
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch student attendance summary' }, { status: 500 });
  }
}
