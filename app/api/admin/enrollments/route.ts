import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { enrollStudentSchema } from '@/validation/admin.schema';

export async function GET(request: NextRequest) {
  try {
    const enrollments = await prisma.enrollment.findMany({
      include: {
        student: { include: { user: true } },
        classSection: { include: { course: true, teacher: { include: { user: true } } } },
      },
      orderBy: { enrolledAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: { enrollments } });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch enrollments' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const roleHeader = request.headers.get('x-user-role');
    if (roleHeader !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const validation = enrollStudentSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ success: false, message: validation.error.errors[0]?.message }, { status: 400 });
    }

    const { studentId, classSectionId } = validation.data;

    const existing = await prisma.enrollment.findUnique({
      where: {
        studentId_classSectionId: {
          studentId,
          classSectionId,
        },
      },
    });

    if (existing) {
      return NextResponse.json({ success: false, message: 'Student is already enrolled in this class section' }, { status: 400 });
    }

    const enrollment = await prisma.enrollment.create({
      data: {
        studentId,
        classSectionId,
      },
      include: {
        student: { include: { user: true } },
        classSection: { include: { course: true } },
      },
    });

    return NextResponse.json({ success: true, message: 'Student enrolled successfully', data: { enrollment } }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'Failed to enroll student' }, { status: 500 });
  }
}
