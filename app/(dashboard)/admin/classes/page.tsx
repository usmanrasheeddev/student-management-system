'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '@/services/admin.service';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createClassSectionSchema, CreateClassSectionInput } from '@/validation/admin.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Modal } from '@/components/ui/modal';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus, School, Trash2, RefreshCw } from 'lucide-react';

export default function ClassesPage() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { data: classesData, isLoading, refetch } = useQuery({
    queryKey: ['adminClasses'],
    queryFn: () => adminService.getClasses(),
  });

  const { data: coursesData } = useQuery({
    queryKey: ['adminCourses'],
    queryFn: () => adminService.getCourses(),
  });

  const { data: teachersData } = useQuery({
    queryKey: ['adminTeachers'],
    queryFn: () => adminService.getTeachers(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateClassSectionInput>({
    resolver: zodResolver(createClassSectionSchema),
  });

  const createMutation = useMutation({
    mutationFn: (formData: CreateClassSectionInput) => adminService.createClass(formData),
    onSuccess: (res) => {
      if (res.success) {
        setIsModalOpen(false);
        reset();
        setErrorMsg(null);
        queryClient.invalidateQueries({ queryKey: ['adminClasses'] });
      } else {
        setErrorMsg(res.message);
      }
    },
    onError: (err: any) => {
      setErrorMsg(err.response?.data?.message || 'Failed to create class section');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteClass(id),
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ['adminClasses'] });
      } else {
        alert(res.message || 'Failed to delete class section');
      }
    },
    onError: (err: any) => {
      alert(err.response?.data?.message || 'Failed to delete class section');
    },
  });

  const onSubmit = (formData: CreateClassSectionInput) => {
    setErrorMsg(null);
    createMutation.mutate(formData);
  };

  const classes = classesData?.data?.classes || [];
  const courses = coursesData?.data?.courses || [];
  const teachers = teachersData?.data?.teachers || [];

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <School className="w-5 h-5 text-blue-600" />
            <span>Class Sections</span>
          </h1>
          <p className="text-xs font-semibold text-slate-600">
            Create class sections, assign dedicated faculty members and university courses.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => refetch()} className="font-bold">
            <RefreshCw className="w-3.5 h-3.5 text-blue-600" />
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsModalOpen(true)}
            className="gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Create Class Section</span>
          </Button>
        </div>
      </div>

      {/* Visual Image Cards Grid for Class Sections */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Skeleton className="h-44 rounded-xl" />
          <Skeleton className="h-44 rounded-xl" />
          <Skeleton className="h-44 rounded-xl" />
        </div>
      ) : classes.length === 0 ? (
        <Card className="p-8 text-center text-xs font-semibold text-slate-600">No class sections configured.</Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {classes.map((cls: any) => (
            <Card key={cls.id} className="overflow-hidden hover:border-blue-400 hover:shadow-md transition-all group flex flex-col justify-between">
              <div>
                {/* Embedded Campus Image Header */}
                <div className="h-28 bg-cover bg-center relative" style={{ backgroundImage: `url('/campus_header.jpg')` }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3.5 flex items-end justify-between">
                    <div>
                      <Badge variant="default" className="text-[10px] font-black bg-blue-600 text-white shadow-xs">
                        {cls.course?.code || 'CS-301'}
                      </Badge>
                      <h3 className="text-base font-black text-white leading-tight mt-0.5">{cls.name}</h3>
                    </div>
                    <span className="text-[10px] font-bold text-slate-200 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700">
                      Sem {cls.semester}
                    </span>
                  </div>
                </div>

                <CardContent className="p-4 space-y-3">
                  <p className="text-xs font-extrabold text-slate-900">{cls.course?.name}</p>

                  <div className="space-y-1.5 text-xs pt-2 border-t border-slate-100">
                    <p className="font-semibold text-slate-800">
                      <strong className="text-slate-900">Faculty Teacher:</strong> {cls.teacher?.user?.name || 'Unassigned'}
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                      <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                        <p className="text-[10px] font-extrabold uppercase text-slate-500">Academic Year</p>
                        <p className="text-xs font-black text-slate-900">{cls.academicYear}</p>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                        <p className="text-[10px] font-extrabold uppercase text-slate-500">Enrolled</p>
                        <p className="text-xs font-black text-blue-600">{cls.enrollments?.length || 0} Students</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </div>

              <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Sessions: {cls.attendanceSessions?.length || 0} Conducted</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 p-1.5 h-7"
                  onClick={() => {
                    if (confirm(`Delete section ${cls.name}?`)) deleteMutation.mutate(cls.id);
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create Class Section Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Class Section"
        description="Link a university course to an assigned faculty teacher."
      >
        {errorMsg && <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold mb-3">{errorMsg}</div>}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <Input label="Section Name" placeholder="e.g. BSCS-6A" error={errors.name?.message} {...register('name')} />
          
          <div className="space-y-1">
            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-800">
              Select Course
            </label>
            <select
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              {...register('courseId')}
            >
              <option value="">-- Choose Course --</option>
              {courses.map((c: any) => (
                <option key={c.id} value={c.id}>{c.code} - {c.name}</option>
              ))}
            </select>
            {errors.courseId?.message && <p className="text-[11px] text-rose-600 font-semibold">{errors.courseId.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-800">
              Assign Faculty Teacher
            </label>
            <select
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              {...register('teacherId')}
            >
              <option value="">-- Choose Faculty Teacher --</option>
              {teachers.map((t: any) => (
                <option key={t.id} value={t.id}>{t.user.name} ({t.teacherIdCode})</option>
              ))}
            </select>
            {errors.teacherId?.message && <p className="text-[11px] text-rose-600 font-semibold">{errors.teacherId.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input label="Academic Year" placeholder="2025-2026" error={errors.academicYear?.message} {...register('academicYear')} />
            <Input label="Semester" type="number" placeholder="6" error={errors.semester?.message} {...register('semester')} />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" size="sm" isLoading={createMutation.isPending} className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold">
              Create Section
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

