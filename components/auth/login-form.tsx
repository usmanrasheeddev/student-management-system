'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginInput } from '@/validation/auth.schema';
import { useAuth } from '@/hooks/use-auth';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Mail, Lock, Eye, EyeOff, LogIn, AlertCircle, Sparkles, UserCheck, GraduationCap, ShieldCheck, Users, CheckCircle2, School } from 'lucide-react';

const FACULTY_MEMBERS = [
  { idCode: 'TCH-2024-001', name: 'Prof. Faizan Ahmad', email: 'teacher@sams.edu', dept: 'Computer Science', desig: 'Associate Professor', assignedClass: 'BSCS-6A (Software Eng)' },
  { idCode: 'TCH-2024-002', name: 'Dr. Tayyaba Sana', email: 'tayyaba@sams.edu', dept: 'Software Engineering', desig: 'Assistant Professor', assignedClass: 'BSSE-6B (Database Arch)' },
  { idCode: 'TCH-2024-003', name: 'Prof. Muhammad Tariq', email: 'tariq@sams.edu', dept: 'Computer Science', desig: 'Professor & HOD', assignedClass: 'BSAI-8A (Artificial Intell)' },
  { idCode: 'TCH-2024-004', name: 'Dr. Ayesha Malik', email: 'ayesha@sams.edu', dept: 'Information Technology', desig: 'Assistant Professor', assignedClass: 'BSCS-4C (Web Dev)' },
  { idCode: 'TCH-2024-005', name: 'Engr. Bilal Hassan', email: 'bilal@sams.edu', dept: 'Computer Science', desig: 'Lecturer', assignedClass: 'BSSE-4A (Design Patterns)' },
  { idCode: 'TCH-2024-006', name: 'Dr. Zeeshan Ali', email: 'zeeshan@sams.edu', dept: 'Software Engineering', desig: 'Associate Professor', assignedClass: 'BSCS-2B (Data Structures)' },
];

// Demo credentials map — single source of truth
const ROLE_CREDENTIALS: Record<string, { email: string; password: string }> = {
  ADMIN: { email: 'admin@sams.edu', password: 'admin123' },
  TEACHER: { email: 'TCH-2024-001', password: 'teacher123' },
  STUDENT: { email: '100001', password: 'student123' },
  PARENT: { email: 'parent@sams.edu', password: 'parent123' },
};

export function LoginForm({ defaultRole }: { defaultRole?: string }) {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState<typeof FACULTY_MEMBERS[0] | null>(null);
  const { login, logout, isLoggingIn, authError, setAuthError } = useAuth();

  const isTeacherRole = defaultRole?.toUpperCase() === 'TEACHER';
  const normalizedRole = defaultRole?.toUpperCase() || '';

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  });

  const emailValue = watch('email');

  // Auto-fill based on URL role parameter
  useEffect(() => {
    if (normalizedRole && ROLE_CREDENTIALS[normalizedRole]) {
      const cred = ROLE_CREDENTIALS[normalizedRole];
      setValue('email', cred.email, { shouldValidate: true });
      setValue('password', cred.password, { shouldValidate: true });
      if (normalizedRole === 'TEACHER') {
        setSelectedFaculty(FACULTY_MEMBERS[0]);
      }
    }
  }, [normalizedRole, setValue]);

  const onSubmit = async (data: LoginInput) => {
    setAuthError(null);
    // Always logout any existing session first before new login
    try { await logout(); } catch (_) { /* ignore if no session */ }
    // Small delay to ensure cookie is cleared
    await new Promise(r => setTimeout(r, 100));
    await login(data);
  };

  const quickLogin = async (email: string, pass: string) => {
    setAuthError(null);
    setValue('email', email, { shouldValidate: true });
    setValue('password', pass, { shouldValidate: true });
    // Always logout any existing session first
    try { await logout(); } catch (_) { /* ignore */ }
    await new Promise(r => setTimeout(r, 100));
    await login({ email, password: pass, rememberMe: true });
  };

  const handleSelectFacultyMember = (member: typeof FACULTY_MEMBERS[0]) => {
    setSelectedFaculty(member);
    setValue('email', member.idCode, { shouldValidate: true });
    setValue('password', 'teacher123', { shouldValidate: true });
    setAuthError(null);
  };

  return (
    <div className="w-full space-y-5">
      {authError && (
        <div className="p-3.5 rounded-xl bg-zinc-900 text-white text-xs flex items-start gap-2.5 shadow-md">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-yellow-400" />
          <div>
            <p className="font-bold">Authentication Notice</p>
            <p className="text-[11px] opacity-90">{authError}</p>
          </div>
        </div>
      )}

      {/* Faculty Instructor Selection Cards (Shown when entering Teacher Login) */}
      {isTeacherRole && (
        <div className="space-y-3 pb-2 bg-blue-50/50 p-4 rounded-2xl border border-blue-200">
          <div className="flex items-center justify-between border-b border-blue-200 pb-2">
            <p className="text-xs font-black uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
              <School className="w-4 h-4 text-blue-600" />
              1. Click Your Faculty Profile Card:
            </p>
            <span className="text-[11px] text-blue-700 font-extrabold">
              {selectedFaculty ? `Selected: ${selectedFaculty.name}` : 'Click any card'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {FACULTY_MEMBERS.map((fm) => {
              const isSelected = selectedFaculty?.idCode === fm.idCode || emailValue === fm.idCode;

              return (
                <div
                  key={fm.idCode}
                  onClick={() => handleSelectFacultyMember(fm)}
                  className={`p-3 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between text-left ${
                    isSelected
                      ? 'border-blue-600 bg-white shadow-md ring-2 ring-blue-600/30'
                      : 'border-zinc-200 bg-white hover:border-blue-300 hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <p className="font-black text-xs text-zinc-900 leading-tight">{fm.name}</p>
                      <p className="text-[10px] font-bold text-blue-600 mt-0.5">{fm.desig}</p>
                    </div>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />}
                  </div>

                  <div className="mt-2 pt-2 border-t border-zinc-100 flex items-center justify-between text-[10px] font-mono">
                    <span className="font-bold text-zinc-800 bg-blue-50 px-1.5 py-0.5 rounded">ID: {fm.idCode}</span>
                    <span className="font-bold text-slate-600">{fm.assignedClass.split(' ')[0]}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {isTeacherRole && selectedFaculty && (
          <div className="p-3 rounded-xl bg-blue-900 text-white text-xs font-semibold flex items-center justify-between shadow-xs">
            <div>
              <p className="text-[10px] uppercase font-bold text-blue-300">Selected Instructor Credentials</p>
              <p className="font-black text-sm text-white">{selectedFaculty.name} ({selectedFaculty.idCode})</p>
            </div>
            <Badge variant="default" className="bg-yellow-400 text-black font-black text-[10px]">
              VERIFY BELOW
            </Badge>
          </div>
        )}

        <Input
          label="Student ID, Teacher ID, or Email Address (Required)"
          type="text"
          placeholder="e.g. 100001, TCH-2024-001, or admin@sams.edu"
          leftIcon={<Mail className="w-4 h-4" />}
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Password (Required)"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          leftIcon={<Lock className="w-4 h-4" />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-zinc-400 hover:text-zinc-700 focus:outline-none"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="flex items-center justify-between text-xs pt-0.5">
          <label className="flex items-center gap-2 cursor-pointer text-zinc-600">
            <input
              type="checkbox"
              className="rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900 h-3.5 w-3.5"
              {...register('rememberMe')}
            />
            <span>Remember session</span>
          </label>
          <a href="#" className="font-bold text-zinc-900 hover:underline">
            Forgot Password?
          </a>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          className="w-full mt-1 font-extrabold gap-2 bg-zinc-900 hover:bg-black text-white py-2.5"
          isLoading={isLoggingIn}
        >
          <LogIn className="w-4 h-4 text-yellow-400" />
          <span>
            {isTeacherRole
              ? 'Verify Credentials & Enter Faculty Dashboard'
              : `Sign In as ${normalizedRole || 'User'}`}
          </span>
        </Button>
      </form>

      {/* 1-Click Instant Demo Login Chips */}
      <div className="pt-4 border-t border-zinc-100 space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-yellow-500" />
            1-Click Instant Role Login:
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => quickLogin('admin@sams.edu', 'admin123')}
            className="p-2.5 text-left rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-900 hover:text-white transition-all text-xs group"
          >
            <p className="font-extrabold text-zinc-900 group-hover:text-yellow-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600 group-hover:text-yellow-400" />
              <span>Admin Login</span>
            </p>
            <p className="text-[10px] text-zinc-500 group-hover:text-zinc-300 font-mono">admin@sams.edu</p>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedFaculty(FACULTY_MEMBERS[0]);
              quickLogin('TCH-2024-001', 'teacher123');
            }}
            className="p-2.5 text-left rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-900 hover:text-white transition-all text-xs group"
          >
            <p className="font-extrabold text-zinc-900 group-hover:text-yellow-400 flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5 text-blue-600 group-hover:text-yellow-400" />
              <span>Faculty Login</span>
            </p>
            <p className="text-[10px] text-zinc-500 group-hover:text-zinc-300 font-mono">Prof. Faizan (TCH-2024-001)</p>
          </button>

          <button
            type="button"
            onClick={() => quickLogin('100001', 'student123')}
            className="p-2.5 text-left rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-900 hover:text-white transition-all text-xs group"
          >
            <p className="font-extrabold text-zinc-900 group-hover:text-yellow-400 flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5 text-blue-600 group-hover:text-yellow-400" />
              <span>Student Login</span>
            </p>
            <p className="text-[10px] text-zinc-500 group-hover:text-zinc-300 font-mono">ID: 100001</p>
          </button>

          <button
            type="button"
            onClick={() => quickLogin('parent@sams.edu', 'parent123')}
            className="p-2.5 text-left rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-900 hover:text-white transition-all text-xs group"
          >
            <p className="font-extrabold text-zinc-900 group-hover:text-yellow-400 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-blue-600 group-hover:text-yellow-400" />
              <span>Parent Login</span>
            </p>
            <p className="text-[10px] text-zinc-500 group-hover:text-zinc-300 font-mono">parent@sams.edu</p>
          </button>
        </div>
      </div>
    </div>
  );
}
