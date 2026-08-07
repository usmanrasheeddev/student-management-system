'use client';

import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services/admin.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ExportButton } from '@/components/reports/export-button';
import { Skeleton } from '@/components/ui/skeleton';
import { BarChart3, Database, School, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function AdminReportsPage() {
  const { data: statsData, isLoading: isStatsLoading } = useQuery({
    queryKey: ['adminStats'],
    queryFn: () => adminService.getStats(),
  });

  const { data: classesData, isLoading: isClassesLoading } = useQuery({
    queryKey: ['adminClasses'],
    queryFn: () => adminService.getClasses(),
  });

  const stats = statsData?.data || {};
  const classes = classesData?.data?.classes || [];

  const summaryExportData = classes.map((c: any) => ({
    'Class Section': c.name,
    Course: `${c.course?.code} - ${c.course?.name}`,
    Teacher: c.teacher?.user?.name || 'N/A',
    'Enrolled Students': c.enrollments?.length || 0,
    'Total Sessions': c.attendanceSessions?.length || 0,
    'Academic Year': c.academicYear,
  }));

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 shadow-xs rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-primary" />
            <span>Attendance Reports</span>
          </h1>
          <p className="text-xs text-slate-500">
            System-wide attendance statistics, section summaries, and export capabilities.
          </p>
        </div>

        <ExportButton title="University System Attendance Summary" data={summaryExportData} filename="university-attendance-summary" />
      </div>

      {/* Stats Summary Row */}
      {isStatsLoading ? (
        <Skeleton className="h-28 rounded-2xl" />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border border-slate-200 shadow-xs rounded-xl">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-primary">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Total Enrolled</p>
                <p className="text-xl font-black text-slate-900">{stats.totalStudents || 0}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-slate-200 shadow-xs rounded-xl">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600">
                <School className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Class Sections</p>
                <p className="text-xl font-black text-slate-900">{stats.totalClasses || 0}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-slate-200 shadow-xs rounded-xl">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-600">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Total Sessions</p>
                <p className="text-xl font-black text-slate-900">{stats.totalSessions || 0}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-slate-200 shadow-xs rounded-xl">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Avg Attendance</p>
                <p className="text-xl font-black text-emerald-600">{stats.avgAttendance || 100}%</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Class Sections Report Table */}
      {isClassesLoading ? (
        <Skeleton className="h-64 rounded-2xl" />
      ) : (
        <Card className="overflow-hidden border border-slate-200 shadow-xs rounded-xl">
          <CardHeader className="border-b border-slate-100 p-4">
            <CardTitle className="text-base flex items-center gap-2 text-slate-900">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>Active Class Sections Report Breakdown</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-700">
                <thead className="bg-slate-50 text-[11px] uppercase font-bold tracking-wider text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Section Name</th>
                    <th className="py-3 px-4">Course</th>
                    <th className="py-3 px-4">Assigned Faculty</th>
                    <th className="py-3 px-4">Enrolled Students</th>
                    <th className="py-3 px-4">Sessions Conducted</th>
                    <th className="py-3 px-4">Academic Year</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {classes.map((c: any) => (
                    <tr key={c.id} className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-3 px-4 font-bold text-primary">{c.name}</td>
                      <td className="py-3 px-4 font-medium">{c.course?.code} - {c.course?.name}</td>
                      <td className="py-3 px-4 font-semibold text-slate-900">{c.teacher?.user?.name || 'N/A'}</td>
                      <td className="py-3 px-4 font-mono">{c.enrollments?.length || 0} Students</td>
                      <td className="py-3 px-4 font-mono">{c.attendanceSessions?.length || 0} Sessions</td>
                      <td className="py-3 px-4 text-slate-500">{c.academicYear}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

