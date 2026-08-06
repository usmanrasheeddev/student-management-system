import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const roleHeader = request.headers.get('x-user-role');
    if (roleHeader !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const { id } = await params;
    const teacher = await prisma.teacher.findUnique({ where: { id } });
    if (!teacher) {
      return NextResponse.json({ success: false, message: 'Teacher not found' }, { status: 404 });
    }

    await prisma.user.delete({ where: { id: teacher.userId } });

    return NextResponse.json({ success: true, message: 'Teacher deleted successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to delete teacher' }, { status: 500 });
  }
}
