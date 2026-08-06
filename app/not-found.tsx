import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FileQuestion, Home, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6">
      <div className="max-w-md w-full text-center space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-8 backdrop-blur-2xl shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-primary/20 text-blue-400 mx-auto flex items-center justify-center font-bold">
          <FileQuestion className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-black tracking-tight text-white">404</h1>
          <h2 className="text-lg font-bold text-slate-200">Page Not Found</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            The resource or URL you requested does not exist in the Student Attendance Management System.
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-2">
          <Link href="/dashboard">
            <Button variant="primary" className="w-full text-xs">
              <Home className="w-4 h-4" />
              <span>Go to Dashboard</span>
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="w-full text-xs">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portal Home</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
