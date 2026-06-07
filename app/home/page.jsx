'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getUser } from '@/lib/auth';
import { reportsAPI } from '@/lib/api';
import HeroChatbotCard from '@/components/HeroChatbotCard';
import ReportCard from '@/components/ReportCard';
import { PlusCircle, FileText, ArrowRight, Clock } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getUser());
  }, []);

  useEffect(() => {
    reportsAPI.getAll({ limit: 3 })
      .then(({ data }) => setReports(data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleFormReady = (formData) => {
    sessionStorage.setItem('chatbot_form', JSON.stringify(formData));
    router.push('/reports/create');
  };

  const quickActions = [
    {
      href: '/reports/create',
      label: 'Buat Laporan',
      desc: 'Foto & kirim pengaduan baru',
      icon: PlusCircle,
      color: 'bg-blue-600',
    },
    {
      href: '/reports',
      label: 'Lihat Laporan',
      desc: 'Pantau status laporanmu',
      icon: FileText,
      color: 'bg-indigo-600',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Greeting */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Halo, {user?.name?.split(' ')[0] || 'Warga'} 👋
        </h1>
        <p className="text-gray-500 mt-2">Ada yang ingin dilaporkan hari ini?</p>
      </div>

      {/* Chatbot Card */}
      <div className="mb-12">
        <HeroChatbotCard onFormReady={handleFormReady} />
        <p className="text-center text-xs text-gray-400 mt-4">
          Ceritakan masalahnya ke AI, form laporan akan terisi otomatis
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 gap-4 mb-12">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href}
            className="card p-5 flex items-center gap-4 hover:shadow-md transition-shadow group">
            <div className={`w-11 h-11 ${action.color} rounded-2xl flex items-center justify-center shadow-sm`}>
              <action.icon className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900 text-sm">{action.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{action.desc}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-blue-500 transition-colors" />
          </Link>
        ))}
      </div>

      {/* Recent Reports */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            Laporan Terbaru
          </h2>
          <Link href="/reports" className="text-sm text-blue-600 hover:underline">
            Lihat semua →
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card p-5 flex gap-4 animate-pulse">
                <div className="w-20 h-20 bg-gray-200 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : reports.length === 0 ? (
          <div className="card p-10 text-center">
            <FileText className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">Belum ada laporan</p>
            <Link href="/reports/create" className="btn-primary inline-block mt-4 text-sm">
              Buat Laporan Pertama
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {reports.map((r) => <ReportCard key={r.id} report={r} />)}
          </div>
        )}
      </div>
    </div>
  );
}
