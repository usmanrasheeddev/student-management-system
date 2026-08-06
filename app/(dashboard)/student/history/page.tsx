'use client';

import { useQuery } from '@tanstack/react-query';
import { studentService } from '@/services/student.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ClipboardList, Calendar, CheckCircle2, XCircle, Clock } from 'lucide-react';

export default function StudentHistoryPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['studentHistory'],
    queryFn: () => studentService.getAttendanceHistory(),
  });

  const records = data?.data?.records || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <ClipboardList className="w-6 h-6 text-primary" />
          <span>My Complete Attendance History (UR-015, FR-012)</span>
        </h1>
        <p className="text-xs text-slate-500">
          Review daily attendance records across all enrolled courses and dates.
        </p>
      </div>

      {isLoading ? (
        <Skeleton className="h-64 rounded-2xl" />
      ) : records.length === 0 ? (
        <Card className="p-8 text-center text-xs text-slate-500">No attendance history records found.</Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-700 dark:text-slate-300">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3">Session Date</th>
                  <th className="p-3">Course Code & Name</th>
                  <th className="p-3">Class Section</th>
                  <th className="p-3">Session Topic</th>
                  <th className="p-3 text-center">My Status</th>
                  <th className="p-3">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {records.map((r: any) => (
                  <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-3 font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      <span>{new Date(r.session?.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </td>
                    <td className="p-3 font-medium">
                      {r.session?.classSection?.course?.code} - {r.session?.classSection?.course?.name}
                    </td>
                    <td className="p-3"><Badge variant="default">{r.session?.classSection?.name}</Badge></td>
                    <td className="p-3 text-slate-500">{r.session?.topic || 'N/A'}</td>
                    <td className="p-3 text-center">
                      <Badge
                        variant={
                          r.status === 'PRESENT'
                            ? 'success'
                            : r.status === 'ABSENT'
                            ? 'danger'
                            : 'warning'
                        }
                      >
                        {r.status}
                      </Badge>
                    </td>
                    <td className="p-3 text-slate-500">{r.remarks || 'None'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
