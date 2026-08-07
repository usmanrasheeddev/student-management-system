import { NextRequest, NextResponse } from 'next/server';
import { getAuthCookie } from '@/lib/cookies';
import { verifyJWTToken } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const token = await getAuthCookie();

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Not authenticated' },
        { status: 401 }
      );
    }

    const decoded = await verifyJWTToken(token);
    if (!decoded) {
      return NextResponse.json(
        { success: false, message: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    let user: any = null;
    try {
      user = await prisma.user.findUnique({
        where: { id: decoded.sub },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          status: true,
          avatarUrl: true,
          createdAt: true,
          studentProfile: true,
          teacherProfile: true,
        },
      });
    } catch (dbErr) {
      console.warn('Prisma DB lookup error in /api/auth/me:', dbErr);
    }

    // Fallback for Vercel demo tokens
    if (!user) {
      user = {
        id: decoded.sub,
        name: decoded.name || 'Demo User',
        email: decoded.email || 'demo@sams.edu',
        role: decoded.role || 'ADMIN',
        status: 'ACTIVE',
        avatarUrl: undefined,
        createdAt: new Date(),
      };
    }

    return NextResponse.json({
      success: true,
      data: { user },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Failed to fetch current user' },
      { status: 500 }
    );
  }
}
