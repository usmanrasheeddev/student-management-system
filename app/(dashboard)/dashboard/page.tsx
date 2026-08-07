'use client';

import { useAuth } from '@/hooks/use-auth';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RoleBadge } from '@/components/auth/role-badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  ShieldCheck,
  School,
  CheckCircle2,
  Users,
  BookOpen,
  ArrowRight,
  UserCheck,
  GraduationCap,
  ClipboardList,
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-32 w-full rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Visual Header Banner with Campus Background Image */}
      <div className="relative rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-6 sm:p-7 text-white shadow-md overflow-hidden">
        {/* Background Image Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay scale-105 pointer-events-none"
          style={{ backgroundImage: `url('/campus_header.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-slate-950/80 to-blue-900/60 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-widest text-blue-400 bg-blue-950/80 px-2.5 py-0.5 rounded border border-blue-800">
                GIFT University Gujranwala
              </span>
              <span>•</span>
              {user && <RoleBadge role={user.role} />}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-sm">
              Welcome back, {user?.name || 'User'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 font-medium max-w-xl">
              Student Attendance Management System (SAMS) • Official Department Portal
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 p-3.5 rounded-xl shrink-0 shadow-lg">
            <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black text-lg">
              GU
            </div>
            <div>
              <p className="text-xs font-extrabold text-white">GIFT Gujranwala</p>
              <p className="text-[11px] text-blue-300 font-bold uppercase tracking-wider">Active Academic Session</p>
            </div>
          </div>
        </div>
      </div>

      {/* User-Focused Statistics Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4 border-l-4 border-l-blue-600 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase">Faculty Teachers</p>
              <p className="text-lg font-black text-slate-900">10 Registered</p>
              <p className="text-[10px] text-blue-600 font-bold mt-0.5">Active Faculty</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-indigo-600 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase">Enrolled Students</p>
              <p className="text-lg font-black text-slate-900">100+ Enrolled</p>
              <p className="text-[10px] text-indigo-600 font-bold mt-0.5">Active Students</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-emerald-600 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
              <School className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase">Class Sections</p>
              <p className="text-lg font-black text-slate-900">6 Sections</p>
              <p className="text-[10px] text-emerald-600 font-bold mt-0.5">Assigned Sections</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-purple-600 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 shrink-0">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase">Attendance Sessions</p>
              <p className="text-lg font-black text-slate-900">2,400+ Records</p>
              <p className="text-[10px] text-purple-600 font-bold mt-0.5">Tracked Sessions</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Visual Quick Portals Grid with Images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Administrator Card */}
        <Card className="overflow-hidden group hover:border-blue-300 transition-all">
          <div className="h-28 bg-cover bg-center relative" style={{ backgroundImage: `url('/campus_header.jpg')` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent p-4 flex items-end">
              <span className="text-xs font-black uppercase text-white tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                Administrator Module
              </span>
            </div>
          </div>
          <CardContent className="p-4 space-y-3">
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              Manage faculty teachers, student records, courses, class sections, student enrollments, and system security.
            </p>
            <Link
              href="/admin/teachers"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 group-hover:translate-x-1 transition-all"
            >
              <span>Manage Teachers & Students</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </CardContent>
        </Card>

        {/* Teacher Card */}
        <Card className="overflow-hidden group hover:border-blue-300 transition-all">
          <div className="h-28 bg-cover bg-center relative" style={{ backgroundImage: `url('/gift_image.png')` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent p-4 flex items-end">
              <span className="text-xs font-black uppercase text-white tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-blue-400" />
                Teacher Workspace
              </span>
            </div>
          </div>
          <CardContent className="p-4 space-y-3">
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              View assigned classes, mark daily attendance with checkbox tools, update history, and export PDF/CSV reports.
            </p>
            <Link
              href="/teacher/attendance/mark"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 group-hover:translate-x-1 transition-all"
            >
              <span>Mark Daily Attendance</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </CardContent>
        </Card>

        {/* Student Card */}
        <Card className="overflow-hidden group hover:border-blue-300 transition-all">
          <div className="h-28 bg-cover bg-center relative" style={{ backgroundImage: `url('/campus_header.jpg')` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent p-4 flex items-end">
              <span className="text-xs font-black uppercase text-white tracking-wider flex items-center gap-1.5">
                <Users className="w-4 h-4 text-blue-400" />
                Student & Parent Portal
              </span>
            </div>
          </div>
          <CardContent className="p-4 space-y-3">
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              Track real-time attendance percentage, exam eligibility badges, attendance history logs, and profile info.
            </p>
            <Link
              href="/student/attendance"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 group-hover:translate-x-1 transition-all"
            >
              <span>View Attendance %</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
