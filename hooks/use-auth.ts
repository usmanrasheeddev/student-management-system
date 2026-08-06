'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/services/auth.service';
import { LoginInput } from '@/validation/auth.schema';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function useAuth() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [authError, setAuthError] = useState<string | null>(null);

  const { data: userResponse, isLoading, isError } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => authService.getCurrentUser(),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  const loginMutation = useMutation({
    mutationFn: (data: LoginInput) => authService.login(data),
    onSuccess: (res) => {
      if (res.success) {
        setAuthError(null);
        queryClient.invalidateQueries({ queryKey: ['currentUser'] });
        router.push('/dashboard');
        router.refresh();
      } else {
        setAuthError(res.message || 'Login failed');
      }
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || err.response?.data?.error || 'Invalid credentials';
      setAuthError(msg);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.setQueryData(['currentUser'], null);
      router.push('/login');
      router.refresh();
    },
  });

  const user = userResponse?.data?.user || null;

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    isError,
    authError,
    setAuthError,
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    logout: logoutMutation.mutateAsync,
    isLoggingOut: logoutMutation.isPending,
  };
}
