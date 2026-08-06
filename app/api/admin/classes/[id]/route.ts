import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const roleHeader = request.headers.get('x-user-role');
    if (roleHeader !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const { id } = await params;
    await prisma.classSection.delete({ where: { id } });

    return NextResponse.json({ success: true, message: 'Class section deleted successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to delete class section' }, { status: 500 });
  }
}
