import { UserRole } from './index';

export interface JWTPayload {
  sub: string;
  email: string;
  name: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

export interface AuthState {
  user: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatarUrl?: string | null;
  } | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
