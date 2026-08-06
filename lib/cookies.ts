import { cookies } from 'next/headers';

export const AUTH_COOKIE_NAME = 'sams_token';

export async function setAuthCookie(token: string, remember: boolean = false) {
  const cookieStore = await cookies();
  const maxAge = remember ? 7 * 24 * 60 * 60 : 24 * 60 * 60; // 7 days vs 24 hours

  cookieStore.set({
    name: AUTH_COOKIE_NAME,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: maxAge,
  });
}

export async function getAuthCookie(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIE_NAME)?.value;
}

export async function removeAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE_NAME);
}
