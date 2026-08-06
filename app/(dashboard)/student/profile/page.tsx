'use client';

import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { studentService } from '@/services/student.service';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { userProfileUpdateSchema, UserProfileUpdateInput } from '@/validation/auth.schema';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { User, Save, CheckCircle2 } from 'lucide-react';

export default function StudentProfilePage() {
  const queryClient = useQueryClient();
  const [msg, setMsg] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['studentProfile'],
    queryFn: () => studentService.getAttendanceSummary(),
  });

  const student = data?.data?.student || null;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserProfileUpdateInput>({
    resolver: zodResolver(userProfileUpdateSchema),
  });

  useEffect(() => {
    if (student) {
      reset({
        name: student.name || '',
        phone: student.phone || '',
        address: student.address || '',
      });
    }
  }, [student, reset]);

  const updateMutation = useMutation({
    mutationFn: (formData: UserProfileUpdateInput) => studentService.updateProfile(formData),
    onSuccess: (res) => {
      if (res.success) {
        setMsg('Profile information updated successfully!');
        queryClient.invalidateQueries({ queryKey: ['studentProfile'] });
        queryClient.invalidateQueries({ queryKey: ['currentUser'] });
        setTimeout(() => setMsg(null), 3000);
      }
    },
  });

  const onSubmit = (formData: UserProfileUpdateInput) => {
    setMsg(null);
    updateMutation.mutate(formData);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <User className="w-6 h-6 text-primary" />
          <span>Update Profile Information (UR-016, FR-028)</span>
        </h1>
        <p className="text-xs text-slate-500">
          Maintain accurate personal details and contact preferences.
        </p>
      </div>

      {msg && (
        <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <span>{msg}</span>
        </div>
      )}

      {isLoading ? (
        <Skeleton className="h-64 rounded-2xl" />
      ) : (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Personal Academic Record</CardTitle>
              <Badge variant="success">{student?.studentIdCode}</Badge>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input label="Full Name" error={errors.name?.message} {...register('name')} />
              <Input label="Email Address (ReadOnly)" value={student?.email || ''} disabled />
              
              <div className="grid grid-cols-2 gap-3">
                <Input label="Department (ReadOnly)" value={student?.department || ''} disabled />
                <Input label="Semester (ReadOnly)" value={`Semester ${student?.semester || 6}`} disabled />
              </div>

              <Input label="Phone Number" placeholder="+92 300 0000000" error={errors.phone?.message} {...register('phone')} />
              <Input label="Residential Address" placeholder="City, Country" error={errors.address?.message} {...register('address')} />

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <Button type="submit" variant="primary" size="sm" isLoading={updateMutation.isPending} className="gap-2">
                  <Save className="w-4 h-4" />
                  <span>Save Profile Changes</span>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
