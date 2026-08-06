import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    const roleHeader = request.headers.get('x-user-role');

    if (!userId || (roleHeader !== 'PARENT' && roleHeader !== 'ADMIN')) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const parentUser = await prisma.user.findUnique({ where: { id: userId } });
    if (!parentUser) {
      return NextResponse.json({ success: false, message: 'Parent not found' }, { status: 404 });
    }

    // Find children linked by parent name or phone matching
    const students = await prisma.student.findMany({
      where: {
        OR: [
          { parentName: { contains: parentUser.name } },
          { user: { email: { contains: parentUser.email.split('@')[0] } } },
        ],
      },
      include: {
        user: true,
        attendanceRecords: {
          include: {
            session: {
              include: { classSection: { include: { course: true } } },
            },
          },
        },
      },
    });

    return NextResponse.json({ success: true, data: { students } });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch parent summary' }, { status: 500 });
  }
}
