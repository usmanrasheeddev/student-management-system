'use server';

import { removeAuthCookie } from '@/lib/cookies';
import { redirect } from 'next/navigation';

export async function logoutAction() {
  await removeAuthCookie();
  redirect('/login');
}
