import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { AttendanceStatus } from '@prisma/client';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await prisma.attendanceSession.findUnique({
      where: { id },
      include: {
        classSection: {
          include: { course: true, teacher: { include: { user: true } } },
        },
        records: {
          include: {
            student: {
              include: { user: true },
            },
          },
        },
      },
    });

    if (!session) {
      return NextResponse.json({ success: false, message: 'Attendance session not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: { session } });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch attendance session' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const userId = request.headers.get('x-user-id');
    const roleHeader = request.headers.get('x-user-role');

    if (!userId || (roleHeader !== 'TEACHER' && roleHeader !== 'ADMIN')) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const { records, topic } = body;

    if (topic !== undefined) {
      await prisma.attendanceSession.update({
        where: { id },
        data: { topic },
      });
    }

    if (Array.isArray(records)) {
      for (const r of records) {
        await prisma.attendanceRecord.upsert({
          where: {
            attendanceSessionId_studentId: {
              attendanceSessionId: id,
              studentId: r.studentId,
            },
          },
          update: {
            status: r.status as AttendanceStatus,
            remarks: r.remarks,
          },
          create: {
            attendanceSessionId: id,
            studentId: r.studentId,
            status: r.status as AttendanceStatus,
            remarks: r.remarks,
          },
        });
      }
    }

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'UPDATE_ATTENDANCE_SESSION',
        details: `Attendance session ${id} updated`,
      },
    });

    return NextResponse.json({ success: true, message: 'Attendance records updated successfully' });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'Failed to update attendance' }, { status: 500 });
  }
}
