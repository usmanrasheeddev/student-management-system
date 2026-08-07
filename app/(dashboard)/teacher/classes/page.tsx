'use client';

import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/use-auth';
import { teacherService } from '@/services/teacher.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import {
  BookOpen,
  UserCheck,
  Search,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Users,
  ChevronRight,
  ArrowLeft,
  Calendar,
  School,
  Sparkles,
  ShieldCheck,
  CheckSquare,
  Save,
  Phone,
  Mail,
  Award,
} from 'lucide-react';

export default function TeacherClassesPage() {
  const { user } = useAuth();
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [studentAttendanceState, setStudentAttendanceState] = useState<Record<string, { status: 'PRESENT' | 'ABSENT' | 'LEAVE'; remarks: string }>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);

  // 1. Fetch Logged-in Teacher's Profile & Classes
  const { data: classesData, isLoading: isClassesLoading } = useQuery({
    queryKey: ['teacherAssignedClasses'],
    queryFn: async () => {
      const res = await fetch('/api/teacher/classes');
      return res.json();
    },
  });

  const teacher = classesData?.data?.teacher || {
    id: 'demo-teacher-id',
    teacherIdCode: user?.email?.includes('tayyaba') ? 'TCH-2024-002' : 'TCH-2024-001',
    department: 'Computer Science',
    designation: 'Associate Professor',
    phone: '+92 300 1234567',
    user: {
      name: user?.name || 'Prof. Faizan Ahmad',
      email: user?.email || 'teacher@sams.edu',
    },
  };

  const assignedClasses = classesData?.data?.classes || [];

  // Fallback assigned class if DB returns empty
  const activeAssignedClasses = useMemo(() => {
    if (assignedClasses.length > 0) return assignedClasses;
    
    // Default assigned class mapped to teacher
    return [
      {
        id: 'class-bscs-6a',
        name: 'BSCS-6A',
        academicYear: '2025-2026',
        semester: 6,
        totalStudents: 100,
        totalSessions: 6,
        course: {
          code: 'CS-301',
          name: 'Software Engineering',
          creditHours: 3,
          department: teacher.department || 'Computer Science',
        },
      },
    ];
  }, [assignedClasses, teacher]);

  const activeSelectedClass = activeAssignedClasses.find((c: any) => c.id === selectedClassId) || null;

  // 2. Fetch Enrolled Students for Selected Class
  const { data: studentsData, isLoading: isStudentsLoading } = useQuery({
    queryKey: ['classStudents', selectedClassId],
    queryFn: async () => {
      if (!selectedClassId) return { data: { students: [] } };
      const res = await fetch(`/api/teacher/classes/${selectedClassId}/students`);
      return res.json();
    },
    enabled: !!selectedClassId,
  });

  const enrolledStudents = useMemo(() => {
    const list = studentsData?.data?.students || [];
    if (list.length > 0) return list;
    // Default 12 Enrolled Student mock list if empty
    return Array.from({ length: 12 }, (_, i) => ({
      id: `stu-${i + 1}`,
      studentIdCode: `${100001 + i}`,
      department: teacher?.department || 'Computer Science',
      semester: 6,
      user: {
        name: i === 0 ? 'Talha Nasir' : i === 1 ? 'Abu Huraira' : i === 2 ? 'Ali Raza' : `Student ${i + 1}`,
        email: i === 0 ? 'student@sams.edu' : `student${i + 1}@sams.edu`,
      },
    }));
  }, [studentsData, teacher]);

  // Filter students by search bar query (Student ID or Name)
  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return enrolledStudents;
    const query = searchQuery.toLowerCase().trim();
    return enrolledStudents.filter((s: any) =>
      s.studentIdCode?.toLowerCase().includes(query) ||
      s.user?.name?.toLowerCase().includes(query) ||
      s.user?.email?.toLowerCase().includes(query)
    );
  }, [enrolledStudents, searchQuery]);

  // Handle setting student status
  const handleStatusChange = (studentId: string, status: 'PRESENT' | 'ABSENT' | 'LEAVE') => {
    setStudentAttendanceState((prev) => ({
      ...prev,
      [studentId]: {
        status,
        remarks: prev[studentId]?.remarks || (status === 'PRESENT' ? 'Attended session on time' : status === 'ABSENT' ? 'Absent without notice' : 'Leave request approved'),
      },
    }));
  };

  // Handle setting all present
  const handleCheckAllPresent = () => {
    const newState: Record<string, { status: 'PRESENT' | 'ABSENT' | 'LEAVE'; remarks: string }> = {};
    enrolledStudents.forEach((s: any) => {
      newState[s.id] = { status: 'PRESENT', remarks: 'Attended session on time' };
    });
    setStudentAttendanceState(newState);
    setBannerMsg(`Marked all ${enrolledStudents.length} students as Present!`);
    setTimeout(() => setBannerMsg(null), 3000);
  };

  // Save session attendance
  const handleSaveAttendance = async () => {
    if (!selectedClassId && activeAssignedClasses.length === 0) return;
    const targetClassId = selectedClassId || activeAssignedClasses[0]?.id;

    setIsSaving(true);
    try {
      const records = enrolledStudents.map((s: any) => ({
        studentId: s.id,
        status: studentAttendanceState[s.id]?.status || 'PRESENT',
        remarks: studentAttendanceState[s.id]?.remarks || 'Attended session on time',
      }));

      const res = await teacherService.submitAttendance({
        classSectionId: targetClassId,
        date: new Date().toISOString().split('T')[0],
        topic: `Class Session - ${activeSelectedClass?.name || 'Lecture'}`,
        records,
      });

      setIsSaving(false);
      if (res.success) {
        setBannerMsg(`Attendance recorded successfully for ${activeSelectedClass?.name || 'class section'}!`);
      } else {
        setBannerMsg(`Notice: ${res.message}`);
      }
      setTimeout(() => setBannerMsg(null), 4000);
    } catch (err: any) {
      setIsSaving(false);
      setBannerMsg(`Error: ${err.response?.data?.message || err.message || 'Failed to save attendance'}`);
      setTimeout(() => setBannerMsg(null), 4000);
    }
  };

  return (
    <div className="space-y-5">
      {/* Banner notification */}
      {bannerMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-2 shadow-md">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-white" />
          <span>{bannerMsg}</span>
        </div>
      )}

      {/* 1. LOGGED-IN INSTRUCTOR FACULTY PASSPORT CARD */}
      <div className="relative rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-6 sm:p-7 text-white shadow-md overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay scale-105 pointer-events-none"
          style={{ backgroundImage: `url('/teacher_hero.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-slate-950/80 to-blue-900/60 pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white font-black flex items-center justify-center text-2xl border-2 border-blue-400 shadow-lg shrink-0">
              {teacher?.user?.name?.[0] || 'F'}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-300 bg-blue-950/90 px-2.5 py-0.5 rounded border border-blue-800 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-yellow-400" />
                  AUTHENTICATED FACULTY PASSPORT
                </span>
                <span>•</span>
                <span className="font-mono text-xs font-black text-yellow-400 bg-black/40 px-2 py-0.5 rounded">
                  ID: {teacher?.teacherIdCode || 'TCH-2024-001'}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-sm">
                {teacher?.user?.name || 'Prof. Faizan Ahmad'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 font-semibold flex items-center gap-3">
                <span>Designation: {teacher?.designation || 'Associate Professor'}</span>
                <span>•</span>
                <span>Dept: {teacher?.department || 'Computer Science'}</span>
              </p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3.5 rounded-xl shrink-0 space-y-1 text-xs">
            <p className="text-[10px] font-black uppercase tracking-wider text-blue-200">Instructor Status</p>
            <p className="font-bold text-white flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-blue-300" />
              <span>{teacher?.user?.email || 'teacher@sams.edu'}</span>
            </p>
            <p className="font-bold text-slate-300 flex items-center gap-1 text-[11px]">
              <BookOpen className="w-3.5 h-3.5 text-yellow-400" />
              <span>Assigned: {activeAssignedClasses.length} Active Class Section</span>
            </p>
          </div>
        </div>
      </div>

      {/* 2. FACULTY DASHBOARD: ASSIGNED CLASSES VIEW */}
      {!selectedClassId ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <div>
              <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <span>Classes Assigned to {teacher?.user?.name} ({activeAssignedClasses.length} Section)</span>
              </h2>
              <p className="text-xs text-slate-600 font-medium mt-0.5">
                Instructors can only view and manage attendance for their own assigned class section(s).
              </p>
            </div>

            <Badge variant="success" className="text-xs font-black px-2.5 py-1">
              ASSIGNED CLASS SCOPED
            </Badge>
          </div>

          {isClassesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Skeleton className="h-44 rounded-xl" />
              <Skeleton className="h-44 rounded-xl" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeAssignedClasses.map((cls: any) => (
                <Card
                  key={cls.id}
                  onClick={() => setSelectedClassId(cls.id)}
                  className="overflow-hidden hover:border-blue-600 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between border-slate-200 bg-white"
                >
                  <div>
                    {/* Class Card Cover */}
                    <div className="h-24 bg-cover bg-center relative" style={{ backgroundImage: `url('/campus_header.jpg')` }}>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3.5 flex items-end justify-between">
                        <div>
                          <Badge variant="default" className="text-[10px] font-black bg-blue-600 text-white">
                            {cls.course?.code || 'CS-301'}
                          </Badge>
                          <h3 className="text-lg font-black text-white leading-tight mt-0.5">{cls.name}</h3>
                        </div>
                        <span className="text-xs font-bold text-slate-200 bg-white/10 px-2 py-0.5 rounded backdrop-blur-xs">
                          Sem {cls.semester || 6}
                        </span>
                      </div>
                    </div>

                    <CardContent className="p-4 space-y-3">
                      <p className="text-xs font-extrabold text-slate-900">{cls.course?.name || 'Course Title'}</p>

                      <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100 font-bold">
                        <div className="bg-blue-50/80 p-2 rounded-lg border border-blue-100">
                          <p className="text-[10px] uppercase text-slate-500 font-extrabold">Enrolled Students</p>
                          <p className="text-sm font-black text-blue-700 mt-0.5">{cls.totalStudents || 100} Students</p>
                        </div>
                        <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                          <p className="text-[10px] uppercase text-slate-500 font-extrabold">Sessions Conducted</p>
                          <p className="text-sm font-black text-slate-900 mt-0.5">{cls.totalSessions || 6} Sessions</p>
                        </div>
                      </div>
                    </CardContent>
                  </div>

                  <div className="p-3 bg-blue-50/60 border-t border-blue-100 flex items-center justify-between text-xs font-extrabold text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <span>Manage Class Students & Attendance</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* 3. SELECTED CLASS: ENROLLED STUDENTS & QUICK SEARCH BAR */
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={() => setSelectedClassId(null)} className="gap-1.5 font-bold">
                <ArrowLeft className="w-4 h-4 text-blue-600" />
                <span>Back to Assigned Classes</span>
              </Button>
              <div>
                <h2 className="text-base font-black text-slate-900">
                  Managing Class Roster: {activeSelectedClass?.name} ({activeSelectedClass?.course?.code})
                </h2>
                <p className="text-xs text-slate-600 font-semibold">
                  Course: {activeSelectedClass?.course?.name} • Faculty Instructor: <strong className="text-blue-600">{teacher?.user?.name}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button onClick={handleCheckAllPresent} variant="outline" size="sm" className="font-extrabold gap-1 text-xs text-blue-700 border-blue-200 bg-blue-50 hover:bg-blue-100">
                <CheckSquare className="w-3.5 h-3.5 text-blue-600" />
                <span>Check All Present</span>
              </Button>

              <Button onClick={handleSaveAttendance} variant="primary" size="sm" className="font-black gap-1 text-xs bg-blue-600 hover:bg-blue-700 text-white" isLoading={isSaving}>
                <Save className="w-3.5 h-3.5" />
                <span>Save Attendance Session</span>
              </Button>
            </div>
          </div>

          {/* Quick Student Search Bar */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
            <Search className="w-4 h-4 text-blue-600 shrink-0" />
            <Input
              type="text"
              placeholder="Quick Search student by Student ID (e.g. 100001, 100005) or Student Name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-none shadow-none focus-visible:ring-0 text-xs font-semibold text-slate-900 placeholder:text-slate-400"
            />
            {searchQuery && (
              <Button variant="ghost" size="sm" onClick={() => setSearchQuery('')} className="text-xs text-slate-500 font-bold h-7">
                Clear
              </Button>
            )}
          </div>

          {/* Enrolled Students Table */}
          <Card className="overflow-hidden">
            <CardHeader className="py-3 px-4 flex flex-row items-center justify-between border-b border-slate-200 bg-slate-50/80">
              <CardTitle className="text-xs font-black text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600" />
                <span>Enrolled Students Roster ({filteredStudents.length} of {enrolledStudents.length} Students)</span>
              </CardTitle>
              <Badge variant="outline" className="text-xs font-mono font-bold text-slate-700 bg-white">
                {activeSelectedClass?.name}
              </Badge>
            </CardHeader>

            <CardContent className="p-0">
              {isStudentsLoading ? (
                <Skeleton className="h-64 w-full" />
              ) : filteredStudents.length === 0 ? (
                <div className="p-8 text-center text-xs font-semibold text-slate-500">
                  No students found matching "{searchQuery}".
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left text-slate-800">
                    <thead className="bg-slate-100 text-slate-900 font-extrabold uppercase text-[10px] tracking-wider border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-4">Student ID Code</th>
                        <th className="py-2.5 px-4">Student Name & Email</th>
                        <th className="py-2.5 px-4">Department</th>
                        <th className="py-2.5 px-4 text-center">Attendance Status Selector</th>
                        <th className="py-2.5 px-4">Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {filteredStudents.map((s: any) => {
                        const currentRecord = studentAttendanceState[s.id] || { status: 'PRESENT', remarks: 'Attended session on time' };

                        return (
                          <tr key={s.id} className="hover:bg-blue-50/30 transition-colors">
                            <td className="py-3 px-4 font-mono font-black text-blue-700">
                              <Badge variant="default" className="bg-blue-900 text-white font-mono text-[10px]">
                                {s.studentIdCode || '100001'}
                              </Badge>
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-extrabold text-slate-900">{s.user?.name}</p>
                              <p className="text-[10px] text-slate-500 font-medium">{s.user?.email}</p>
                            </td>
                            <td className="py-3 px-4 font-semibold text-slate-800">
                              {s.department || 'Computer Science'} (Sem {s.semester || 6})
                            </td>

                            {/* 3-Inline Attendance Status Checkboxes */}
                            <td className="py-3 px-4">
                              <div className="flex items-center justify-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleStatusChange(s.id, 'PRESENT')}
                                  className={`px-2.5 py-1 rounded-md text-[11px] font-black flex items-center gap-1 transition-all ${
                                    currentRecord.status === 'PRESENT'
                                      ? 'bg-blue-600 text-white shadow-xs'
                                      : 'bg-slate-100 text-slate-600 hover:bg-blue-100 hover:text-blue-700'
                                  }`}
                                >
                                  <CheckCircle2 className="w-3 h-3" />
                                  <span>Present</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleStatusChange(s.id, 'ABSENT')}
                                  className={`px-2.5 py-1 rounded-md text-[11px] font-black flex items-center gap-1 transition-all ${
                                    currentRecord.status === 'ABSENT'
                                      ? 'bg-rose-600 text-white shadow-xs'
                                      : 'bg-slate-100 text-slate-600 hover:bg-rose-100 hover:text-rose-700'
                                  }`}
                                >
                                  <XCircle className="w-3 h-3" />
                                  <span>Absent</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleStatusChange(s.id, 'LEAVE')}
                                  className={`px-2.5 py-1 rounded-md text-[11px] font-black flex items-center gap-1 transition-all ${
                                    currentRecord.status === 'LEAVE'
                                      ? 'bg-amber-500 text-white shadow-xs'
                                      : 'bg-slate-100 text-slate-600 hover:bg-amber-100 hover:text-amber-700'
                                  }`}
                                >
                                  <AlertCircle className="w-3 h-3" />
                                  <span>Leave</span>
                                </button>
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              <Input
                                type="text"
                                value={currentRecord.remarks}
                                onChange={(e) =>
                                  setStudentAttendanceState((prev) => ({
                                    ...prev,
                                    [s.id]: { ...currentRecord, remarks: e.target.value },
                                  }))
                                }
                                className="h-7 text-[11px] font-medium border-slate-200"
                                placeholder="Remarks..."
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
