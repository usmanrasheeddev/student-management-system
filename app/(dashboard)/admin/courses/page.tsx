'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '@/services/admin.service';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createCourseSchema, CreateCourseInput } from '@/validation/admin.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Modal } from '@/components/ui/modal';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus, BookOpen, Trash2, RefreshCw } from 'lucide-react';

export default function CoursesPage() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['adminCourses'],
    queryFn: () => adminService.getCourses(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCourseInput>({
    resolver: zodResolver(createCourseSchema),
  });

  const createMutation = useMutation({
    mutationFn: (formData: CreateCourseInput) => adminService.createCourse(formData),
    onSuccess: (res) => {
      if (res.success) {
        setIsModalOpen(false);
        reset();
        setErrorMsg(null);
        queryClient.invalidateQueries({ queryKey: ['adminCourses'] });
      } else {
        setErrorMsg(res.message);
      }
    },
    onError: (err: any) => {
      setErrorMsg(err.response?.data?.message || 'Failed to create course');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteCourse(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminCourses'] });
    },
  });

  const onSubmit = (formData: CreateCourseInput) => {
    setErrorMsg(null);
    createMutation.mutate(formData);
  };

  const courses = data?.data?.courses || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" />
            <span>Course Catalog Management (UR-003, FR-004)</span>
          </h1>
          <p className="text-xs text-slate-500">
            Define university courses, credit hours, and departments.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            <RefreshCw className="w-3.5 h-3.5" />
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4" />
            <span>Add New Course</span>
          </Button>
        </div>
      </div>

      {isLoading ? (
        <Skeleton className="h-48 rounded-2xl" />
      ) : courses.length === 0 ? (
        <Card className="p-8 text-center text-xs text-slate-500">No courses in catalog.</Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((c: any) => (
            <Card key={c.id} className="hover:shadow-md transition-all flex flex-col justify-between">
              <CardContent className="p-5 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <Badge variant="default" className="mb-1">{c.code}</Badge>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{c.name}</h3>
                  </div>
                  <Badge variant="outline">{c.creditHours} Credit Hrs</Badge>
                </div>

                <p className="text-xs text-slate-500 line-clamp-2">{c.description || 'No description provided.'}</p>
                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">Department: {c.department}</p>
              </CardContent>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between rounded-b-2xl text-[11px] text-slate-500">
                <span>Classes: {c.classes?.length || 0} Sections</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                  onClick={() => {
                    if (confirm(`Delete course ${c.code}?`)) deleteMutation.mutate(c.id);
                  }}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Course"
        description="Enter course catalog information."
      >
        {errorMsg && <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold mb-4">{errorMsg}</div>}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <Input label="Course Code" placeholder="CS-301" error={errors.code?.message} {...register('code')} />
          <Input label="Course Name" placeholder="Software Engineering" error={errors.name?.message} {...register('name')} />
          <Input label="Department" placeholder="Computer Science" error={errors.department?.message} {...register('department')} />
          <Input label="Credit Hours (1-6)" type="number" placeholder="3" error={errors.creditHours?.message} {...register('creditHours')} />
          <Input label="Description (Optional)" placeholder="Course scope details..." error={errors.description?.message} {...register('description')} />

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" size="sm" isLoading={createMutation.isPending}>Create Course</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
