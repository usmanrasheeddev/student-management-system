'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/services/auth.service';
import { LoginInput } from '@/validation/auth.schema';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

// Map role to the correct dashboard path
function getRoleDashboardPath(role: string): string {
  switch (role) {
    case 'ADMIN':
      return '/dashboard';
    case 'TEACHER':
      return '/dashboard';
    case 'STUDENT':
      return '/dashboard';
    case 'PARENT':
      return '/dashboard';
    default:
      return '/dashboard';
  }
}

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
      if (res.success && res.data?.user) {
        setAuthError(null);
        // Immediately set the fresh user data in the query cache
        // This prevents stale data from a previous login session
        queryClient.setQueryData(['currentUser'], res);
        // Also invalidate to trigger a background refetch
        queryClient.invalidateQueries({ queryKey: ['currentUser'] });

        const role = res.data.user.role;
        const targetPath = getRoleDashboardPath(role);

        // Use replace instead of push so back button doesn't go to login
        router.replace(targetPath);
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
      // Clear ALL cached user data immediately
      queryClient.setQueryData(['currentUser'], null);
      queryClient.removeQueries({ queryKey: ['currentUser'] });
      queryClient.clear();
      router.replace('/');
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
