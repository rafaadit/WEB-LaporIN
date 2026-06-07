'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { getUser, isAuthenticated } from '@/lib/auth';

export default function MarketingNav() {
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setMounted(true);
    setUser(getUser());
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
            <MapPin className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-gray-900 text-lg">LaporIn</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#fitur" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Fitur</a>
          <a href="#cara-kerja" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Cara Kerja</a>
          <a href="#tentang" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Tentang</a>
          {mounted && isAuthenticated() ? (
            <Link href="/home" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Beranda
            </Link>
          ) : (
            <Link href="/reports" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Lihat Laporan
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {mounted && isAuthenticated() ? (
            <>
              <Link href="/reports/create"
                className="hidden sm:inline-flex text-sm font-medium bg-gray-900 text-white px-5 py-2 rounded-full hover:bg-gray-800 transition-colors">
                Buat Laporan
              </Link>
              <Link href="/home"
                className="flex items-center gap-2 text-sm font-medium text-gray-700 border border-gray-200 px-4 py-2 rounded-full hover:bg-gray-50 transition-colors">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-semibold">
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <span className="hidden sm:inline">{user?.name?.split(' ')[0]}</span>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login"
                className="text-sm font-medium text-gray-700 border border-gray-200 px-5 py-2 rounded-full hover:bg-gray-50 transition-colors">
                Masuk
              </Link>
              <Link href="/register"
                className="hidden sm:inline-flex text-sm font-medium bg-gray-900 text-white px-5 py-2 rounded-full hover:bg-gray-800 transition-colors">
                Daftar
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
