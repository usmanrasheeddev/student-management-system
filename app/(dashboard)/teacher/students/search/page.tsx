'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { teacherService } from '@/services/teacher.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, UserCheck, GraduationCap, Mail, Phone, BookOpen } from 'lucide-react';

export default function StudentSearchPage() {
  const [query, setQuery] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['searchStudents', query],
    queryFn: () => teacherService.searchStudents(query),
    enabled: query.length > 0,
  });

  const students = data?.data?.students || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <Search className="w-6 h-6 text-primary" />
          <span>Search Student Records (UR-011, FR-022)</span>
        </h1>
        <p className="text-xs text-slate-500">
          Quickly search for students by Student ID code (e.g. STU-2024-001) or Name.
        </p>
      </div>

      <Card>
        <CardContent className="p-4 flex items-center gap-3">
          <Search className="w-5 h-5 text-primary" />
          <input
            type="text"
            placeholder="Type Student ID Code, Name, Email, or Department..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white font-bold focus:outline-none placeholder:font-normal"
          />
        </CardContent>
      </Card>

      {!query ? (
        <Card className="p-12 text-center text-xs text-slate-400 space-y-2">
          <GraduationCap className="w-8 h-8 mx-auto text-slate-300" />
          <p className="font-semibold">Enter a search query above to locate student academic profiles.</p>
        </Card>
      ) : isLoading ? (
        <Skeleton className="h-40 rounded-2xl" />
      ) : students.length === 0 ? (
        <Card className="p-8 text-center text-xs text-slate-500">Student Not Found.</Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {students.map((s: any) => (
            <Card key={s.id} className="hover:shadow-md transition-all">
              <CardHeader className="flex flex-row items-start justify-between">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">{s.user?.name}</h3>
                  <p className="text-xs font-mono text-primary font-bold">{s.studentIdCode}</p>
                </div>
                <Badge variant="success">Semester {s.semester}</Badge>
              </CardHeader>

              <CardContent className="space-y-3 text-xs">
                <div className="space-y-1.5 text-slate-600 dark:text-slate-400">
                  <p><strong>Department:</strong> {s.department}</p>
                  <p><strong>Email:</strong> {s.user?.email}</p>
                  {s.phone && <p><strong>Phone:</strong> {s.phone}</p>}
                  {s.parentName && <p><strong>Parent Contact:</strong> {s.parentName} ({s.parentPhone || 'N/A'})</p>}
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <p className="font-bold text-slate-800 dark:text-slate-200 mb-1">Enrolled Courses:</p>
                  <div className="flex flex-wrap gap-1">
                    {s.enrollments?.map((e: any) => (
                      <Badge key={e.id} variant="outline" className="text-[10px]">
                        {e.classSection?.name} ({e.classSection?.course?.code})
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
