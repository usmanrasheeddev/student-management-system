'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Avatar } from '@/components/ui/avatar';
import { RoleBadge } from '@/components/auth/role-badge';
import { User, LogOut, Settings, Shield, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export function ProfileMenu() {
  const { user, logout, isLoggingOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  if (!user) return null;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
      >
        <Avatar src={user.avatarUrl} fallback={user.name} size="sm" />
        <div className="text-left hidden sm:block">
          <p className="text-xs font-bold leading-tight text-slate-900 dark:text-white">{user.name}</p>
          <p className="text-[10px] text-slate-500 truncate max-w-[120px]">{user.email}</p>
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95 z-50 animate-fadeIn">
            <div className="p-2 border-b border-slate-100 dark:border-slate-800 space-y-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{user.name}</p>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
              <div className="pt-1.5">
                <RoleBadge role={user.role} />
              </div>
            </div>

            <div className="py-2 space-y-1">
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-lg dark:text-slate-300 dark:hover:bg-slate-800 transition-all"
              >
                <User className="w-4 h-4 text-primary" />
                <span>My Profile</span>
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-lg dark:text-slate-300 dark:hover:bg-slate-800 transition-all"
              >
                <Settings className="w-4 h-4 text-slate-500" />
                <span>Account Settings</span>
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-lg dark:text-slate-300 dark:hover:bg-slate-800 transition-all"
              >
                <Shield className="w-4 h-4 text-emerald-500" />
                <span>Security & Privacy</span>
              </Link>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => {
                  setIsOpen(false);
                  logout();
                }}
                disabled={isLoggingOut}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg dark:text-red-400 dark:hover:bg-red-950/30 transition-all"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
