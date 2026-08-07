'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import {
  Menu,
  X,
  LogIn,
  LayoutDashboard,
  UserCheck,
  GraduationCap,
  BookOpen,
  School,
  UserPlus,
  Shield,
  BarChart3,
  FileCheck,
  ClipboardList,
  Search,
  Users,
  ChevronRight,
  ShieldCheck,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { Modal } from '@/components/ui/modal';

export default function HomePage() {
  const router = useRouter();
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);

  const handleRoleSelect = (rolePath: string) => {
    setIsRoleModalOpen(false);
    router.push(`/login?role=${rolePath}`);
  };

  const userRole = user?.role;

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-zinc-950 font-sans selection:bg-yellow-400 selection:text-black">
      {/* Background Image: gift_image.png */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-65 scale-105 transition-transform duration-700 pointer-events-none"
        style={{
          backgroundImage: `url('/gift_image.png')`,
        }}
      />
      
      {/* Dark Subtle Overlay for Crisp Visibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/60 pointer-events-none" />

      {/* Upper Right Corner 3-Lines Hamburger Icon */}
      <div className="absolute top-6 right-6 z-40">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-3 rounded-2xl bg-black/60 hover:bg-black/80 text-white border border-white/20 backdrop-blur-xl shadow-2xl hover:border-yellow-400 transition-all duration-200 group flex items-center gap-2"
          aria-label="Toggle All Functionalities Menu"
        >
          {isMenuOpen ? (
            <X className="w-5 h-5 text-yellow-400" />
          ) : (
            <Menu className="w-5 h-5 group-hover:text-yellow-400 transition-colors" />
          )}
          <span className="text-xs font-bold uppercase tracking-wider text-white group-hover:text-yellow-400 hidden sm:inline">
            Menu
          </span>
        </button>
      </div>

      {/* Main Body - Compact Transparent Animated Button Shifted Slightly Lower (mt-20) */}
      <div className="relative z-10 text-center space-y-4 px-4 mt-20 animate-fadeIn">
        <button
          onClick={() => setIsRoleModalOpen(true)}
          className="animated-button mx-auto"
        >
          <svg viewBox="0 0 24 24" className="arr-2" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
          </svg>
          <span className="text">LOGIN TO PORTAL</span>
          <span className="circle" />
          <svg viewBox="0 0 24 24" className="arr-1" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
          </svg>
        </button>

        <p className="text-xs font-semibold text-white/90 uppercase tracking-widest drop-shadow-md">
          GIFT University Gujranwala • SAMS
        </p>
      </div>

      {/* Role Selection Modal */}
      <Modal
        isOpen={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
        title="Select Role to Login"
        description="Choose your account role for 1-click portal entry."
      >
        <div className="space-y-3 pt-2">
          {/* Admin Option */}
          <button
            onClick={() => handleRoleSelect('ADMIN')}
            className="w-full flex items-center justify-between p-4 rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-zinc-900 text-white group-hover:bg-yellow-400 group-hover:text-black transition-colors">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm">Administrator</p>
                <p className="text-xs text-zinc-500 group-hover:text-zinc-300">System management & user security</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-yellow-400 transition-colors" />
          </button>

          {/* Teacher Option */}
          <button
            onClick={() => handleRoleSelect('TEACHER')}
            className="w-full flex items-center justify-between p-4 rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-blue-600 text-white group-hover:bg-yellow-400 group-hover:text-black transition-colors">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm">Faculty Teacher</p>
                <p className="text-xs text-zinc-500 group-hover:text-zinc-300">Mark daily attendance & reports</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-yellow-400 transition-colors" />
          </button>

          {/* Student Option */}
          <button
            onClick={() => handleRoleSelect('STUDENT')}
            className="w-full flex items-center justify-between p-4 rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-zinc-900 text-white group-hover:bg-yellow-400 group-hover:text-black transition-colors">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm">Student</p>
                <p className="text-xs text-zinc-500 group-hover:text-zinc-300">View attendance % & records</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-yellow-400 transition-colors" />
          </button>

          {/* Parent Option */}
          <button
            onClick={() => handleRoleSelect('PARENT')}
            className="w-full flex items-center justify-between p-4 rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-zinc-800 text-white group-hover:bg-yellow-400 group-hover:text-black transition-colors">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm">Parent</p>
                <p className="text-xs text-zinc-500 group-hover:text-zinc-300">Monitor child attendance summary</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-yellow-400 transition-colors" />
          </button>
        </div>
      </Modal>

      {/* Upper Right Hamburger Drawer */}
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-40 animate-fadeIn"
            onClick={() => setIsMenuOpen(false)}
          />

          <div className="fixed top-0 right-0 h-full w-full max-w-sm bg-zinc-950/95 border-l border-white/10 text-white shadow-2xl z-50 p-6 overflow-y-auto custom-scrollbar animate-fadeIn flex flex-col justify-between">
            <div className="space-y-6">
              {/* Menu Header */}
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div>
                  <h2 className="text-base font-extrabold tracking-tight text-white">
                    {userRole ? `${userRole} Navigation` : 'SAMS System Navigation'}
                  </h2>
                  <p className="text-[10px] text-yellow-400 uppercase font-bold tracking-wider">
                    GIFT University Gujranwala
                  </p>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Core Links */}
              <div className="space-y-1">
                <MenuLink
                  href="/login"
                  icon={<LogIn className="w-4 h-4 text-yellow-400" />}
                  label="Sign In / Role Selection"
                  onClick={() => setIsMenuOpen(false)}
                />
                <MenuLink
                  href="/dashboard"
                  icon={<LayoutDashboard className="w-4 h-4 text-blue-400" />}
                  label="Overview Dashboard"
                  onClick={() => setIsMenuOpen(false)}
                />
              </div>

              {/* 1. ADMINISTRATOR ROLE LINKS */}
              {(userRole === 'ADMIN' || !userRole) && (
                <div className="space-y-1.5 pt-2 border-t border-zinc-800/80">
                  <p className="px-2 text-[10px] font-extrabold uppercase tracking-wider text-yellow-400">
                    Administrator Workspace
                  </p>
                  <MenuLink href="/admin/teachers" icon={<UserCheck className="w-4 h-4" />} label="Teacher Accounts" onClick={() => setIsMenuOpen(false)} />
                  <MenuLink href="/admin/students" icon={<GraduationCap className="w-4 h-4" />} label="Student Records" onClick={() => setIsMenuOpen(false)} />
                  <MenuLink href="/admin/courses" icon={<BookOpen className="w-4 h-4" />} label="Course Catalog" onClick={() => setIsMenuOpen(false)} />
                  <MenuLink href="/admin/classes" icon={<School className="w-4 h-4" />} label="Class Sections" onClick={() => setIsMenuOpen(false)} />
                  <MenuLink href="/admin/enrollments" icon={<UserPlus className="w-4 h-4" />} label="Student Enrollments" onClick={() => setIsMenuOpen(false)} />
                  <MenuLink href="/admin/users" icon={<Shield className="w-4 h-4" />} label="User Security" onClick={() => setIsMenuOpen(false)} />
                  <MenuLink href="/admin/reports" icon={<BarChart3 className="w-4 h-4" />} label="System Reports" onClick={() => setIsMenuOpen(false)} />
                </div>
              )}

              {/* 2. TEACHER WORKSPACE LINKS */}
              {(userRole === 'TEACHER' || !userRole) && (
                <div className="space-y-1.5 pt-2 border-t border-zinc-800/80">
                  <p className="px-2 text-[10px] font-extrabold uppercase tracking-wider text-blue-400">
                    Teacher Workspace
                  </p>
                  <MenuLink href="/teacher/classes" icon={<BookOpen className="w-4 h-4" />} label="My Assigned Classes" onClick={() => setIsMenuOpen(false)} />
                  <MenuLink href="/teacher/attendance/mark" icon={<FileCheck className="w-4 h-4" />} label="Mark Daily Attendance" onClick={() => setIsMenuOpen(false)} />
                  <MenuLink href="/teacher/attendance/history" icon={<ClipboardList className="w-4 h-4" />} label="Attendance History & Edits" onClick={() => setIsMenuOpen(false)} />
                  <MenuLink href="/teacher/students/search" icon={<Search className="w-4 h-4" />} label="Search Student Directory" onClick={() => setIsMenuOpen(false)} />
                  <MenuLink href="/teacher/reports" icon={<BarChart3 className="w-4 h-4" />} label="Reports & PDF Export" onClick={() => setIsMenuOpen(false)} />
                </div>
              )}

              {/* 3. STUDENT PORTAL LINKS */}
              {(userRole === 'STUDENT' || !userRole) && (
                <div className="space-y-1.5 pt-2 border-t border-zinc-800/80">
                  <p className="px-2 text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                    Student Portal
                  </p>
                  <MenuLink href="/student/attendance" icon={<GraduationCap className="w-4 h-4" />} label="My Attendance %" onClick={() => setIsMenuOpen(false)} />
                  <MenuLink href="/student/history" icon={<ClipboardList className="w-4 h-4" />} label="Attendance History Logs" onClick={() => setIsMenuOpen(false)} />
                  <MenuLink href="/student/profile" icon={<Users className="w-4 h-4" />} label="Profile Management" onClick={() => setIsMenuOpen(false)} />
                </div>
              )}

              {/* 4. PARENT PORTAL LINKS */}
              {(userRole === 'PARENT' || !userRole) && (
                <div className="space-y-1.5 pt-2 border-t border-zinc-800/80">
                  <p className="px-2 text-[10px] font-extrabold uppercase tracking-wider text-purple-400">
                    Parent Portal
                  </p>
                  <MenuLink href="/parent/attendance" icon={<Users className="w-4 h-4" />} label="Child Attendance Summary" onClick={() => setIsMenuOpen(false)} />
                </div>
              )}
            </div>

            {/* Menu Footer */}
            <div className="pt-4 border-t border-zinc-800 text-[10px] text-zinc-500 text-center">
              GIFT University Gujranwala • SAMS System
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function MenuLink({ href, icon, label, onClick }: { href: string; icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/60 hover:bg-yellow-400 hover:text-black border border-zinc-800/80 text-xs font-semibold transition-all group"
    >
      <div className="flex items-center gap-2.5">
        <span className="shrink-0">{icon}</span>
        <span className="truncate">{label}</span>
      </div>
      <ChevronRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
    </Link>
  );
}
