'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Users, GraduationCap, Calendar, CheckCircle2 } from 'lucide-react';

export default function ParentAttendancePage() {
  const { data, isLoading } = useQuery({
    queryKey: ['parentAttendance'],
    queryFn: async () => {
      const res = await axios.get('/api/parent/attendance');
      return res.data;
    },
  });

  const students = data?.data?.students || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <Users className="w-6 h-6 text-amber-500" />
          <span>Child Attendance Portal (FR-019)</span>
        </h1>
        <p className="text-xs text-slate-500">
          Monitor your registered child's daily attendance records and percentages.
        </p>
      </div>

      {isLoading ? (
        <Skeleton className="h-48 rounded-2xl" />
      ) : students.length === 0 ? (
        <Card className="p-8 text-center text-xs text-slate-500">
          No child records currently linked to your parent email.
        </Card>
      ) : (
        <div className="space-y-6">
          {students.map((child: any) => (
            <Card key={child.id}>
              <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    <span>{child.user?.name}</span>
                  </h3>
                  <p className="text-xs text-slate-500">{child.department} • Semester {child.semester}</p>
                </div>
                <Badge variant="success">{child.studentIdCode}</Badge>
              </CardHeader>

              <CardContent className="p-4 space-y-4">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Recent Attendance Logs:</p>
                {child.attendanceRecords?.length === 0 ? (
                  <p className="text-xs text-slate-400">No attendance logs available.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left text-slate-700 dark:text-slate-300">
                      <thead className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold">
                        <tr>
                          <th className="p-2.5">Date</th>
                          <th className="p-2.5">Course Section</th>
                          <th className="p-2.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {child.attendanceRecords.map((r: any) => (
                          <tr key={r.id}>
                            <td className="p-2.5">{new Date(r.session?.date).toLocaleDateString()}</td>
                            <td className="p-2.5">{r.session?.classSection?.course?.code} - {r.session?.classSection?.name}</td>
                            <td className="p-2.5">
                              <Badge variant={r.status === 'PRESENT' ? 'success' : r.status === 'ABSENT' ? 'danger' : 'warning'}>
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
          ))}
        </div>
      )}
    </div>
  );
}
