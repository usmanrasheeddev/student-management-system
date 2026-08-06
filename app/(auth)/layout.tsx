import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portal Login | Student Attendance Management System (SAMS)',
  description: 'Secure JWT Authentication Portal for SAMS',
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen">{children}</div>;
}
