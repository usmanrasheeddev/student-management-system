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

  // Static assets & next internal files bypass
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

  // IMPORTANT: Allow access to /login even when logged in.
  // The user might want to switch roles (the login form handles logout+re-login).
  // Do NOT redirect /login to /dashboard — this was causing the "always student" bug.
  if (pathname === '/login') {
    return NextResponse.next();
  }

  // If path is protected and user is not authenticated
  if (!isPublicPath && !decodedUser) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // STRICT ROLE AUTHORIZATION ROUTE PROTECTION
  if (decodedUser) {
    const userRole = decodedUser.role;

    // Student cannot access /admin or /teacher routes
    if (userRole === 'STUDENT' && (pathname.startsWith('/admin') || pathname.startsWith('/teacher'))) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // Teacher cannot access /admin or /student routes
    if (userRole === 'TEACHER' && (pathname.startsWith('/admin') || pathname.startsWith('/student'))) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // Parent cannot access /admin or /teacher routes
    if (userRole === 'PARENT' && (pathname.startsWith('/admin') || pathname.startsWith('/teacher'))) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  // Attach user context headers for API downstream usage
  const response = NextResponse.next();
  if (decodedUser) {
    response.headers.set('x-user-id', decodedUser.sub as string);
    response.headers.set('x-user-role', decodedUser.role as string);
    response.headers.set('x-user-email', decodedUser.email as string);
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
