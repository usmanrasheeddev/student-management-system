'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { LoginForm } from '@/components/auth/login-form';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export const dynamic = 'force-dynamic';

function LoginContent() {
  const searchParams = useSearchParams();
  const roleParam = searchParams.get('role') || searchParams.get('from')?.split('/')[1]?.toUpperCase() || '';

  const roleLabels: { [key: string]: string } = {
    ADMIN: 'Administrator',
    TEACHER: 'Faculty Teacher',
    STUDENT: 'Student',
    PARENT: 'Parent',
  };

  const selectedRoleLabel = roleLabels[roleParam.toUpperCase()] || 'GIFT University Portal';

  return (
    <div className="relative w-full max-w-md space-y-5 animate-fadeIn">
      {/* Back Link */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>GIFT University Home</span>
        </Link>
        <span className="text-[11px] font-bold text-black bg-yellow-400 px-2.5 py-1 rounded-full border border-yellow-500 shadow-sm">
          {selectedRoleLabel}
        </span>
      </div>

      {/* Clean Black and White Login Card */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm">
        <div className="text-center space-y-1.5 mb-6">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-zinc-900 text-yellow-400 font-black text-lg mb-1 shadow-md">
            G
          </div>
          <h1 className="text-xl font-extrabold text-zinc-900 tracking-tight">
            Sign In as {selectedRoleLabel}
          </h1>
          <p className="text-xs text-zinc-500">
            Enter correct account credentials to access your portal.
          </p>
        </div>

        <LoginForm defaultRole={roleParam} />
      </div>

      <p className="text-center text-[11px] text-zinc-400">
        Official University Authentication • Secure Session Cookies
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 bg-zinc-50 font-sans">
      {/* Background Image Blur */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-multiply scale-105 pointer-events-none"
        style={{
          backgroundImage: `url('/gift_image.png')`,
        }}
      />

      <Suspense fallback={<Skeleton className="h-96 w-full max-w-md rounded-2xl" />}>
        <LoginContent />
      </Suspense>
    </div>
  );
}
