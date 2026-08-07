'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { useSidebarContext } from './sidebar-context';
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
  X,
} from 'lucide-react';
import { useState } from 'react';

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { mobileOpen, closeMobile } = useSidebarContext();
  const [collapsed, setCollapsed] = useState(false);

  const role = user?.role;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white">
      {/* Header / Brand */}
      <div className="flex items-center justify-between h-12 px-3.5 border-b border-slate-200 shrink-0">
        <Link href="/dashboard" onClick={closeMobile} className="flex items-center gap-2">
          <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-blue-600 text-white font-black text-xs shadow-xs">
            G
          </div>
          {(!collapsed || mobileOpen) && (
            <div>
              <h1 className="font-black text-[11px] text-slate-900 tracking-tight leading-none uppercase">GIFT University</h1>
              <p className="text-[9px] font-bold text-blue-600 uppercase tracking-wider mt-0.5">SAMS Portal</p>
            </div>
          )}
        </Link>
        <div className="flex items-center gap-1">
          {/* Desktop collapse toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex p-1 rounded-md border border-slate-200 hover:bg-slate-100 text-slate-500 transition-colors"
          >
            {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>
          {/* Mobile close toggle */}
          <button
            onClick={closeMobile}
            className="md:hidden p-1 rounded-md border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto py-2.5 px-2 space-y-3 custom-scrollbar">
        {/* Main Overview Dashboard */}
        <div className="space-y-0.5">
          {(!collapsed || mobileOpen) && (
            <p className="px-2 text-[9px] font-extrabold uppercase tracking-wider text-slate-400">Main</p>
          )}
          <SidebarNavLink href="/dashboard" icon={<LayoutDashboard className="w-4 h-4" />} label="Overview" active={pathname === '/dashboard'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
        </div>

        {/* 1. ADMINISTRATOR NAVIGATION */}
        {role === 'ADMIN' && (
          <div className="space-y-0.5">
            {(!collapsed || mobileOpen) && (
              <p className="px-2 text-[9px] font-extrabold uppercase tracking-wider text-blue-600">
                Admin Control
              </p>
            )}
            <SidebarNavLink href="/admin/teachers" icon={<UserCheck className="w-4 h-4" />} label="Teacher Accounts" active={pathname === '/admin/teachers'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
            <SidebarNavLink href="/admin/students" icon={<GraduationCap className="w-4 h-4" />} label="Student Records" active={pathname === '/admin/students'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
            <SidebarNavLink href="/admin/courses" icon={<BookOpen className="w-4 h-4" />} label="Course Catalog" active={pathname === '/admin/courses'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
            <SidebarNavLink href="/admin/classes" icon={<School className="w-4 h-4" />} label="Class Sections" active={pathname === '/admin/classes'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
            <SidebarNavLink href="/admin/enrollments" icon={<UserPlus className="w-4 h-4" />} label="Enrollments" active={pathname === '/admin/enrollments'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
            <SidebarNavLink href="/admin/users" icon={<Shield className="w-4 h-4" />} label="User Security" active={pathname === '/admin/users'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
            <SidebarNavLink href="/admin/reports" icon={<BarChart3 className="w-4 h-4" />} label="System Reports" active={pathname === '/admin/reports'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
          </div>
        )}

        {/* 2. TEACHER NAVIGATION */}
        {role === 'TEACHER' && (
          <div className="space-y-0.5">
            {(!collapsed || mobileOpen) && (
              <p className="px-2 text-[9px] font-extrabold uppercase tracking-wider text-blue-600">
                Teacher Workspace
              </p>
            )}
            <SidebarNavLink href="/teacher/classes" icon={<BookOpen className="w-4 h-4" />} label="Assigned Classes" active={pathname === '/teacher/classes'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
            <SidebarNavLink href="/teacher/attendance/mark" icon={<FileCheck className="w-4 h-4" />} label="Mark Attendance" active={pathname === '/teacher/attendance/mark'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
            <SidebarNavLink href="/teacher/attendance/history" icon={<ClipboardList className="w-4 h-4" />} label="Attendance History" active={pathname === '/teacher/attendance/history'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
            <SidebarNavLink href="/teacher/students/search" icon={<Search className="w-4 h-4" />} label="Student Directory" active={pathname === '/teacher/students/search'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
            <SidebarNavLink href="/teacher/reports" icon={<BarChart3 className="w-4 h-4" />} label="Reports & PDF" active={pathname === '/teacher/reports'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
          </div>
        )}

        {/* 3. STUDENT NAVIGATION */}
        {role === 'STUDENT' && (
          <div className="space-y-0.5">
            {(!collapsed || mobileOpen) && (
              <p className="px-2 text-[9px] font-extrabold uppercase tracking-wider text-blue-600">
                Student Portal
              </p>
            )}
            <SidebarNavLink href="/student/attendance" icon={<GraduationCap className="w-4 h-4" />} label="My Attendance %" active={pathname === '/student/attendance'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
            <SidebarNavLink href="/student/history" icon={<ClipboardList className="w-4 h-4" />} label="Attendance History" active={pathname === '/student/history'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
            <SidebarNavLink href="/student/profile" icon={<Users className="w-4 h-4" />} label="My Profile" active={pathname === '/student/profile'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
          </div>
        )}

        {/* 4. PARENT NAVIGATION */}
        {role === 'PARENT' && (
          <div className="space-y-0.5">
            {(!collapsed || mobileOpen) && (
              <p className="px-2 text-[9px] font-extrabold uppercase tracking-wider text-blue-600">
                Parent Portal
              </p>
            )}
            <SidebarNavLink href="/parent/attendance" icon={<Users className="w-4 h-4" />} label="Child Attendance" active={pathname === '/parent/attendance'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
          </div>
        )}

        {!role && (
          <div className="space-y-0.5">
            {(!collapsed || mobileOpen) && (
              <p className="px-2 text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                Portal Access
              </p>
            )}
            <SidebarNavLink href="/login" icon={<Lock className="w-4 h-4" />} label="Sign In / Portal Login" active={pathname === '/login'} collapsed={collapsed && !mobileOpen} onClick={closeMobile} />
          </div>
        )}
      </div>

      {/* Footer Info */}
      {(!collapsed || mobileOpen) && (
        <div className="p-2.5 m-2 rounded-lg border border-blue-100 bg-blue-50/50 text-[10px] shrink-0">
          <p className="font-bold text-blue-900">{role ? `${role} Role Active` : 'SAMS Portal'}</p>
          <p className="text-[9px] text-blue-600 font-semibold">Strict Role Security Guard</p>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {mobileOpen && (
        <div
          onClick={closeMobile}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs md:hidden animate-fadeIn"
        />
      )}

      {/* Mobile Slide-over Drawer */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-2xl transition-transform duration-200 ease-in-out md:hidden border-r border-slate-200",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {sidebarContent}
      </aside>

      {/* Desktop Sticky Sidebar */}
      <aside
        className={cn(
          "hidden md:flex flex-col h-screen border-r border-slate-200 bg-white transition-all duration-150 z-30 shrink-0 shadow-xs",
          collapsed ? "w-14" : "w-52"
        )}
      >
        {sidebarContent}
      </aside>
    </>
  );
}

function SidebarNavLink({
  href,
  icon,
  label,
  active,
  collapsed,
  onClick,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
  collapsed: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-bold transition-all",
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
