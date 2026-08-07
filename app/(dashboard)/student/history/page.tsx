'use client';

import { useQuery } from '@tanstack/react-query';
import { studentService } from '@/services/student.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ClipboardList, Calendar, CheckCircle2, XCircle, AlertCircle, Clock } from 'lucide-react';

export default function StudentHistoryPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['studentHistory'],
    queryFn: () => studentService.getAttendanceHistory(),
  });

  const records = data?.data?.records || [];

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-blue-600" />
            <span>My Personal Attendance History Logs (UR-015, FR-012)</span>
          </h1>
          <p className="text-xs font-semibold text-slate-600">
            Review your own daily attendance records across all assigned admin courses.
          </p>
        </div>
      </div>

      {isLoading ? (
        <Skeleton className="h-64 rounded-xl" />
      ) : records.length === 0 ? (
        <Card className="p-8 text-center text-xs font-semibold text-slate-600">No attendance history records found.</Card>
      ) : (
        <Card className="overflow-hidden">
          <CardHeader className="py-3 px-4 border-b border-slate-200 bg-slate-50/80">
            <CardTitle className="text-xs font-black text-slate-900 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>Complete Personal Attendance Log</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-800">
                <thead className="bg-slate-100 text-slate-900 font-extrabold uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-4">Session Date</th>
                    <th className="py-2.5 px-4">Course Code & Title</th>
                    <th className="py-2.5 px-4">Class Section</th>
                    <th className="py-2.5 px-4">My Attendance Status</th>
                    <th className="py-2.5 px-4">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {records.map((r: any) => (
                    <tr key={r.id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-900 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-blue-600" />
                        <span>
                          {new Date(r.session?.date).toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-extrabold text-slate-900">
                        {r.session?.classSection?.course?.code} - {r.session?.classSection?.course?.name}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-800">
                        <Badge variant="default" className="bg-blue-600 text-white text-[10px] font-bold">
                          {r.session?.classSection?.name}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        {r.status === 'PRESENT' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black bg-blue-50 text-blue-700 border border-blue-200">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                            <span>PRESENT</span>
                          </span>
                        ) : r.status === 'ABSENT' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black bg-rose-50 text-rose-700 border border-rose-200">
                            <XCircle className="w-3.5 h-3.5 text-rose-600" />
                            <span>ABSENT</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black bg-amber-50 text-amber-700 border border-amber-200">
                            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                            <span>LEAVE</span>
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-slate-700 font-semibold">
                        {r.remarks || 'Recorded on time'}
                      </td>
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
