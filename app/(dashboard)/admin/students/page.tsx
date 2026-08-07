'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createStudentSchema, CreateStudentInput } from '@/validation/admin.schema';
import { adminService } from '@/services/admin.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { Skeleton } from '@/components/ui/skeleton';
import { GraduationCap, Plus, Trash2, Search } from 'lucide-react';

export default function AdminStudentsPage() {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['adminStudents'],
    queryFn: () => adminService.getStudents(),
  });

  const students = data?.data?.students || [];

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CreateStudentInput>({
    resolver: zodResolver(createStudentSchema),
    defaultValues: {
      department: 'Computer Science',
      semester: 6,
    },
  });

  const createMutation = useMutation({
    mutationFn: (formData: CreateStudentInput) => adminService.createStudent(formData),
    onSuccess: (res) => {
      if (res.success) {
        setIsModalOpen(false);
        reset();
        setErrorMsg(null);
        queryClient.invalidateQueries({ queryKey: ['adminStudents'] });
      } else {
        setErrorMsg(res.message || 'Failed to create student');
      }
    },
    onError: (err: any) => {
      setErrorMsg(err.response?.data?.message || 'Failed to create student');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteStudent(id),
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ['adminStudents'] });
      } else {
        alert(res.message || 'Failed to delete student');
      }
    },
    onError: (err: any) => {
      alert(err.response?.data?.message || 'Failed to delete student');
    },
  });

  const handleOpenModal = () => {
    setErrorMsg(null);
    reset({
      name: '',
      email: '',
      password: '',
      studentIdCode: `${100001 + students.length}`,
      department: 'Computer Science',
      semester: 6,
    });
    setIsModalOpen(true);
  };

  const onSubmit = (formData: CreateStudentInput) => {
    setErrorMsg(null);
    createMutation.mutate(formData);
  };

  const filteredStudents = students.filter(
    (s: any) =>
      s.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.studentIdCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.department?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-600" />
            <span>Student Records</span>
          </h1>
          <p className="text-xs font-semibold text-slate-600">
            Register and manage student profiles, roll codes, and parent contact details.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={handleOpenModal}
          className="gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Register Student</span>
        </Button>
      </div>

      {/* Search Bar */}
      <Card className="p-3">
        <Input
          placeholder="Search by student name, roll code, or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          leftIcon={<Search className="w-4 h-4 text-slate-400" />}
        />
      </Card>

      {/* Compact Students Table */}
      <Card className="overflow-hidden">
        <CardHeader className="py-3 px-4 flex flex-row items-center justify-between border-b border-slate-200 bg-slate-50">
          <CardTitle className="text-xs font-black text-slate-900">Enrolled Students List</CardTitle>
          <Badge variant="default" className="text-xs font-bold">{filteredStudents.length} Students</Badge>
        </CardHeader>

        <CardContent className="p-0">
          {isLoading ? (
            <Skeleton className="h-40 w-full rounded" />
          ) : filteredStudents.length === 0 ? (
            <div className="p-6 text-center text-xs font-semibold text-slate-600">No student records found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-800">
                <thead className="bg-slate-50 text-[11px] uppercase font-bold tracking-wider text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Roll Code</th>
                    <th className="py-3 px-4">Student Name & Email</th>
                    <th className="py-3 px-4">Department</th>
                    <th className="py-3 px-4">Semester</th>
                    <th className="py-3 px-4">Parent Details</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white text-xs">
                  {filteredStudents.map((s: any) => (
                    <tr key={s.id} className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-2.5 px-4 font-mono font-black text-blue-600">{s.studentIdCode}</td>
                      <td className="py-2.5 px-4">
                        <p className="font-extrabold text-slate-900">{s.user?.name}</p>
                        <p className="text-[11px] text-slate-600 font-medium">{s.user?.email}</p>
                      </td>
                      <td className="py-2.5 px-4 font-bold text-slate-800">{s.department}</td>
                      <td className="py-2.5 px-4 font-mono font-bold text-slate-900">Sem {s.semester}</td>
                      <td className="py-2.5 px-4">
                        <p className="font-bold text-slate-900">{s.parentName || 'N/A'}</p>
                        <p className="text-[10px] font-mono text-slate-600">{s.parentPhone || ''}</p>
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-slate-600 hover:text-rose-600 p-1 h-7"
                          onClick={() => {
                            if (confirm(`Delete student record for ${s.user?.name}?`)) {
                              deleteMutation.mutate(s.id);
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

      {/* Add Student Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Register New Student"
        description="Fill out student registration details for GIFT University."
      >
        {errorMsg && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold mb-3">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 pt-2">
          <Input
            label="Full Name"
            placeholder="e.g. Talha Nasir"
            error={errors.name?.message}
            {...register('name')}
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="e.g. student@gift.edu.pk"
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
            label="Roll Code"
            placeholder="e.g. 100101"
            error={errors.studentIdCode?.message}
            {...register('studentIdCode')}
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

            <Input
              label="Semester (1-12)"
              type="number"
              error={errors.semester?.message}
              {...register('semester')}
            />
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
              Register Student
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
