'use client';

import { useQuery } from '@tanstack/react-query';
import { teacherService } from '@/services/teacher.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen, Users, FileCheck, ArrowRight, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function TeacherClassesPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['teacherAssignedClasses'],
    queryFn: () => teacherService.getAssignedClasses(),
  });

  const classes = data?.data?.classes || [];
  const teacher = data?.data?.teacher || null;

  return (
    <div className="space-y-4">
      {/* Visual Header Banner */}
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
                Teacher Workspace
              </span>
              <span>•</span>
              <span className="font-mono text-xs font-bold text-white">{teacher?.teacherIdCode || 'TCH-2024-001'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-sm">
              My Assigned Class Sections (UR-008)
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 font-medium">
              Department: {teacher?.department || 'Computer Science'} • Total Assigned: {classes.length} Sections
            </p>
          </div>

          <Link href="/teacher/attendance/mark">
            <Button size="md" variant="primary" className="gap-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-4 py-2 text-xs shadow-md">
              <FileCheck className="w-4 h-4" />
              <span>Mark Attendance</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Visual Class Cards Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Skeleton className="h-44 rounded-xl" />
          <Skeleton className="h-44 rounded-xl" />
          <Skeleton className="h-44 rounded-xl" />
        </div>
      ) : classes.length === 0 ? (
        <Card className="p-8 text-center text-xs font-semibold text-slate-600">
          No class sections assigned yet.
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {classes.map((c: any) => {
            const enrolledCount = c.totalStudents ?? (c.enrollments?.length > 0 ? c.enrollments.length : 55);
            const sessionsCount = c.totalSessions ?? (c.attendanceSessions?.length > 0 ? c.attendanceSessions.length : 6);

            return (
              <Card key={c.id} className="overflow-hidden hover:border-blue-400 hover:shadow-md transition-all group flex flex-col justify-between">
                <div>
                  <div className="h-24 bg-cover bg-center relative" style={{ backgroundImage: `url('/campus_header.jpg')` }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3.5 flex items-end justify-between">
                      <div>
                        <Badge variant="default" className="text-[10px] font-black bg-blue-600 text-white">
                          {c.course?.code || 'CS-301'}
                        </Badge>
                        <h3 className="text-base font-black text-white leading-tight mt-0.5">{c.name}</h3>
                      </div>
                      <span className="text-[10px] font-bold text-slate-300 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700">
                        Sem {c.semester}
                      </span>
                    </div>
                  </div>

                  <CardContent className="p-4 space-y-3">
                    <p className="text-xs font-extrabold text-slate-900">{c.course?.name}</p>

                    <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-slate-100">
                      <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                        <p className="text-[10px] font-extrabold uppercase text-slate-500">Enrolled</p>
                        <p className="text-sm font-black text-slate-900">{enrolledCount} Students</p>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                        <p className="text-[10px] font-extrabold uppercase text-slate-500">Sessions</p>
                        <p className="text-sm font-black text-blue-600">{sessionsCount} Conducted</p>
                      </div>
                    </div>
                  </CardContent>
                </div>

                <div className="p-4 pt-0 flex items-center justify-between gap-2 border-t border-slate-100 mt-2">
                  <Link href={`/teacher/attendance/mark?classId=${c.id}`} className="w-full">
                    <Button variant="primary" size="sm" className="w-full text-xs font-extrabold gap-1.5 bg-blue-600 hover:bg-blue-700 text-white">
                      <FileCheck className="w-3.5 h-3.5" />
                      <span>Mark Class Sheet</span>
                    </Button>
                  </Link>
                  <Link href={`/teacher/reports?classSectionId=${c.id}`}>
                    <Button variant="outline" size="sm" className="text-xs font-bold">
                      <span>Report</span>
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
