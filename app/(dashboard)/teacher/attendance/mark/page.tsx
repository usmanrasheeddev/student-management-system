'use client';

import { useState, useEffect, Suspense } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { teacherService } from '@/services/teacher.service';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { FileCheck, CheckCircle2, XCircle, AlertTriangle, Save, ArrowLeft, CheckSquare, Square } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

function MarkAttendanceForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryClient = useQueryClient();

  const initialClassId = searchParams.get('classId') || '';
  const [selectedClassId, setSelectedClassId] = useState(initialClassId);
  const [topic, setTopic] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [studentStatuses, setStudentStatuses] = useState<{ [studentId: string]: 'PRESENT' | 'ABSENT' | 'LEAVE' }>({});
  const [remarks, setRemarks] = useState<{ [studentId: string]: string }>({});
  const [alertMsg, setAlertMsg] = useState<{ type: 'error' | 'success'; message: string } | null>(null);

  // Fetch assigned classes
  const { data: classesData } = useQuery({
    queryKey: ['teacherClasses'],
    queryFn: () => teacherService.getAssignedClasses(),
  });

  const classes = classesData?.data?.classes || [];

  useEffect(() => {
    if (!selectedClassId && classes.length > 0) {
      setSelectedClassId(classes[0].id);
    }
  }, [classes, selectedClassId]);

  const { data: studentsData, isLoading: isStudentsLoading } = useQuery({
    queryKey: ['classStudents', selectedClassId],
    queryFn: () => teacherService.getClassStudents(selectedClassId),
    enabled: !!selectedClassId,
  });

  const students = studentsData?.data?.students || [];

  // Default all to PRESENT
  useEffect(() => {
    if (students.length > 0) {
      const initialMap: { [id: string]: 'PRESENT' | 'ABSENT' | 'LEAVE' } = {};
      students.forEach((s: any) => {
        if (!studentStatuses[s.id]) {
          initialMap[s.id] = 'PRESENT';
        }
      });
      setStudentStatuses((prev) => ({ ...initialMap, ...prev }));
    }
  }, [students]);

  const submitMutation = useMutation({
    mutationFn: (payload: any) => teacherService.submitAttendance(payload),
    onSuccess: (res) => {
      if (res.success) {
        setAlertMsg({ type: 'success', message: 'Attendance submitted successfully!' });
        queryClient.invalidateQueries({ queryKey: ['teacherClasses'] });
        setTimeout(() => {
          router.push('/teacher/attendance/history');
        }, 1200);
      } else {
        setAlertMsg({ type: 'error', message: res.message });
      }
    },
    onError: (err: any) => {
      setAlertMsg({ type: 'error', message: err.response?.data?.message || 'Failed to submit attendance' });
    },
  });

  const markAll = (status: 'PRESENT' | 'ABSENT' | 'LEAVE') => {
    const updated: { [id: string]: 'PRESENT' | 'ABSENT' | 'LEAVE' } = {};
    students.forEach((s: any) => {
      updated[s.id] = status;
    });
    setStudentStatuses(updated);
  };

  const setStudentStatus = (studentId: string, status: 'PRESENT' | 'ABSENT' | 'LEAVE') => {
    setStudentStatuses((prev) => ({ ...prev, [studentId]: status }));
  };

  const handleSubmit = () => {
    if (!selectedClassId) {
      setAlertMsg({ type: 'error', message: 'Please select a class section' });
      return;
    }

    const records = students.map((s: any) => ({
      studentId: s.id,
      status: studentStatuses[s.id] || 'PRESENT',
      remarks: remarks[s.id] || '',
    }));

    setAlertMsg(null);
    submitMutation.mutate({
      classSectionId: selectedClassId,
      date,
      topic,
      records,
    });
  };

  const selectedClass = classes.find((c: any) => c.id === selectedClassId);
  const presentCount = Object.values(studentStatuses).filter((st) => st === 'PRESENT').length;

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <Link href="/teacher/classes" className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline mb-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Classes</span>
          </Link>
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-blue-600" />
            <span>Mark Student Attendance (Inline Checkbox List)</span>
          </h1>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={handleSubmit}
          isLoading={submitMutation.isPending}
          className="gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 font-extrabold text-xs shadow-xs"
        >
          <Save className="w-4 h-4" />
          <span>Save Attendance</span>
        </Button>
      </div>

      {alertMsg && (
        <div
          className={`p-3.5 rounded-xl text-xs font-bold flex items-center gap-2.5 ${
            alertMsg.type === 'error'
              ? 'bg-rose-50 text-rose-800 border border-rose-200'
              : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
          }`}
        >
          {alertMsg.type === 'error' ? <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" /> : <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />}
          <span>{alertMsg.message}</span>
        </div>
      )}

      {/* Controls Card */}
      <Card>
        <CardContent className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-800">
              Select Class Section
            </label>
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            >
              {classes.map((c: any) => (
                <option key={c.id} value={c.id}>
                  {c.name} - {c.course?.code} ({c.course?.name})
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Attendance Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <Input
            label="Session Topic / Module"
            placeholder="e.g. Requirements Analysis"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </CardContent>
      </Card>

      {/* Clean Inline Checkbox Table List */}
      <Card className="overflow-hidden">
        <CardHeader className="py-3.5 px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80">
          <div>
            <CardTitle className="text-xs font-black text-slate-900">
              {selectedClass ? `${selectedClass.name} - ${selectedClass.course?.name}` : 'Student List'}
            </CardTitle>
            <p className="text-xs text-slate-700 font-medium">
              Present: <strong className="text-blue-600">{presentCount}</strong> / {students.length} Students
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => markAll('PRESENT')} className="text-xs gap-1.5 border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100">
              <CheckSquare className="w-3.5 h-3.5 text-blue-600" />
              <span>Mark All Present</span>
            </Button>
            <Button variant="outline" size="sm" onClick={() => markAll('ABSENT')} className="text-xs gap-1.5">
              <Square className="w-3.5 h-3.5 text-slate-400" />
              <span>Mark All Absent</span>
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {isStudentsLoading ? (
            <div className="p-4">
              <Skeleton className="h-40 w-full rounded-xl" />
            </div>
          ) : students.length === 0 ? (
            <div className="py-8 text-center text-xs font-semibold text-slate-600">
              No enrolled students found in this section.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-800">
                <thead className="bg-slate-100 text-slate-900 font-black uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3 w-10">#</th>
                    <th className="py-2.5 px-3">Roll Code</th>
                    <th className="py-2.5 px-3">Student Name</th>
                    <th className="py-2.5 px-4 text-center">Attendance Checkboxes (Select 1)</th>
                    <th className="py-2.5 px-3">Remarks (Optional)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 bg-white">
                  {students.map((s: any, idx: number) => {
                    const status = studentStatuses[s.id] || 'PRESENT';

                    return (
                      <tr key={s.id} className="hover:bg-blue-50/30 transition-colors">
                        <td className="py-2.5 px-3 text-slate-400 font-mono text-[11px] font-bold">{idx + 1}</td>
                        <td className="py-2.5 px-3 font-mono font-black text-blue-600">{s.studentIdCode}</td>
                        <td className="py-2.5 px-3 font-extrabold text-slate-900">{s.user?.name}</td>

                        {/* 3 Inline Checkboxes: Present / Absent / Leave */}
                        <td className="py-2.5 px-4">
                          <div className="flex items-center justify-center gap-4">
                            {/* Checkbox Present */}
                            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={status === 'PRESENT'}
                                onChange={() => setStudentStatus(s.id, 'PRESENT')}
                                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer"
                              />
                              <span className={`text-xs font-bold ${status === 'PRESENT' ? 'text-blue-700' : 'text-slate-600'}`}>
                                Present
                              </span>
                            </label>

                            {/* Checkbox Absent */}
                            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={status === 'ABSENT'}
                                onChange={() => setStudentStatus(s.id, 'ABSENT')}
                                className="h-4 w-4 rounded border-slate-300 text-rose-600 focus:ring-rose-600 cursor-pointer"
                              />
                              <span className={`text-xs font-bold ${status === 'ABSENT' ? 'text-rose-700' : 'text-slate-600'}`}>
                                Absent
                              </span>
                            </label>

                            {/* Checkbox Leave */}
                            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={status === 'LEAVE'}
                                onChange={() => setStudentStatus(s.id, 'LEAVE')}
                                className="h-4 w-4 rounded border-slate-300 text-amber-600 focus:ring-amber-600 cursor-pointer"
                              />
                              <span className={`text-xs font-bold ${status === 'LEAVE' ? 'text-amber-700' : 'text-slate-600'}`}>
                                Leave
                              </span>
                            </label>
                          </div>
                        </td>

                        <td className="py-2.5 px-3">
                          <input
                            type="text"
                            placeholder="Add remark..."
                            value={remarks[s.id] || ''}
                            onChange={(e) => setRemarks({ ...remarks, [s.id]: e.target.value })}
                            className="w-full rounded border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-900 font-medium focus:outline-none focus:border-blue-600"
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
  );
}

export default function MarkAttendancePage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-2xl" />}>
      <MarkAttendanceForm />
    </Suspense>
  );
}
