'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  BookOpen,
  GraduationCap,
  ClipboardList,
  BarChart3,
  FileCheck,
  Search,
  ChevronLeft,
  ChevronRight,
  School,
  UserPlus,
  Shield,
  Lock,
} from 'lucide-react';
import { useState } from 'react';

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const role = user?.role;

  return (
    <aside
      className={cn(
        "relative flex flex-col h-screen border-r border-slate-200 bg-white transition-all duration-150 z-30 shrink-0 shadow-xs",
        collapsed ? "w-14" : "w-52"
      )}
    >
      {/* Header / Brand */}
      <div className="flex items-center justify-between h-12 px-3 border-b border-slate-200">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-blue-600 text-white font-black text-xs shadow-xs">
            G
          </div>
          {!collapsed && (
            <div>
              <h1 className="font-black text-[11px] text-slate-900 tracking-tight leading-none uppercase">GIFT University</h1>
              <p className="text-[9px] font-bold text-blue-600 uppercase tracking-wider mt-0.5">SAMS Portal</p>
            </div>
          )}
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded-md border border-slate-200 hover:bg-slate-100 text-slate-500 transition-colors"
        >
          {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </button>
      </div>

      {/* Navigation Sections - STRICTLY ROLE-BASED */}
      <div className="flex-1 overflow-y-auto py-2.5 px-2 space-y-3 custom-scrollbar">
        {/* Main Overview Dashboard */}
        <div className="space-y-0.5">
          {!collapsed && (
            <p className="px-2 text-[9px] font-extrabold uppercase tracking-wider text-slate-400">Main</p>
          )}
          <SidebarNavLink href="/dashboard" icon={<LayoutDashboard className="w-3.5 h-3.5" />} label="Overview" active={pathname === '/dashboard'} collapsed={collapsed} />
        </div>

        {/* 1. ADMINISTRATOR STRICT NAVIGATION */}
        {role === 'ADMIN' && (
          <div className="space-y-0.5">
            {!collapsed && (
              <p className="px-2 text-[9px] font-extrabold uppercase tracking-wider text-blue-600">
                Admin Control
              </p>
            )}
            <SidebarNavLink href="/admin/teachers" icon={<UserCheck className="w-3.5 h-3.5" />} label="Teacher Accounts" active={pathname === '/admin/teachers'} collapsed={collapsed} />
            <SidebarNavLink href="/admin/students" icon={<GraduationCap className="w-3.5 h-3.5" />} label="Student Records" active={pathname === '/admin/students'} collapsed={collapsed} />
            <SidebarNavLink href="/admin/courses" icon={<BookOpen className="w-3.5 h-3.5" />} label="Course Catalog" active={pathname === '/admin/courses'} collapsed={collapsed} />
            <SidebarNavLink href="/admin/classes" icon={<School className="w-3.5 h-3.5" />} label="Class Sections" active={pathname === '/admin/classes'} collapsed={collapsed} />
            <SidebarNavLink href="/admin/enrollments" icon={<UserPlus className="w-3.5 h-3.5" />} label="Enrollments" active={pathname === '/admin/enrollments'} collapsed={collapsed} />
            <SidebarNavLink href="/admin/users" icon={<Shield className="w-3.5 h-3.5" />} label="User Security" active={pathname === '/admin/users'} collapsed={collapsed} />
            <SidebarNavLink href="/admin/reports" icon={<BarChart3 className="w-3.5 h-3.5" />} label="System Reports" active={pathname === '/admin/reports'} collapsed={collapsed} />
          </div>
        )}

        {/* 2. TEACHER WORKSPACE STRICT NAVIGATION */}
        {role === 'TEACHER' && (
          <div className="space-y-0.5">
            {!collapsed && (
              <p className="px-2 text-[9px] font-extrabold uppercase tracking-wider text-blue-600">
                Teacher Workspace
              </p>
            )}
            <SidebarNavLink href="/teacher/classes" icon={<BookOpen className="w-3.5 h-3.5" />} label="Assigned Classes" active={pathname === '/teacher/classes'} collapsed={collapsed} />
            <SidebarNavLink href="/teacher/attendance/mark" icon={<FileCheck className="w-3.5 h-3.5" />} label="Mark Attendance" active={pathname === '/teacher/attendance/mark'} collapsed={collapsed} />
            <SidebarNavLink href="/teacher/attendance/history" icon={<ClipboardList className="w-3.5 h-3.5" />} label="Attendance History" active={pathname === '/teacher/attendance/history'} collapsed={collapsed} />
            <SidebarNavLink href="/teacher/students/search" icon={<Search className="w-3.5 h-3.5" />} label="Student Directory" active={pathname === '/teacher/students/search'} collapsed={collapsed} />
            <SidebarNavLink href="/teacher/reports" icon={<BarChart3 className="w-3.5 h-3.5" />} label="Reports & PDF" active={pathname === '/teacher/reports'} collapsed={collapsed} />
          </div>
        )}

        {/* 3. STUDENT PORTAL STRICT NAVIGATION */}
        {role === 'STUDENT' && (
          <div className="space-y-0.5">
            {!collapsed && (
              <p className="px-2 text-[9px] font-extrabold uppercase tracking-wider text-blue-600">
                Student Portal
              </p>
            )}
            <SidebarNavLink href="/student/attendance" icon={<GraduationCap className="w-3.5 h-3.5" />} label="My Attendance %" active={pathname === '/student/attendance'} collapsed={collapsed} />
            <SidebarNavLink href="/student/history" icon={<ClipboardList className="w-3.5 h-3.5" />} label="Attendance History" active={pathname === '/student/history'} collapsed={collapsed} />
            <SidebarNavLink href="/student/profile" icon={<Users className="w-3.5 h-3.5" />} label="My Profile" active={pathname === '/student/profile'} collapsed={collapsed} />
          </div>
        )}

        {/* 4. PARENT PORTAL STRICT NAVIGATION */}
        {role === 'PARENT' && (
          <div className="space-y-0.5">
            {!collapsed && (
              <p className="px-2 text-[9px] font-extrabold uppercase tracking-wider text-blue-600">
                Parent Portal
              </p>
            )}
            <SidebarNavLink href="/parent/attendance" icon={<Users className="w-3.5 h-3.5" />} label="Child Attendance" active={pathname === '/parent/attendance'} collapsed={collapsed} />
          </div>
        )}

        {/* Unauthenticated default preview links */}
        {!role && (
          <div className="space-y-0.5">
            {!collapsed && (
              <p className="px-2 text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                Portal Access
              </p>
            )}
            <SidebarNavLink href="/login" icon={<Lock className="w-3.5 h-3.5" />} label="Sign In / Portal Login" active={pathname === '/login'} collapsed={collapsed} />
          </div>
        )}
      </div>

      {/* Footer Info */}
      {!collapsed && (
        <div className="p-2 m-2 rounded-lg border border-blue-100 bg-blue-50/50 text-[10px]">
          <p className="font-bold text-blue-900">{role ? `${role} Role Active` : 'SAMS Portal'}</p>
          <p className="text-[9px] text-blue-600 font-semibold">Strict Role Security Guard</p>
        </div>
      )}
    </aside>
  );
}

function SidebarNavLink({ href, icon, label, active, collapsed }: { href: string; icon: React.ReactNode; label: string; active: boolean; collapsed: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all",
        active
          ? "bg-blue-600 text-white shadow-xs"
          : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
      )}
      title={label}
    >
      <span className="shrink-0">{icon}</span>
      {!collapsed && <span className="truncate">{label}</span>}
    </Link>
  );
}
