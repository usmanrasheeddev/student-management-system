'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginInput } from '@/validation/auth.schema';
import { useAuth } from '@/hooks/use-auth';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Mail, Lock, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';

export function LoginForm({ defaultRole }: { defaultRole?: string }) {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoggingIn, authError, setAuthError } = useAuth();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setAuthError(null);
    await login(data);
  };

  const fillPreset = (email: string, pass: string) => {
    setValue('email', email, { shouldValidate: true });
    setValue('password', pass, { shouldValidate: true });
    setAuthError(null);
  };

  return (
    <div className="w-full space-y-5">
      {authError && (
        <div className="p-3.5 rounded-xl bg-zinc-900 text-white text-xs flex items-start gap-2.5 shadow-md">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-yellow-400" />
          <div>
            <p className="font-bold">Authentication Failed</p>
            <p className="text-[11px] opacity-90">{authError}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email Address (Required)"
          type="email"
          placeholder="e.g. admin@sams.edu, teacher@sams.edu"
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
          <span>Verify & Login</span>
        </Button>
      </form>

      {/* Reference Credentials Hint Chips */}
      <div className="pt-4 border-t border-zinc-100 space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
          Seeded Test Credentials Reference:
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => fillPreset('admin@sams.edu', 'admin123')}
            className="p-2 text-left rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-yellow-50 hover:border-yellow-400 transition-all text-xs"
          >
            <p className="font-bold text-zinc-900">Admin</p>
            <p className="text-[10px] text-zinc-500 font-mono">admin@sams.edu</p>
            <p className="text-[9px] text-zinc-400 font-mono">pass: admin123</p>
          </button>

          <button
            type="button"
            onClick={() => fillPreset('teacher@sams.edu', 'teacher123')}
            className="p-2 text-left rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-yellow-50 hover:border-yellow-400 transition-all text-xs"
          >
            <p className="font-bold text-zinc-900">Teacher</p>
            <p className="text-[10px] text-zinc-500 font-mono">teacher@sams.edu</p>
            <p className="text-[9px] text-zinc-400 font-mono">pass: teacher123</p>
          </button>

          <button
            type="button"
            onClick={() => fillPreset('student@sams.edu', 'student123')}
            className="p-2 text-left rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-yellow-50 hover:border-yellow-400 transition-all text-xs"
          >
            <p className="font-bold text-zinc-900">Student</p>
            <p className="text-[10px] text-zinc-500 font-mono">student@sams.edu</p>
            <p className="text-[9px] text-zinc-400 font-mono">pass: student123</p>
          </button>

          <button
            type="button"
            onClick={() => fillPreset('parent@sams.edu', 'password123')}
            className="p-2 text-left rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-yellow-50 hover:border-yellow-400 transition-all text-xs"
          >
            <p className="font-bold text-zinc-900">Parent</p>
            <p className="text-[10px] text-zinc-500 font-mono">parent@sams.edu</p>
            <p className="text-[9px] text-zinc-400 font-mono">pass: password123</p>
          </button>
        </div>
      </div>
    </div>
  );
}
