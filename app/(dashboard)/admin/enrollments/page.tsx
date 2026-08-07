'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '@/services/admin.service';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { enrollStudentSchema, EnrollStudentInput } from '@/validation/admin.schema';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Modal } from '@/components/ui/modal';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus, UserPlus, Trash2, RefreshCw } from 'lucide-react';

export default function EnrollmentsPage() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { data: enrollData, isLoading, refetch } = useQuery({
    queryKey: ['adminEnrollments'],
    queryFn: () => adminService.getEnrollments(),
  });

  const { data: studentsData } = useQuery({
    queryKey: ['adminStudents'],
    queryFn: () => adminService.getStudents(),
  });

  const { data: classesData } = useQuery({
    queryKey: ['adminClasses'],
    queryFn: () => adminService.getClasses(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnrollStudentInput>({
    resolver: zodResolver(enrollStudentSchema),
  });

  const enrollMutation = useMutation({
    mutationFn: (formData: EnrollStudentInput) => adminService.enrollStudent(formData),
    onSuccess: (res) => {
      if (res.success) {
        setIsModalOpen(false);
        reset();
        setErrorMsg(null);
        queryClient.invalidateQueries({ queryKey: ['adminEnrollments'] });
      } else {
        setErrorMsg(res.message);
      }
    },
    onError: (err: any) => {
      setErrorMsg(err.response?.data?.message || 'Failed to enroll student');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteEnrollment(id),
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ['adminEnrollments'] });
      } else {
        alert(res.message || 'Failed to remove enrollment');
      }
    },
    onError: (err: any) => {
      alert(err.response?.data?.message || 'Failed to remove enrollment');
    },
  });

  const onSubmit = (formData: EnrollStudentInput) => {
    setErrorMsg(null);
    enrollMutation.mutate(formData);
  };

  const enrollments = enrollData?.data?.enrollments || [];
  const students = studentsData?.data?.students || [];
  const classes = classesData?.data?.classes || [];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 shadow-xs rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <UserPlus className="w-6 h-6 text-primary" />
            <span>Student Enrollments</span>
          </h1>
          <p className="text-xs text-slate-500">
            Enroll registered students into course class sections.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            <RefreshCw className="w-3.5 h-3.5" />
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4" />
            <span>Enroll Student</span>
          </Button>
        </div>
      </div>

      {isLoading ? (
        <Skeleton className="h-48 rounded-2xl" />
      ) : enrollments.length === 0 ? (
        <Card className="p-8 text-center text-xs text-slate-500 border border-slate-200 shadow-xs rounded-xl">
          No active student enrollments found.
        </Card>
      ) : (
        <Card className="overflow-hidden border border-slate-200 shadow-xs rounded-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-700">
              <thead className="bg-slate-50 text-[11px] uppercase font-bold tracking-wider text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Student Roll Code</th>
                  <th className="py-3 px-4">Student Name</th>
                  <th className="py-3 px-4">Class Section</th>
                  <th className="py-3 px-4">Course</th>
                  <th className="py-3 px-4">Enrolled On</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {enrollments.map((en: any) => (
                  <tr key={en.id} className="hover:bg-blue-50/40 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-primary">{en.student?.studentIdCode}</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">{en.student?.user?.name}</td>
                    <td className="py-3 px-4"><Badge variant="default">{en.classSection?.name}</Badge></td>
                    <td className="py-3 px-4 font-medium">{en.classSection?.course?.code} - {en.classSection?.course?.name}</td>
                    <td className="py-3 px-4 text-slate-500">{new Date(en.enrolledAt).toLocaleDateString()}</td>
                    <td className="py-3 px-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        onClick={() => {
                          if (confirm(`Remove enrollment?`)) deleteMutation.mutate(en.id);
                        }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Enroll Student in Class"
        description="Select a registered student and map them to an active class section."
      >
        {errorMsg && <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold mb-4">{errorMsg}</div>}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Select Student
            </label>
            <select
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              {...register('studentId')}
            >
              <option value="">-- Choose Student --</option>
              {students.map((s: any) => (
                <option key={s.id} value={s.id}>{s.studentIdCode} - {s.user.name} ({s.department})</option>
              ))}
            </select>
            {errors.studentId?.message && <p className="text-xs text-red-500">{errors.studentId.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Select Class Section
            </label>
            <select
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              {...register('classSectionId')}
            >
              <option value="">-- Choose Class Section --</option>
              {classes.map((c: any) => (
                <option key={c.id} value={c.id}>{c.name} ({c.course?.code} - {c.course?.name})</option>
              ))}
            </select>
            {errors.classSectionId?.message && <p className="text-xs text-red-500">{errors.classSectionId.message}</p>}
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" size="sm" isLoading={enrollMutation.isPending}>Enroll Student</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

