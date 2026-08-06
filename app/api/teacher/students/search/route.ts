import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';

    if (!query.trim()) {
      return NextResponse.json({ success: true, data: { students: [] } });
    }

    const students = await prisma.student.findMany({
      where: {
        OR: [
          { studentIdCode: { contains: query } },
          { user: { name: { contains: query } } },
          { user: { email: { contains: query } } },
          { department: { contains: query } },
        ],
      },
      include: {
        user: { select: { name: true, email: true, status: true, avatarUrl: true } },
        enrollments: {
          include: { classSection: { include: { course: true } } },
        },
        attendanceRecords: {
          include: { session: { include: { classSection: true } } },
        },
      },
    });

    return NextResponse.json({ success: true, data: { students } });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to search students' }, { status: 500 });
  }
}
