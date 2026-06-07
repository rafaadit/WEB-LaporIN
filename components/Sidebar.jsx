'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logout, getUser } from '@/lib/auth';
import NotificationBell from './NotificationBell';
import { MapPin, LayoutDashboard, FileText, PlusCircle, Users, Tag, LogOut, ChevronRight } from 'lucide-react';

const navItems = [
  { href: '/dashboard',        label: 'Dashboard',      icon: LayoutDashboard, roles: ['admin','super_admin'] },
  { href: '/reports',        label: 'Semua Laporan',  icon: FileText,        roles: ['admin','super_admin'] },
  { href: '/reports/create',   label: 'Buat Laporan',   icon: PlusCircle,      roles: ['admin','super_admin'] },
  { href: '/admin/users',      label: 'Kelola User',    icon: Users,           roles: ['super_admin'] },
  { href: '/admin/categories', label: 'Kategori',       icon: Tag,             roles: ['admin','super_admin'] },
];

export default function Sidebar() {
  const pathname = usePathname();
  const user = getUser();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Render skeleton dulu saat SSR biar ga hydration mismatch
  if (!mounted) {
    return <aside className="w-64 bg-white border-r border-gray-200 min-h-screen" />;
  }

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col min-h-screen">
      {/* Logo + Notif Bell */}
      <div className="p-5 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-bold text-gray-900 leading-none">LaporIn</p>
            <p className="text-xs text-gray-400 mt-0.5">Fasilitas Umum</p>
          </div>
        </div>
        <NotificationBell />
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems
          .filter(item => !user || item.roles.includes(user.role))
          .map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}>
                <item.icon className={`w-4 h-4 ${active ? 'text-blue-600' : 'text-gray-400'}`} />
                {item.label}
                {active && <ChevronRight className="w-3 h-3 ml-auto text-blue-400" />}
              </Link>
            );
          })}
      </nav>

      {/* User + Logout */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-3 px-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-sm">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">{user?.name}</p>
            <p className="text-xs text-gray-400 capitalize">{user?.role?.replace('_', ' ')}</p>
          </div>
        </div>
        <button onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">
          <LogOut className="w-4 h-4" />
          Keluar
        </button>
      </div>
    </aside>
  );
}