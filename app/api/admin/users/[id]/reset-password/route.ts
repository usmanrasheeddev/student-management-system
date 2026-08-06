import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth';

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const roleHeader = request.headers.get('x-user-role');
    if (roleHeader !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const { newPassword } = body;

    if (!newPassword || newPassword.length < 6) {
      return NextResponse.json({ success: false, message: 'Password must be at least 6 characters' }, { status: 400 });
    }

    const passwordHash = await hashPassword(newPassword);

    await prisma.user.update({
      where: { id },
      data: { passwordHash },
    });

    await prisma.activityLog.create({
      data: {
        userId: id,
        action: 'ADMIN_RESET_PASSWORD',
        details: 'Password was reset by Administrator.',
      },
    });

    return NextResponse.json({ success: true, message: 'User password reset successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to reset password' }, { status: 500 });
  }
}
