import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createClassSectionSchema } from '@/validation/admin.schema';

export async function GET(request: NextRequest) {
  try {
    const classes = await prisma.classSection.findMany({
      include: {
        course: true,
        teacher: {
          include: { user: true },
        },
        enrollments: {
          include: {
            student: {
              include: { user: true },
            },
          },
        },
        attendanceSessions: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: { classes } });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch class sections' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const roleHeader = request.headers.get('x-user-role');
    if (roleHeader !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const validation = createClassSectionSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ success: false, message: validation.error.errors[0]?.message }, { status: 400 });
    }

    const { name, courseId, teacherId, academicYear, semester } = validation.data;

    const classSection = await prisma.classSection.create({
      data: {
        name,
        courseId,
        teacherId,
        academicYear,
        semester,
      },
      include: {
        course: true,
        teacher: { include: { user: true } },
      },
    });

    return NextResponse.json({ success: true, message: 'Class section created successfully', data: { classSection } }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'Failed to create class section' }, { status: 500 });
  }
}
