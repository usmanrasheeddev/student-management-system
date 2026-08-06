import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createTeacherSchema } from '@/validation/admin.schema';
import { hashPassword } from '@/lib/auth';
import { Role } from '@prisma/client';

export async function GET(request: NextRequest) {
  try {
    const roleHeader = request.headers.get('x-user-role');
    if (roleHeader !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const teachers = await prisma.teacher.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            status: true,
            avatarUrl: true,
            createdAt: true,
          },
        },
        assignedClasses: {
          include: {
            course: true,
          },
        },
      },
      orderBy: { user: { name: 'asc' } },
    });

    return NextResponse.json({ success: true, data: { teachers } });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch teachers' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const roleHeader = request.headers.get('x-user-role');
    if (roleHeader !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const validation = createTeacherSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ success: false, message: validation.error.errors[0]?.message }, { status: 400 });
    }

    const { name, email, password, teacherIdCode, department, designation, phone } = validation.data;

    const existingUser = await prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });
    if (existingUser) {
      return NextResponse.json({ success: false, message: 'Email address is already in use' }, { status: 400 });
    }

    const existingCode = await prisma.teacher.findUnique({ where: { teacherIdCode } });
    if (existingCode) {
      return NextResponse.json({ success: false, message: 'Teacher ID Code already exists' }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase().trim(),
        passwordHash,
        role: Role.TEACHER,
        teacherProfile: {
          create: {
            teacherIdCode,
            department,
            designation,
            phone,
          },
        },
      },
      include: { teacherProfile: true },
    });

    return NextResponse.json({ success: true, message: 'Teacher created successfully', data: { user } }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'Failed to create teacher' }, { status: 500 });
  }
}
