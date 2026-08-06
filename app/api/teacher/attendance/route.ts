import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { submitAttendanceSchema } from '@/validation/attendance.schema';
import { AttendanceStatus } from '@prisma/client';

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    const roleHeader = request.headers.get('x-user-role');

    if (!userId || (roleHeader !== 'TEACHER' && roleHeader !== 'ADMIN')) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const validation = submitAttendanceSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ success: false, message: validation.error.errors[0]?.message }, { status: 400 });
    }

    const { classSectionId, date, topic, records } = validation.data;
    const sessionDate = new Date(date);

    // FR-027: Prevent duplicate attendance marking for same class section on same date
    const startOfDay = new Date(sessionDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(sessionDate);
    endOfDay.setHours(23, 59, 59, 999);

    const existingSession = await prisma.attendanceSession.findFirst({
      where: {
        classSectionId,
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });

    if (existingSession) {
      return NextResponse.json({
        success: false,
        message: 'Attendance has already been marked for this class on the selected date. Please update the existing session if changes are needed.',
      }, { status: 400 });
    }

    // Create Session & Records transactionally
    const session = await prisma.attendanceSession.create({
      data: {
        classSectionId,
        date: sessionDate,
        topic,
        createdById: userId,
        records: {
          create: records.map((r) => ({
            studentId: r.studentId,
            status: r.status as AttendanceStatus,
            remarks: r.remarks,
          })),
        },
      },
      include: {
        records: true,
      },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'MARK_ATTENDANCE_SESSION',
        details: `Attendance marked for ${records.length} students in session ${session.id}`,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Attendance recorded successfully',
      data: { session },
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'Failed to submit attendance' }, { status: 500 });
  }
}
