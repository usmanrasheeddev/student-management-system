'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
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
  const [editingTeacher, setEditingTeacher] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    teacherIdCode: '',
    department: 'Computer Science',
    designation: 'Lecturer',
    phone: '',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['adminTeachers'],
    queryFn: () => adminService.getTeachers(),
  });

  const createMutation = useMutation({
    mutationFn: (payload: any) => adminService.createTeacher(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminTeachers'] });
      setIsModalOpen(false);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminService.deleteTeacher(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminTeachers'] });
    },
  });

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      teacherIdCode: '',
      department: 'Computer Science',
      designation: 'Lecturer',
      phone: '',
    });
    setEditingTeacher(null);
  };

  const teachers = data?.data?.teachers || [];
  const filteredTeachers = teachers.filter(
    (t: any) =>
      t.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.teacherIdCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.department?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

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
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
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
                          onClick={() => deleteMutation.mutate(t.id)}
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
        <form onSubmit={handleSubmit} className="space-y-3 pt-2">
          <Input
            label="Full Name"
            placeholder="e.g. Dr. Ali Raza"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="e.g. ali@gift.edu.pk"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            required
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />

          <Input
            label="Teacher ID Code"
            placeholder="e.g. TCH-2025-010"
            required
            value={formData.teacherIdCode}
            onChange={(e) => setFormData({ ...formData, teacherIdCode: e.target.value })}
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-800 mb-1">
                Department
              </label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Computer Science">Computer Science</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Information Technology">Information Technology</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-800 mb-1">
                Designation
              </label>
              <select
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Lecturer">Lecturer</option>
                <option value="Assistant Professor">Assistant Professor</option>
                <option value="Associate Professor">Associate Professor</option>
                <option value="Professor & HOD">Professor & HOD</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <Button variant="outline" size="sm" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" isLoading={createMutation.isPending}>
              Create Teacher
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
