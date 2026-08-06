import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { AccountStatus } from '@prisma/client';

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const roleHeader = request.headers.get('x-user-role');
    if (roleHeader !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (!status || !['ACTIVE', 'INACTIVE'].includes(status)) {
      return NextResponse.json({ success: false, message: 'Invalid status value' }, { status: 400 });
    }

    const updated = await prisma.user.update({
      where: { id },
      data: { status: status as AccountStatus },
    });

    await prisma.activityLog.create({
      data: {
        userId: id,
        action: 'ADMIN_UPDATE_USER_STATUS',
        details: `Account status updated to ${status}`,
      },
    });

    return NextResponse.json({ success: true, message: `Account status updated to ${status}`, data: { user: updated } });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to update user status' }, { status: 500 });
  }
}
