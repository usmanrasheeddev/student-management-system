'use client';

import { useQuery } from '@tanstack/react-query';
import { studentService } from '@/services/student.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen, GraduationCap, Award, CheckCircle2 } from 'lucide-react';

export default function StudentAttendancePage() {
  const { data, isLoading } = useQuery({
    queryKey: ['studentAttendanceSummary'],
    queryFn: () => studentService.getAttendanceSummary(),
  });

  const studentInfo = data?.data?.student || null;
  const overallPercentage = data?.data?.overallPercentage || '0.0%';
  const overallStatus = data?.data?.overallStatus || 'Eligible';
  const totalSessions = data?.data?.totalSessions || 0;
  const totalPresent = data?.data?.totalPresent || 0;
  const courses = data?.data?.courses || [];

  return (
    <div className="space-y-4">
      {/* Header Banner with Campus Overlay Image */}
      <div className="relative rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-6 sm:p-7 text-white shadow-md overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay scale-105 pointer-events-none"
          style={{ backgroundImage: `url('/campus_header.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-slate-950/80 to-blue-900/60 pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-widest text-blue-300 bg-blue-950/80 px-2.5 py-0.5 rounded border border-blue-800">
                Student Portal
              </span>
              <span>•</span>
              <span className="font-mono text-xs font-bold text-white">{studentInfo?.studentIdCode || 'STU-001'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-sm">
              {studentInfo?.name || 'Student Attendance Summary'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 font-medium">
              Department: {studentInfo?.department || 'CS'} • Semester: {studentInfo?.semester || '6'}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 p-3.5 rounded-xl shrink-0 shadow-lg">
            <div>
              <p className="text-[10px] uppercase font-bold text-blue-200">Overall Attendance</p>
              <p className="text-2xl font-black text-white leading-none">{overallPercentage}</p>
            </div>
            <Badge variant={overallStatus === 'Eligible' ? 'success' : 'danger'} className="text-xs font-black px-2.5 py-1">
              {overallStatus}
            </Badge>
          </div>
        </div>
      </div>

      {/* Visual Stat Chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4 border-l-4 border-l-blue-600">
          <p className="text-[10px] font-extrabold uppercase text-slate-500">Total Sessions</p>
          <p className="text-xl font-black text-slate-900 mt-1">{totalSessions}</p>
        </Card>

        <Card className="p-4 border-l-4 border-l-emerald-600">
          <p className="text-[10px] font-extrabold uppercase text-slate-500">Attended (Present)</p>
          <p className="text-xl font-black text-emerald-600 mt-1">{totalPresent}</p>
        </Card>

        <Card className="p-4 border-l-4 border-l-rose-600">
          <p className="text-[10px] font-extrabold uppercase text-slate-500">Absences</p>
          <p className="text-xl font-black text-rose-600 mt-1">{totalSessions - totalPresent}</p>
        </Card>

        <Card className="p-4 border-l-4 border-l-indigo-600">
          <p className="text-[10px] font-extrabold uppercase text-slate-500">Required Threshold</p>
          <p className="text-xl font-black text-indigo-600 mt-1">75.0%</p>
        </Card>
      </div>

      {/* Course Progress Cards */}
      <Card>
        <CardHeader className="py-3 px-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span>Course-by-Course Attendance % (UR-014, FR-010, FR-013)</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          {isLoading ? (
            <Skeleton className="h-40 w-full rounded-xl" />
          ) : courses.length === 0 ? (
            <div className="py-6 text-center text-xs font-semibold text-slate-600">No course enrollments found.</div>
          ) : (
            <div className="space-y-3">
              {courses.map((c: any) => {
                const numericPct = parseFloat(c.percentage);

                return (
                  <div key={c.classSectionId} className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2.5 shadow-2xs hover:border-blue-300 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div>
                        <p className="font-extrabold text-xs text-slate-900">
                          {c.courseCode} - {c.courseName}
                        </p>
                        <p className="text-xs text-slate-600 font-medium">
                          Section: {c.sectionName} • Faculty Teacher: {c.teacherName}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-base font-black font-mono text-blue-600">{c.percentage}</span>
                        <Badge variant={c.status === 'Eligible' ? 'success' : 'danger'} className="text-[10px] font-bold">
                          {c.status}
                        </Badge>
                      </div>
                    </div>

                    {/* Blue Progress Bar */}
                    <div className="w-full h-2.5 rounded-full bg-slate-100 border border-slate-200/80 overflow-hidden">
                      <div
                        className="h-full bg-blue-600 transition-all duration-500 rounded-full"
                        style={{ width: `${Math.min(numericPct, 100)}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-700 font-bold font-mono">
                      <span>{c.presentCount} Present / {c.totalSessions} Sessions</span>
                      <span>{c.absentCount} Absent • {c.leaveCount} Leave</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
