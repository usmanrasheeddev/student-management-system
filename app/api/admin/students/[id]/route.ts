import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const roleHeader = request.headers.get('x-user-role');
    if (roleHeader !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const { id } = await params;
    const student = await prisma.student.findUnique({ where: { id } });
    if (!student) {
      return NextResponse.json({ success: false, message: 'Student not found' }, { status: 404 });
    }

    await prisma.user.delete({ where: { id: student.userId } });

    return NextResponse.json({ success: true, message: 'Student record deleted successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to delete student record' }, { status: 500 });
  }
}
