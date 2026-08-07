import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const AUTH_COOKIE_NAME = 'sams_token';
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'sams-super-secret-jwt-key-change-in-production-2026'
);

const PUBLIC_PATHS = ['/', '/login', '/api/auth/login', '/api/auth/logout', '/api/health'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Static assets bypass
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  let decodedUser: any = null;

  if (token) {
    try {
      const { payload } = await jwtVerify(token, JWT_SECRET);
      decodedUser = payload;
    } catch (err) {
      decodedUser = null;
    }
  }

  const isPublicPath = PUBLIC_PATHS.includes(pathname);

  // Allow /login even when logged in (for role switching)
  if (pathname === '/login') {
    return NextResponse.next();
  }

  // Protected path + no auth = redirect to login
  if (!isPublicPath && !decodedUser) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Role-based route protection
  if (decodedUser) {
    const userRole = decodedUser.role;

    if (userRole === 'STUDENT' && (pathname.startsWith('/admin') || pathname.startsWith('/teacher'))) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
    if (userRole === 'TEACHER' && (pathname.startsWith('/admin') || pathname.startsWith('/student'))) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
    if (userRole === 'PARENT' && (pathname.startsWith('/admin') || pathname.startsWith('/teacher'))) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  // CRITICAL FIX: Forward user info as REQUEST headers so API routes can read them.
  // Use NextResponse.next({ request: { headers } }) pattern.
  if (decodedUser) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-user-id', decodedUser.sub as string);
    requestHeaders.set('x-user-role', decodedUser.role as string);
    requestHeaders.set('x-user-email', (decodedUser.email as string) || '');

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
