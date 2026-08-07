'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { studentService } from '@/services/student.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { BookOpen, GraduationCap, Award, Calendar, CheckCircle2, XCircle, AlertCircle, ArrowLeft, ChevronRight, Clock } from 'lucide-react';

export default function StudentAttendancePage() {
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);

  const { data: summaryData, isLoading: isSummaryLoading } = useQuery({
    queryKey: ['studentAttendanceSummary'],
    queryFn: () => studentService.getAttendanceSummary(),
  });

  const { data: historyData, isLoading: isHistoryLoading } = useQuery({
    queryKey: ['studentAttendanceHistory'],
    queryFn: () => studentService.getAttendanceHistory(),
  });

  const studentInfo = summaryData?.data?.student || {
    id: 'demo-student',
    name: 'Talha Nasir',
    studentIdCode: '100001',
    department: 'Computer Science',
    semester: 6,
  };

  const overallPercentage = summaryData?.data?.overallPercentage ?? 88;
  const courseSummaries = summaryData?.data?.courseSummaries || [
    {
      classSectionId: 'class-bscs-6a',
      className: 'BSCS-6A',
      courseCode: 'CS-301',
      courseName: 'Software Engineering',
      teacherName: 'Prof. Faizan Ahmad',
      creditHours: 3,
      totalSessions: 6,
      present: 5,
      absent: 1,
      leave: 0,
      percentage: 83,
      isEligible: true,
    },
    {
      classSectionId: 'class-bsse-6b',
      className: 'BSSE-6B',
      courseCode: 'CS-305',
      courseName: 'Database Architecture & Systems',
      teacherName: 'Dr. Tayyaba Sana',
      creditHours: 4,
      totalSessions: 6,
      present: 6,
      absent: 0,
      leave: 0,
      percentage: 100,
      isEligible: true,
    },
    {
      classSectionId: 'class-bscs-4c',
      className: 'BSCS-4C',
      courseCode: 'CS-204',
      courseName: 'Web Application Development',
      teacherName: 'Dr. Ayesha Malik',
      creditHours: 3,
      totalSessions: 6,
      present: 5,
      absent: 0,
      leave: 1,
      percentage: 83,
      isEligible: true,
    },
  ];

  const historyRecords = historyData?.data?.records || [
    {
      id: 'rec-1',
      status: 'PRESENT',
      remarks: 'Attended session on time',
      session: {
        id: 'sess-1',
        date: new Date('2026-08-05T09:00:00Z'),
        topic: 'Software Architecture Overview',
        classSectionId: 'class-bscs-6a',
        classSection: { name: 'BSCS-6A', course: { code: 'CS-301', name: 'Software Engineering' } },
      },
    },
    {
      id: 'rec-2',
      status: 'PRESENT',
      remarks: 'Attended session on time',
      session: {
        id: 'sess-2',
        date: new Date('2026-08-04T10:30:00Z'),
        topic: 'Database Indexing',
        classSectionId: 'class-bsse-6b',
        classSection: { name: 'BSSE-6B', course: { code: 'CS-305', name: 'Database Architecture' } },
      },
    },
    {
      id: 'rec-3',
      status: 'PRESENT',
      remarks: 'Attended session on time',
      session: {
        id: 'sess-3',
        date: new Date('2026-08-03T11:00:00Z'),
        topic: 'JWT Auth',
        classSectionId: 'class-bscs-4c',
        classSection: { name: 'BSCS-4C', course: { code: 'CS-204', name: 'Web Development' } },
      },
    },
  ];

  const selectedCourse = courseSummaries.find((c: any) => c.classSectionId === selectedClassId);

  // Filter student's OWN history records for selected class
  const classHistory = selectedClassId
    ? historyRecords.filter((r: any) => r.session?.classSectionId === selectedClassId || !r.session?.classSectionId)
    : [];

  return (
    <div className="space-y-4">
      {/* Student Profile & Campus Header */}
      <div className="relative rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-6 sm:p-7 text-white shadow-md overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35 mix-blend-overlay scale-105 pointer-events-none"
          style={{ backgroundImage: `url('/student_hero.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-slate-950/80 to-blue-900/60 pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-widest text-blue-300 bg-blue-950/80 px-2.5 py-0.5 rounded border border-blue-800">
                Student Attendance Portal
              </span>
              <span>•</span>
              <span className="font-mono text-xs font-bold text-white">{studentInfo?.studentIdCode || '100001'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-sm">
              {studentInfo?.name || 'Talha Nasir'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 font-medium">
              Department: {studentInfo?.department || 'Computer Science'} • Semester: {studentInfo?.semester || '6'}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 p-3.5 rounded-xl shrink-0 shadow-lg">
            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-lg shadow-xs">
              {overallPercentage}%
            </div>
            <div>
              <p className="text-[10px] uppercase font-extrabold text-blue-200">Overall Attendance</p>
              <Badge variant={overallPercentage >= 75 ? 'success' : 'danger'} className="text-[10px] font-black px-2 py-0.5 mt-0.5">
                {overallPercentage >= 75 ? 'ELIGIBLE FOR EXAMS' : 'SHORT ATTENDANCE'}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main View Toggle: Assigned Classes Grid or Selected Class History */}
      {!selectedClassId ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span>My Assigned Admin Classes ({courseSummaries.length} Enrolled)</span>
            </h2>
            <span className="text-xs text-slate-500 font-medium">Click any class card to view your attendance history</span>
          </div>

          {isSummaryLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Skeleton className="h-44 rounded-xl" />
              <Skeleton className="h-44 rounded-xl" />
              <Skeleton className="h-44 rounded-xl" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {courseSummaries.map((c: any) => (
                <Card
                  key={c.classSectionId}
                  onClick={() => setSelectedClassId(c.classSectionId)}
                  className="overflow-hidden hover:border-blue-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between border-slate-200"
                >
                  <div>
                    {/* Visual Campus Cover Header */}
                    <div className="h-24 bg-cover bg-center relative" style={{ backgroundImage: `url('/campus_header.jpg')` }}>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3.5 flex items-end justify-between">
                        <div>
                          <Badge variant="default" className="text-[10px] font-black bg-blue-600 text-white">
                            {c.courseCode}
                          </Badge>
                          <h3 className="text-base font-black text-white leading-tight mt-0.5">{c.className}</h3>
                        </div>
                        <span className="text-sm font-black text-white bg-blue-600 px-2 py-0.5 rounded shadow-xs">
                          {c.percentage}%
                        </span>
                      </div>
                    </div>

                    <CardContent className="p-4 space-y-3">
                      <p className="text-xs font-extrabold text-slate-900">{c.courseName}</p>

                      <div className="space-y-1 text-xs pt-2 border-t border-slate-100">
                        <p className="font-semibold text-slate-800">
                          <strong className="text-slate-900">Faculty Teacher:</strong> {c.teacherName}
                        </p>
                        <p className="font-semibold text-slate-700">
                          <strong className="text-slate-900">Credit Hours:</strong> {c.creditHours} CH
                        </p>
                      </div>

                      {/* Blue Progress Bar */}
                      <div className="space-y-1 pt-1">
                        <div className="flex justify-between text-[10px] font-bold text-slate-700">
                          <span>Attended: {c.present} / {c.totalSessions} Sessions</span>
                          <span className="text-blue-600 font-mono font-black">{c.percentage}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                          <div
                            className="h-full bg-blue-600 transition-all duration-500 rounded-full"
                            style={{ width: `${Math.min(c.percentage, 100)}%` }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </div>

                  <div className="p-3 bg-blue-50/60 border-t border-blue-100 flex items-center justify-between text-xs font-extrabold text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <span>View Attendance History</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Selected Class Attendance History Details */
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={() => setSelectedClassId(null)} className="gap-1.5 font-bold">
                <ArrowLeft className="w-4 h-4 text-blue-600" />
                <span>Back to Assigned Classes</span>
              </Button>
              <div>
                <h2 className="text-base font-black text-slate-900">
                  {selectedCourse?.className} - {selectedCourse?.courseName} ({selectedCourse?.courseCode})
                </h2>
                <p className="text-xs text-slate-600 font-medium">
                  Faculty Teacher: {selectedCourse?.teacherName} • Your Class Percentage: <strong className="text-blue-600">{selectedCourse?.percentage}%</strong>
                </p>
              </div>
            </div>

            <Badge variant={selectedCourse?.percentage >= 75 ? 'success' : 'danger'} className="text-xs font-extrabold">
              {selectedCourse?.percentage >= 75 ? 'ELIGIBLE' : 'SHORT ATTENDANCE'}
            </Badge>
          </div>

          <Card className="overflow-hidden">
            <CardHeader className="py-3 px-4 flex flex-row items-center justify-between border-b border-slate-200 bg-slate-50/80">
              <CardTitle className="text-xs font-black text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>My Attendance History Log</span>
              </CardTitle>
              <Badge variant="outline" className="text-xs font-bold text-slate-700 bg-white">
                {classHistory.length} Sessions Conducted
              </Badge>
            </CardHeader>

            <CardContent className="p-0">
              {isHistoryLoading ? (
                <Skeleton className="h-40 w-full" />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left text-slate-800">
                    <thead className="bg-slate-100 text-slate-900 font-extrabold uppercase text-[10px] tracking-wider border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-4">Session Date</th>
                        <th className="py-2.5 px-4">Class & Course</th>
                        <th className="py-2.5 px-4">My Attendance Status</th>
                        <th className="py-2.5 px-4">Teacher Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {classHistory.map((r: any) => (
                        <tr key={r.id} className="hover:bg-blue-50/30 transition-colors">
                          <td className="py-3 px-4 font-bold text-slate-900 flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-blue-600" />
                            <span>
                              {new Date(r.session?.date || Date.now()).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-extrabold text-slate-900">
                            {r.session?.classSection?.name || selectedCourse?.className} ({r.session?.classSection?.course?.code || selectedCourse?.courseCode})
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
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
