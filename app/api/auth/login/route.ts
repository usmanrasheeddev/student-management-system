import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyPassword, createJWTToken } from '@/lib/auth';
import { setAuthCookie } from '@/lib/cookies';
import { loginSchema } from '@/validation/auth.schema';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 1. Zod Validation
    const validation = loginSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          error: validation.error.errors[0]?.message || 'Invalid input',
        },
        { status: 400 }
      );
    }

    const { email, password, rememberMe } = validation.data;

    // 2. Fetch User from Database
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
      include: {
        studentProfile: true,
        teacherProfile: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // 3. Check Account Status
    if (user.status !== 'ACTIVE') {
      return NextResponse.json(
        { success: false, message: 'Account is deactivated. Please contact Administrator.' },
        { status: 403 }
      );
    }

    // 4. Password Verification
    const isPasswordValid = await verifyPassword(password, user.passwordHash);
    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // 5. Generate JWT Token & Set Secure Cookie
    const token = await createJWTToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    await setAuthCookie(token, rememberMe);

    // 6. Log Activity
    await prisma.activityLog.create({
      data: {
        userId: user.id,
        action: 'USER_LOGIN',
        details: `User logged in from IP ${request.headers.get('x-forwarded-for') || 'local'}`,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatarUrl: user.avatarUrl,
          studentProfile: user.studentProfile,
          teacherProfile: user.teacherProfile,
        },
      },
    });
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error during login' },
      { status: 500 }
    );
  }
}
