'use client';

import { useAuth } from '@/hooks/use-auth';
import { RoleBadge } from '@/components/auth/role-badge';
import { ProfileMenu } from '@/components/layout/profile-menu';
import { Search, Bell, School } from 'lucide-react';
import Link from 'next/link';

export function Navbar() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-20 flex h-12 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md shadow-xs">
      {/* Search Bar & Breadcrumb */}
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-blue-600 transition-colors">GIFT University</Link>
          <span>/</span>
          <span className="text-slate-900 font-bold">Portal</span>
        </div>

        <div className="relative hidden sm:block w-56 lg:w-64">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search students, courses..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5">
        {user && <RoleBadge role={user.role} />}

        <div className="hidden lg:flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-extrabold uppercase">
          <School className="w-3 h-3 text-blue-600" />
          <span>GIFT Gujranwala</span>
        </div>

        {/* Notifications */}
        <button
          className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4 text-slate-600" />
        </button>

        <div className="h-4 w-px bg-slate-200 mx-0.5" />

        <ProfileMenu />
      </div>
    </header>
  );
}
