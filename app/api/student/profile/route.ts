import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { userProfileUpdateSchema } from '@/validation/auth.schema';

export async function PUT(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validation = userProfileUpdateSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ success: false, message: validation.error.errors[0]?.message }, { status: 400 });
    }

    const { name, phone, address } = validation.data;

    // Update User Name
    await prisma.user.update({
      where: { id: userId },
      data: { name },
    });

    // Update Student Profile
    const student = await prisma.student.findUnique({ where: { userId } });
    if (student) {
      await prisma.student.update({
        where: { id: student.id },
        data: { phone, address },
      });
    }

    return NextResponse.json({ success: true, message: 'Profile updated successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to update profile' }, { status: 500 });
  }
}
