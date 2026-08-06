'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled System Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6">
      <div className="max-w-md w-full text-center space-y-6 rounded-3xl border border-red-500/30 bg-slate-900/90 p-8 backdrop-blur-2xl shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-red-500/20 text-red-400 mx-auto flex items-center justify-center font-bold">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold text-white">System Exception Detected</h1>
          <p className="text-xs text-red-300 font-mono bg-red-950/40 p-2.5 rounded-xl border border-red-900/40 text-left overflow-x-auto">
            {error?.message || 'An unexpected error occurred.'}
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-2">
          <Button variant="primary" onClick={() => reset()} className="w-full text-xs">
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </Button>
          <Link href="/dashboard">
            <Button variant="outline" className="w-full text-xs">
              <Home className="w-4 h-4" />
              <span>Return to Dashboard</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
