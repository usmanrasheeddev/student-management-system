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
  FileCheck,
  Search,
  BarChart3,
  Award,
  AlertTriangle,
  Mail,
  Phone,
  Clock,
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
        </div>
      </div>
    );
  }

  const role = user?.role || 'ADMIN';

  // -------------------------------------------------------------
  // 1. ADMINISTRATOR ROLE INTERFACE
  // -------------------------------------------------------------
  if (role === 'ADMIN') {
    return (
      <div className="space-y-5">
        {/* Executive Admin Campus Hero Banner */}
        <div className="relative rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-6 sm:p-7 text-white shadow-md overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay scale-105 pointer-events-none"
            style={{ backgroundImage: `url('/admin_hero.jpg')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-slate-950/80 to-blue-900/60 pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-widest text-blue-400 bg-blue-950/80 px-2.5 py-0.5 rounded border border-blue-800">
                  Administrator Executive Control
                </span>
                <span>•</span>
                {user && <RoleBadge role={user.role} />}
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-sm">
                Welcome back, {user?.name || 'Administrator'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 font-medium max-w-xl">
                GIFT University Gujranwala • System Control & Department Management
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 p-3.5 rounded-xl shrink-0 shadow-lg">
              <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black text-lg">
                GU
              </div>
              <div>
                <p className="text-xs font-extrabold text-white">GIFT Gujranwala</p>
                <p className="text-[11px] text-blue-300 font-bold uppercase tracking-wider">Executive Admin Level</p>
              </div>
            </div>
          </div>
        </div>

        {/* Executive Admin Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Card className="p-4 border-l-4 border-l-blue-600 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase">Faculty Teachers</p>
                <p className="text-lg font-black text-slate-900">10 Registered</p>
                <p className="text-[10px] text-blue-600 font-bold mt-0.5">Faculty Profiles</p>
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
                <p className="text-lg font-black text-slate-900">100 Students</p>
                <p className="text-[10px] text-indigo-600 font-bold mt-0.5">Active Enrollment</p>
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
                <p className="text-[10px] text-emerald-600 font-bold mt-0.5">Active Courses</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 border-l-4 border-l-purple-600 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 shrink-0">
                <ClipboardList className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase">Attendance Logs</p>
                <p className="text-lg font-black text-slate-900">2,400+ Records</p>
                <p className="text-[10px] text-purple-600 font-bold mt-0.5">System Audit</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Administrator Quick Action Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="overflow-hidden group hover:border-blue-300 transition-all">
            <div className="h-28 bg-cover bg-center relative" style={{ backgroundImage: `url('/admin_hero.jpg')` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent p-4 flex items-end">
                <span className="text-xs font-black uppercase text-white tracking-wider flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-blue-400" />
                  Teacher Management
                </span>
              </div>
            </div>
            <CardContent className="p-4 space-y-3">
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Create faculty accounts, assign department designations, and manage teacher credentials.
              </p>
              <Link
                href="/admin/teachers"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 group-hover:translate-x-1 transition-all"
              >
                <span>Faculty Directory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          <Card className="overflow-hidden group hover:border-blue-300 transition-all">
            <div className="h-28 bg-cover bg-center relative" style={{ backgroundImage: `url('/campus_header.jpg')` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent p-4 flex items-end">
                <span className="text-xs font-black uppercase text-white tracking-wider flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-blue-400" />
                  Student Directory
                </span>
              </div>
            </div>
            <CardContent className="p-4 space-y-3">
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Register new student profiles, generate roll codes (`STU-2024-*`), and store parent contacts.
              </p>
              <Link
                href="/admin/students"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 group-hover:translate-x-1 transition-all"
              >
                <span>Student Directory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          <Card className="overflow-hidden group hover:border-blue-300 transition-all">
            <div className="h-28 bg-cover bg-center relative" style={{ backgroundImage: `url('/student_hero.jpg')` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent p-4 flex items-end">
                <span className="text-xs font-black uppercase text-white tracking-wider flex items-center gap-1.5">
                  <School className="w-4 h-4 text-blue-400" />
                  Class Sections
                </span>
              </div>
            </div>
            <CardContent className="p-4 space-y-3">
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Configure class sections (`BSCS-6A`, `BSSE-6B`), assign courses, and link faculty teachers.
              </p>
              <Link
                href="/admin/classes"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 group-hover:translate-x-1 transition-all"
              >
                <span>Class Sections</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 2. TEACHER ROLE INTERFACE
  // -------------------------------------------------------------
  if (role === 'TEACHER') {
    return (
      <div className="space-y-5">
        {/* Digital Tech Classroom Hero Banner */}
        <div className="relative rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-6 sm:p-7 text-white shadow-md overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay scale-105 pointer-events-none"
            style={{ backgroundImage: `url('/teacher_hero.jpg')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-slate-950/80 to-blue-900/60 pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-widest text-blue-300 bg-blue-950/80 px-2.5 py-0.5 rounded border border-blue-800">
                  Faculty Workspace
                </span>
                <span>•</span>
                {user && <RoleBadge role={user.role} />}
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-sm">
                Welcome back, {user?.name || 'Professor'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 font-medium max-w-xl">
                Mark daily classroom attendance, review section history, and generate PDF report summaries.
              </p>
            </div>

            <Link href="/teacher/attendance/mark">
              <button className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-lg flex items-center gap-2 transition-all">
                <FileCheck className="w-4 h-4" />
                <span>Mark Attendance Now</span>
              </button>
            </Link>
          </div>
        </div>

        {/* Teacher Quick Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Card className="p-4 border-l-4 border-l-blue-600">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase">Assigned Sections</p>
                <p className="text-base font-black text-slate-900">BSCS-6A, BSSE-6B</p>
                <p className="text-[10px] text-blue-600 font-bold mt-0.5">Computer Science Dept</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 border-l-4 border-l-emerald-600">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase">Fast Checkbox List</p>
                <p className="text-base font-black text-slate-900">3 Inline Options</p>
                <p className="text-[10px] text-emerald-600 font-bold mt-0.5">Present / Absent / Leave</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 border-l-4 border-l-purple-600">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase">PDF Export Tool</p>
                <p className="text-base font-black text-slate-900">Attendance Reports</p>
                <p className="text-[10px] text-purple-600 font-bold mt-0.5">1-Click Downloads</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Teacher Workspaces Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="overflow-hidden group hover:border-blue-300 transition-all">
            <div className="h-32 bg-cover bg-center relative" style={{ backgroundImage: `url('/teacher_hero.jpg')` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent p-4 flex items-end justify-between">
                <span className="text-xs font-black uppercase text-white tracking-wider flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-blue-400" />
                  Inline Checkbox Sheet
                </span>
                <Badge variant="default" className="bg-blue-600 text-white font-bold text-[10px]">
                  Daily Marking
                </Badge>
              </div>
            </div>
            <CardContent className="p-4 space-y-3">
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Mark student attendance row-by-row using 3 inline checkboxes (`[ ] Present`, `[ ] Absent`, `[ ] Leave`) plus 1-click `Check All Present`.
              </p>
              <Link
                href="/teacher/attendance/mark"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 group-hover:translate-x-1 transition-all"
              >
                <span>Open Marking Sheet</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>

          <Card className="overflow-hidden group hover:border-blue-300 transition-all">
            <div className="h-32 bg-cover bg-center relative" style={{ backgroundImage: `url('/campus_header.jpg')` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent p-4 flex items-end justify-between">
                <span className="text-xs font-black uppercase text-white tracking-wider flex items-center gap-1.5">
                  <ClipboardList className="w-4 h-4 text-blue-400" />
                  Attendance History & Edits
                </span>
                <Badge variant="outline" className="bg-slate-900 text-white font-bold text-[10px]">
                  Session Records
                </Badge>
              </div>
            </div>
            <CardContent className="p-4 space-y-3">
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Inspect conducted sessions, update past attendance statuses, and review class session logs.
              </p>
              <Link
                href="/teacher/attendance/history"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 group-hover:translate-x-1 transition-all"
              >
                <span>View Attendance History</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 3. STUDENT ROLE INTERFACE
  // -------------------------------------------------------------
  if (role === 'STUDENT') {
    return (
      <div className="space-y-5">
        {/* Student Campus Lifestyle Hero Banner */}
        <div className="relative rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-6 sm:p-7 text-white shadow-md overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay scale-105 pointer-events-none"
            style={{ backgroundImage: `url('/student_hero.jpg')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-slate-950/80 to-blue-900/60 pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-widest text-blue-300 bg-blue-950/80 px-2.5 py-0.5 rounded border border-blue-800">
                  Student Portal
                </span>
                <span>•</span>
                <span className="font-mono text-xs font-bold text-white">STU-2024-001</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-sm">
                Welcome back, {user?.name || 'Talha Nasir'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 font-medium max-w-xl">
                BS Computer Science • Semester 6 • GIFT University Gujranwala
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 p-3.5 rounded-xl shrink-0 shadow-lg">
              <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center font-black text-lg shadow-xs">
                88%
              </div>
              <div>
                <p className="text-xs font-extrabold text-white">Overall Attendance</p>
                <p className="text-[11px] text-emerald-300 font-bold uppercase tracking-wider">Eligible for Final Exams</p>
              </div>
            </div>
          </div>
        </div>

        {/* Student Attendance & Eligibility Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Card className="p-4 border-l-4 border-l-emerald-600">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase">Exam Eligibility</p>
                <p className="text-base font-black text-emerald-700">ELIGIBLE (88%)</p>
                <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Required Threshold: 75%</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 border-l-4 border-l-blue-600">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase">Enrolled Courses</p>
                <p className="text-base font-black text-slate-900">4 Active Courses</p>
                <p className="text-[10px] text-blue-600 font-bold mt-0.5">Software Engineering & DB</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 border-l-4 border-l-indigo-600">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase">Sessions Attended</p>
                <p className="text-base font-black text-slate-900">22 / 24 Attended</p>
                <p className="text-[10px] text-indigo-600 font-bold mt-0.5">High Academic Consistency</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Student Quick Action Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-5 space-y-3 hover:border-blue-300 transition-all">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-blue-600" />
              <h3 className="font-extrabold text-sm text-slate-900">Course-wise Attendance Percentages</h3>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              Monitor individual attendance percentages for Software Engineering, Database Architecture, and Web Development.
            </p>
            <Link href="/student/attendance" className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700">
              <span>View Attendance % Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Card>

          <Card className="p-5 space-y-3 hover:border-blue-300 transition-all">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-blue-600" />
              <h3 className="font-extrabold text-sm text-slate-900">Complete Session History</h3>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              Review full session logs, dates, topics, teacher remarks, and present/absent history timestamps.
            </p>
            <Link href="/student/history" className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700">
              <span>Inspect History Logs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 4. PARENT ROLE INTERFACE
  // -------------------------------------------------------------
  return (
    <div className="space-y-5">
      {/* Family Parent Guardian Hero Banner */}
      <div className="relative rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-6 sm:p-7 text-white shadow-md overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay scale-105 pointer-events-none"
          style={{ backgroundImage: `url('/parent_hero.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-slate-950/80 to-blue-900/60 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-widest text-blue-300 bg-blue-950/80 px-2.5 py-0.5 rounded border border-blue-800">
                Parent Guardian Portal
              </span>
              <span>•</span>
              {user && <RoleBadge role={user.role} />}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-sm">
              Welcome back, {user?.name || 'Nasir Mahmood'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 font-medium max-w-xl">
              Parent Guardian Portal • Monitoring Child Academic Progress at GIFT University
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 p-3.5 rounded-xl shrink-0 shadow-lg">
            <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black text-lg">
              GU
            </div>
            <div>
              <p className="text-xs font-extrabold text-white">Student: Talha Nasir</p>
              <p className="text-[11px] text-blue-300 font-bold uppercase tracking-wider">Roll: STU-2024-001</p>
            </div>
          </div>
        </div>
      </div>

      {/* Parent Guardian Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-5 space-y-4 border-l-4 border-l-blue-600">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              <h3 className="font-extrabold text-sm text-slate-900">Child Attendance Progress</h3>
            </div>
            <Badge variant="default" className="bg-emerald-600 text-white font-bold text-xs">
              88% Overall
            </Badge>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Your child (Talha Nasir) currently holds an 88% overall attendance record, satisfying the 75% minimum threshold for final examination entry.
          </p>
          <Link href="/parent/attendance">
            <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs flex items-center gap-1.5">
              <span>View Full Child Summary</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </Link>
        </Card>

        <Card className="p-5 space-y-4 border-l-4 border-l-amber-500">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <h3 className="font-extrabold text-sm text-slate-900">Faculty Contact & Notifications</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Receive automated SMS/Email notifications when an absence is recorded. Contact course instructors or the department head directly.
          </p>
          <div className="pt-1 text-xs space-y-1 font-semibold text-slate-800">
            <p><strong>Department HOD:</strong> Prof. Muhammad Tariq (+92 301 9876543)</p>
            <p><strong>Class In-charge:</strong> Prof. Faizan Ahmad (+92 300 1234567)</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
