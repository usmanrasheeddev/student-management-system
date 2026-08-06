'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { teacherService } from '@/services/teacher.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { Skeleton } from '@/components/ui/skeleton';
import { ClipboardList, Edit3, Calendar, RefreshCw, CheckCircle2 } from 'lucide-react';

export default function AttendanceHistoryPage() {
  const queryClient = useQueryClient();
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [recordsMap, setRecordsMap] = useState<{ [studentId: string]: 'PRESENT' | 'ABSENT' | 'LEAVE' }>({});
  const [updateMsg, setUpdateMsg] = useState<string | null>(null);

  const { data: classesData, isLoading, refetch } = useQuery({
    queryKey: ['teacherClassesHistory'],
    queryFn: () => teacherService.getAssignedClasses(),
  });

  const { data: sessionData, isLoading: isSessionLoading } = useQuery({
    queryKey: ['sessionDetails', selectedSessionId],
    queryFn: () => teacherService.getAttendanceSession(selectedSessionId!),
    enabled: !!selectedSessionId,
  });

  const updateMutation = useMutation({
    mutationFn: ({ sessionId, data }: { sessionId: string; data: any }) =>
      teacherService.updateAttendance(sessionId, data),
    onSuccess: (res) => {
      if (res.success) {
        setUpdateMsg('Attendance records updated successfully!');
        queryClient.invalidateQueries({ queryKey: ['teacherClassesHistory'] });
        setTimeout(() => {
          setSelectedSessionId(null);
          setUpdateMsg(null);
        }, 1200);
      }
    },
  });

  const classes = classesData?.data?.classes || [];
  const session = sessionData?.data?.session || null;

  const handleOpenEditModal = (sess: any) => {
    setSelectedSessionId(sess.id);
    const map: { [id: string]: 'PRESENT' | 'ABSENT' | 'LEAVE' } = {};
    if (sess.records) {
      sess.records.forEach((r: any) => {
        map[r.studentId] = r.status;
      });
    }
    setRecordsMap(map);
  };

  const handleSaveUpdate = () => {
    if (!selectedSessionId || !session) return;
    const records = session.records.map((r: any) => ({
      studentId: r.studentId,
      status: recordsMap[r.studentId] || r.status,
      remarks: r.remarks,
    }));

    updateMutation.mutate({
      sessionId: selectedSessionId,
      data: { records },
    });
  };

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-blue-600" />
            <span>Attendance History & Record Updates (UR-010, FR-009)</span>
          </h1>
          <p className="text-xs font-semibold text-slate-600">
            Review past attendance sessions and modify student records when needed.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={() => refetch()} className="gap-1.5 font-bold">
          <RefreshCw className="w-3.5 h-3.5 text-blue-600" />
          <span>Refresh</span>
        </Button>
      </div>

      {isLoading ? (
        <Skeleton className="h-64 rounded-xl" />
      ) : (
        <div className="space-y-4">
          {classes.map((cls: any) => (
            <Card key={cls.id} className="overflow-hidden">
              <CardHeader className="py-3 px-4 flex flex-row items-center justify-between border-b border-slate-200 bg-slate-50/80">
                <div className="flex items-center gap-2">
                  <Badge variant="default" className="text-xs font-bold bg-blue-600 text-white">
                    {cls.name}
                  </Badge>
                  <span className="font-extrabold text-xs text-slate-900">
                    {cls.course?.name} ({cls.course?.code})
                  </span>
                </div>
                <Badge variant="outline" className="text-[11px] font-bold text-slate-700 bg-white">
                  {cls.attendanceSessions?.length || 0} Sessions Recorded
                </Badge>
              </CardHeader>

              <CardContent className="p-0">
                {!cls.attendanceSessions || cls.attendanceSessions.length === 0 ? (
                  <p className="p-6 text-xs font-semibold text-slate-500 text-center">
                    No attendance sessions recorded for this class yet.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left text-slate-800">
                      <thead className="bg-slate-100 text-slate-900 font-extrabold uppercase text-[10px] tracking-wider border-b border-slate-200">
                        <tr>
                          <th className="py-2.5 px-4">Session Date</th>
                          <th className="py-2.5 px-4">Total Students Marked</th>
                          <th className="py-2.5 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {cls.attendanceSessions.map((sess: any) => (
                          <tr key={sess.id} className="hover:bg-blue-50/40 transition-colors">
                            <td className="py-3 px-4 font-bold text-slate-900 flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-blue-600" />
                              <span>
                                {new Date(sess.date).toLocaleDateString('en-US', {
                                  weekday: 'short',
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric',
                                })}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-mono font-extrabold text-slate-800">
                              {sess.records?.length || 0} Students Marked
                            </td>
                            <td className="py-3 px-4 text-right">
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-xs font-bold gap-1.5 border-blue-200 text-blue-700 hover:bg-blue-50"
                                onClick={() => handleOpenEditModal(sess)}
                              >
                                <Edit3 className="w-3.5 h-3.5 text-blue-600" />
                                <span>Update Records</span>
                              </Button>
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

      {/* Edit Session Modal */}
      <Modal
        isOpen={!!selectedSessionId}
        onClose={() => setSelectedSessionId(null)}
        title="Update Session Attendance Records"
        description="UR-010 / FR-009: Modify individual student attendance statuses."
      >
        {updateMsg && (
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{updateMsg}</span>
          </div>
        )}

        {isSessionLoading || !session ? (
          <Skeleton className="h-40 w-full rounded-xl" />
        ) : (
          <div className="space-y-4">
            <div className="max-h-64 overflow-y-auto space-y-2 border-t border-b border-slate-200 py-3 custom-scrollbar">
              {session.records.map((r: any) => (
                <div key={r.id} className="flex items-center justify-between text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                  <span className="font-extrabold text-slate-900">
                    {r.student?.user?.name} ({r.student?.studentIdCode})
                  </span>
                  <div className="flex items-center gap-1.5">
                    {['PRESENT', 'ABSENT', 'LEAVE'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setRecordsMap({ ...recordsMap, [r.studentId]: st as any })}
                        className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                          recordsMap[r.studentId] === st
                            ? st === 'PRESENT'
                              ? 'bg-blue-600 text-white shadow-xs'
                              : st === 'ABSENT'
                              ? 'bg-rose-600 text-white shadow-xs'
                              : 'bg-amber-500 text-white shadow-xs'
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setSelectedSessionId(null)} className="font-bold">
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                isLoading={updateMutation.isPending}
                onClick={handleSaveUpdate}
                className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold"
              >
                Save Updates
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
