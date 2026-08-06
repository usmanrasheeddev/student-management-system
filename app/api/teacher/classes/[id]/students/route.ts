import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const enrollments = await prisma.enrollment.findMany({
      where: { classSectionId: id },
      include: {
        student: {
          include: {
            user: {
              select: { id: true, name: true, email: true, avatarUrl: true },
            },
          },
        },
      },
      orderBy: { student: { studentIdCode: 'asc' } },
    });

    const students = enrollments.map((e) => e.student);

    return NextResponse.json({ success: true, data: { students } });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch class students' }, { status: 500 });
  }
}
