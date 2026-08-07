import type { Metadata } from 'next';
import { Sidebar } from '@/components/layout/sidebar';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { SidebarProvider } from '@/components/layout/sidebar-context';

export const metadata: Metadata = {
  title: 'Dashboard | GIFT University SAMS',
  description: 'Student Attendance Management System - GIFT University Gujranwala',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-900 font-sans">
        {/* Responsive Sidebar (Desktop Sticky / Mobile Slide-over Drawer) */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex flex-col flex-1 overflow-hidden min-w-0">
          {/* Navbar with Mobile Hamburger */}
          <Navbar />

          {/* Dynamic Page Content */}
          <main className="flex-1 overflow-y-auto p-3 sm:p-5 bg-slate-50 custom-scrollbar">
            <div className="max-w-7xl mx-auto space-y-4 animate-fadeIn">
              {children}
            </div>
          </main>

          {/* Footer */}
          <Footer />
        </div>
      </div>
    </SidebarProvider>
  );
}
