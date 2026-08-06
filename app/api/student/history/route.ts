import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    const roleHeader = request.headers.get('x-user-role');

    if (!userId || (roleHeader !== 'STUDENT' && roleHeader !== 'ADMIN')) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const student = await prisma.student.findUnique({ where: { userId } });
    if (!student) {
      return NextResponse.json({ success: false, message: 'Student profile not found' }, { status: 404 });
    }

    const records = await prisma.attendanceRecord.findMany({
      where: { studentId: student.id },
      include: {
        session: {
          include: {
            classSection: {
              include: { course: true, teacher: { include: { user: true } } },
            },
          },
        },
      },
      orderBy: { session: { date: 'desc' } },
    });

    return NextResponse.json({ success: true, data: { records } });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch attendance history' }, { status: 500 });
  }
}
