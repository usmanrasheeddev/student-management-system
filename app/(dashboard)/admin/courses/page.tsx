'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '@/services/admin.service';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createCourseSchema, CreateCourseInput } from '@/validation/admin.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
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
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ['adminCourses'] });
      } else {
        alert(res.message || 'Failed to delete course');
      }
    },
    onError: (err: any) => {
      alert(err.response?.data?.message || 'Failed to delete course');
    },
  });

  const onSubmit = (formData: CreateCourseInput) => {
    setErrorMsg(null);
    createMutation.mutate(formData);
  };

  const courses = data?.data?.courses || [];

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <span>Course Catalog</span>
          </h1>
          <p className="text-xs font-semibold text-slate-600">
            Define university courses, credit hours, and departments.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => refetch()} className="font-bold">
            <RefreshCw className="w-3.5 h-3.5 text-blue-600" />
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)} className="gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs">
            <Plus className="w-4 h-4" />
            <span>Add New Course</span>
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
      ) : courses.length === 0 ? (
        <Card className="p-8 text-center text-xs font-semibold text-slate-600">No courses in catalog.</Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((c: any) => (
            <Card key={c.id} className="hover:shadow-md transition-all flex flex-col justify-between bg-white border border-slate-200">
              <CardContent className="p-5 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <Badge variant="default" className="mb-1 bg-blue-600 text-white shadow-xs">{c.code}</Badge>
                    <h3 className="font-bold text-sm text-slate-900">{c.name}</h3>
                  </div>
                  <Badge variant="outline" className="border-slate-200 text-slate-700">{c.creditHours} Credit Hrs</Badge>
                </div>

                <p className="text-xs text-slate-500 line-clamp-2">{c.description || 'No description provided.'}</p>
                <p className="text-[11px] font-semibold text-slate-700">Department: {c.department}</p>
              </CardContent>

              <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between rounded-b-2xl text-[11px] text-slate-500">
                <span className="font-semibold text-slate-600">Classes: {c.classes?.length || 0} Sections</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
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

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" size="sm" isLoading={createMutation.isPending} className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold">Create Course</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

