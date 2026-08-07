'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createTeacherSchema, CreateTeacherInput } from '@/validation/admin.schema';
import { adminService } from '@/services/admin.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { Skeleton } from '@/components/ui/skeleton';
import { UserCheck, Plus, Trash2, Search } from 'lucide-react';

export default function AdminTeachersPage() {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['adminTeachers'],
    queryFn: () => adminService.getTeachers(),
  });

  const teachers = data?.data?.teachers || [];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateTeacherInput>({
    resolver: zodResolver(createTeacherSchema),
    defaultValues: {
      department: 'Computer Science',
      designation: 'Lecturer',
    },
  });

  const createMutation = useMutation({
    mutationFn: (formData: CreateTeacherInput) => adminService.createTeacher(formData),
    onSuccess: (res) => {
      if (res.success) {
        setIsModalOpen(false);
        reset();
        setErrorMsg(null);
        queryClient.invalidateQueries({ queryKey: ['adminTeachers'] });
      } else {
        setErrorMsg(res.message || 'Failed to create teacher');
      }
    },
    onError: (err: any) => {
      setErrorMsg(err.response?.data?.message || 'Failed to create teacher');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteTeacher(id),
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ['adminTeachers'] });
      } else {
        alert(res.message || 'Failed to delete teacher');
      }
    },
    onError: (err: any) => {
      alert(err.response?.data?.message || 'Failed to delete teacher');
    },
  });

  const handleOpenModal = () => {
    setErrorMsg(null);
    const nextNum = (teachers.length + 1).toString().padStart(3, '0');
    reset({
      name: '',
      email: '',
      password: '',
      teacherIdCode: `TCH-2024-${nextNum}`,
      department: 'Computer Science',
      designation: 'Lecturer',
    });
    setIsModalOpen(true);
  };

  const onSubmit = (formData: CreateTeacherInput) => {
    setErrorMsg(null);
    createMutation.mutate(formData);
  };

  const filteredTeachers = teachers.filter(
    (t: any) =>
      t.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.teacherIdCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.department?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-blue-600" />
            <span>Faculty Teachers</span>
          </h1>
          <p className="text-xs font-semibold text-slate-600">
            Create, manage, and inspect faculty teacher profiles.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={handleOpenModal}
          className="gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Teacher</span>
        </Button>
      </div>

      {/* Search Bar */}
      <Card className="p-3">
        <Input
          placeholder="Search by teacher name, ID code, or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          leftIcon={<Search className="w-4 h-4 text-slate-400" />}
        />
      </Card>

      {/* Compact Teachers Table */}
      <Card className="overflow-hidden">
        <CardHeader className="py-3 px-4 flex flex-row items-center justify-between border-b border-slate-200 bg-slate-50">
          <CardTitle className="text-xs font-black text-slate-900">Registered Faculty Teachers</CardTitle>
          <Badge variant="default" className="text-xs font-bold">{filteredTeachers.length} Total</Badge>
        </CardHeader>

        <CardContent className="p-0">
          {isLoading ? (
            <Skeleton className="h-40 w-full rounded" />
          ) : filteredTeachers.length === 0 ? (
            <div className="p-6 text-center text-xs font-semibold text-slate-600">No teachers found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-800">
                <thead className="bg-slate-50 text-[11px] uppercase font-bold tracking-wider text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Teacher ID</th>
                    <th className="py-3 px-4">Name & Email</th>
                    <th className="py-3 px-4">Department</th>
                    <th className="py-3 px-4">Designation</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white text-xs">
                  {filteredTeachers.map((t: any) => (
                    <tr key={t.id} className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-2.5 px-4 font-mono font-black text-blue-600">{t.teacherIdCode}</td>
                      <td className="py-2.5 px-4">
                        <p className="font-extrabold text-slate-900">{t.user?.name}</p>
                        <p className="text-[11px] text-slate-600 font-medium">{t.user?.email}</p>
                      </td>
                      <td className="py-2.5 px-4 font-bold text-slate-800">{t.department}</td>
                      <td className="py-2.5 px-4">
                        <Badge variant="outline" className="text-[10px] font-bold text-slate-700 bg-slate-50">
                          {t.designation}
                        </Badge>
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-slate-600 hover:text-rose-600 p-1 h-7"
                          onClick={() => {
                            if (confirm(`Delete teacher record for ${t.user?.name}?`)) {
                              deleteMutation.mutate(t.id);
                            }
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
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

      {/* Add Teacher Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Faculty Teacher"
        description="Enter teacher profile details to create an active account."
      >
        {errorMsg && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold mb-3">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 pt-2">
          <Input
            label="Full Name"
            placeholder="e.g. Dr. Ali Raza"
            error={errors.name?.message}
            {...register('name')}
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="e.g. ali@gift.edu.pk"
            error={errors.email?.message}
            {...register('email')}
          />

          <Input
            label="Password (min 6 characters)"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password')}
          />

          <Input
            label="Teacher ID Code"
            placeholder="e.g. TCH-2024-011"
            error={errors.teacherIdCode?.message}
            {...register('teacherIdCode')}
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-800 mb-1">
                Department
              </label>
              <select
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                {...register('department')}
              >
                <option value="Computer Science">Computer Science</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Information Technology">Information Technology</option>
              </select>
              {errors.department?.message && (
                <p className="text-[11px] text-rose-600 font-semibold">{errors.department.message}</p>
              )}
            </div>

            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-800 mb-1">
                Designation
              </label>
              <select
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                {...register('designation')}
              >
                <option value="Lecturer">Lecturer</option>
                <option value="Assistant Professor">Assistant Professor</option>
                <option value="Associate Professor">Associate Professor</option>
                <option value="Professor & HOD">Professor & HOD</option>
              </select>
              {errors.designation?.message && (
                <p className="text-[11px] text-rose-600 font-semibold">{errors.designation.message}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <Button variant="outline" size="sm" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              type="submit"
              isLoading={createMutation.isPending}
              className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold"
            >
              Create Teacher
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
