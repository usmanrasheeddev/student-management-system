'use client';

import { useState, Suspense } from 'react';
import { useQuery } from '@tanstack/react-query';
import { teacherService } from '@/services/teacher.service';
import { useSearchParams } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ExportButton } from '@/components/reports/export-button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { BarChart3 } from 'lucide-react';

export const dynamic = 'force-dynamic';

function TeacherReportsContent() {
  const searchParams = useSearchParams();
  const initialClassId = searchParams.get('classSectionId') || '';

  const [selectedClassId, setSelectedClassId] = useState(initialClassId);

  const { data: classesData } = useQuery({
    queryKey: ['teacherClassesReports'],
    queryFn: () => teacherService.getAssignedClasses(),
  });

  const classes = classesData?.data?.classes || [];

  if (!selectedClassId && classes.length > 0) {
    setSelectedClassId(classes[0].id);
  }

  const { data: reportData, isLoading } = useQuery({
    queryKey: ['classReport', selectedClassId],
    queryFn: () => teacherService.getAttendanceReport(selectedClassId),
    enabled: !!selectedClassId,
  });

  const classSectionInfo = reportData?.data?.classSection || null;
  const reportRows = reportData?.data?.reportRows || [];

  const exportData = reportRows.map((r: any) => ({
    'Student Roll Code': r.studentIdCode,
    'Student Name': r.name,
    Email: r.email,
    'Total Sessions': r.totalSessions,
    Present: r.presentCount,
    Absent: r.absentCount,
    Leave: r.leaveCount,
    'Attendance %': r.percentage,
    Status: r.status,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-primary" />
            <span>Class Attendance Reports & Export (UR-009, UR-012, FR-014, FR-023)</span>
          </h1>
          <p className="text-xs text-slate-500">
            Generate attendance percentage reports per class section and export to PDF or CSV.
          </p>
        </div>

        {reportRows.length > 0 && (
          <ExportButton
            title={`Attendance Report - ${classSectionInfo?.name || 'Class'}`}
            data={exportData}
            filename={`attendance-report-${classSectionInfo?.name || 'section'}`}
          />
        )}
      </div>

      <Card>
        <CardContent className="p-4 space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Select Class Section to Generate Report
          </label>
          <select
            value={selectedClassId}
            onChange={(e) => setSelectedClassId(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
          >
            {classes.map((c: any) => (
              <option key={c.id} value={c.id}>
                {c.name} - {c.course?.code} ({c.course?.name})
              </option>
            ))}
          </select>
        </CardContent>
      </Card>

      {isLoading ? (
        <Skeleton className="h-64 rounded-2xl" />
      ) : !classSectionInfo ? (
        <Card className="p-8 text-center text-xs text-slate-500">Select a class section above to view report.</Card>
      ) : (
        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 dark:border-slate-800">
            <div>
              <CardTitle className="text-base font-extrabold text-slate-900 dark:text-white">
                {classSectionInfo.name} • {classSectionInfo.courseName} ({classSectionInfo.courseCode})
              </CardTitle>
              <p className="text-xs text-slate-500">Teacher: {classSectionInfo.teacherName}</p>
            </div>
            <Badge variant="default" className="text-xs">{classSectionInfo.totalSessions} Total Sessions</Badge>
          </CardHeader>

          <CardContent className="p-0">
            {reportRows.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">No attendance records found for this class section.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left text-slate-700 dark:text-slate-300">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold border-b border-slate-200 dark:border-slate-700">
                    <tr>
                      <th className="p-3">Roll Code</th>
                      <th className="p-3">Student Name</th>
                      <th className="p-3 text-center">Sessions</th>
                      <th className="p-3 text-center">Present</th>
                      <th className="p-3 text-center">Absent</th>
                      <th className="p-3 text-center">Leave</th>
                      <th className="p-3 text-center">Attendance %</th>
                      <th className="p-3 text-center">Eligibility Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {reportRows.map((r: any) => (
                      <tr key={r.studentIdCode} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="p-3 font-mono font-bold text-primary">{r.studentIdCode}</td>
                        <td className="p-3 font-semibold text-slate-900 dark:text-white">{r.name}</td>
                        <td className="p-3 text-center font-mono">{r.totalSessions}</td>
                        <td className="p-3 text-center font-mono font-bold text-emerald-600">{r.presentCount}</td>
                        <td className="p-3 text-center font-mono font-bold text-rose-600">{r.absentCount}</td>
                        <td className="p-3 text-center font-mono font-bold text-amber-600">{r.leaveCount}</td>
                        <td className="p-3 text-center font-mono font-black text-sm text-slate-900 dark:text-white">{r.percentage}</td>
                        <td className="p-3 text-center">
                          <Badge variant={r.status === 'Eligible' ? 'success' : 'danger'}>
                            {r.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function TeacherReportsPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-2xl" />}>
      <TeacherReportsContent />
    </Suspense>
  );
}
