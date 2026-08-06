import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createCourseSchema } from '@/validation/admin.schema';

export async function GET(request: NextRequest) {
  try {
    const courses = await prisma.course.findMany({
      include: {
        classes: {
          include: {
            teacher: {
              include: { user: true },
            },
          },
        },
      },
      orderBy: { code: 'asc' },
    });

    return NextResponse.json({ success: true, data: { courses } });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch courses' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const roleHeader = request.headers.get('x-user-role');
    if (roleHeader !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const validation = createCourseSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ success: false, message: validation.error.errors[0]?.message }, { status: 400 });
    }

    const { code, name, description, creditHours, department } = validation.data;

    const existingCourse = await prisma.course.findUnique({ where: { code } });
    if (existingCourse) {
      return NextResponse.json({ success: false, message: 'Course Code already exists' }, { status: 400 });
    }

    const course = await prisma.course.create({
      data: {
        code,
        name,
        description,
        creditHours,
        department,
      },
    });

    return NextResponse.json({ success: true, message: 'Course created successfully', data: { course } }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'Failed to create course' }, { status: 500 });
  }
}
