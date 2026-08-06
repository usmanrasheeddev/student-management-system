import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShieldAlert, ArrowLeft, Lock } from 'lucide-react';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-6 rounded-3xl border border-rose-200 bg-rose-50/50 p-8 dark:border-rose-950 dark:bg-rose-950/20 backdrop-blur-xl">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400 mx-auto flex items-center justify-center font-bold">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">403 - Access Denied</h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            You do not have the required Role Authorization to view this page. SAMS middleware protects all restricted routes based on JWT permissions.
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-2">
          <Link href="/dashboard">
            <Button variant="primary" className="w-full text-xs">
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Dashboard</span>
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" className="w-full text-xs">
              <Lock className="w-4 h-4" />
              <span>Switch User Account</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
