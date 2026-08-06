import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createStudentSchema } from '@/validation/admin.schema';
import { hashPassword } from '@/lib/auth';
import { Role } from '@prisma/client';

export async function GET(request: NextRequest) {
  try {
    const roleHeader = request.headers.get('x-user-role');
    if (roleHeader !== 'ADMIN' && roleHeader !== 'TEACHER') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const students = await prisma.student.findMany({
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
        enrollments: {
          include: {
            classSection: {
              include: {
                course: true,
              },
            },
          },
        },
      },
      orderBy: { studentIdCode: 'asc' },
    });

    return NextResponse.json({ success: true, data: { students } });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch students' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const roleHeader = request.headers.get('x-user-role');
    if (roleHeader !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const validation = createStudentSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ success: false, message: validation.error.errors[0]?.message }, { status: 400 });
    }

    const { name, email, password, studentIdCode, department, semester, phone, address, parentName, parentPhone } = validation.data;

    const existingUser = await prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });
    if (existingUser) {
      return NextResponse.json({ success: false, message: 'Email address is already in use' }, { status: 400 });
    }

    const existingCode = await prisma.student.findUnique({ where: { studentIdCode } });
    if (existingCode) {
      return NextResponse.json({ success: false, message: 'Student ID Code already exists' }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase().trim(),
        passwordHash,
        role: Role.STUDENT,
        studentProfile: {
          create: {
            studentIdCode,
            department,
            semester,
            phone,
            address,
            parentName,
            parentPhone,
          },
        },
      },
      include: { studentProfile: true },
    });

    return NextResponse.json({ success: true, message: 'Student created successfully', data: { user } }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'Failed to create student' }, { status: 500 });
  }
}
