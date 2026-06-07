'use client';
import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import UserNav from './UserNav';
import { getUser, isAdmin } from '@/lib/auth';

export default function RoleBasedShell({ children }) {
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const user = getUser();
    setAdmin(isAdmin(user));
  }, []);

  if (admin === null) {
    return <div className="min-h-screen bg-gray-50" />;
  }

  if (admin) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="max-w-5xl mx-auto p-8">{children}</div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <UserNav />
      <main className="max-w-6xl mx-auto px-6 py-8">{children}</main>
    </div>
  );
}
