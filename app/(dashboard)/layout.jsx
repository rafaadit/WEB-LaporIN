import Sidebar from '@/components/Sidebar';
import AdminGuard from '@/components/AdminGuard';

export default function DashboardLayout({ children }) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="max-w-5xl mx-auto p-8">
            {children}
          </div>
        </main>
      </div>
    </AdminGuard>
  );
}
