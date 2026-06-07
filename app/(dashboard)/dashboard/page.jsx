'use client';
import { useEffect, useState } from 'react';
import { reportsAPI } from '@/lib/api';
import { getUser } from '@/lib/auth';
import ReportCard from '@/components/ReportCard';
import { FileText, Clock, CheckCircle, XCircle, PlusCircle } from 'lucide-react';
import Link from 'next/link';

const statuses = ['pending', 'approved', 'rejected', 'resolved'];

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    setUser(getUser());
  }, []);
  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, rejected: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await reportsAPI.getAll({ limit: 5 });
        setReports(data.data);
        setStats({
          total: data.pagination.total,
          pending: data.data.filter(r => r.status === 'pending').length,
          approved: data.data.filter(r => r.status === 'approved').length,
          rejected: data.data.filter(r => r.status === 'rejected').length,
        });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statCards = [
    { label: 'Total Laporan', value: stats.total, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Menunggu', value: stats.pending, icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: 'Disetujui', value: stats.approved, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Ditolak', value: stats.rejected, icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Halo, {user?.name?.split(' ')[0] || ''} 👋
          </h1>
          <p className="text-gray-500 text-sm mt-1">Berikut ringkasan laporan pengaduan</p>
        </div>
        <Link href="/reports/create" className="btn-primary flex items-center gap-2">
          <PlusCircle className="w-4 h-4" />
          Buat Laporan
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((s) => (
          <div key={s.label} className="card p-5">
            <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Laporan Terbaru */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Laporan Terbaru</h2>
        <Link href="/reports" className="text-sm text-blue-600 hover:underline">Lihat semua →</Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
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
        <div className="card p-12 text-center">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">Belum ada laporan</p>
          <Link href="/reports/create" className="btn-primary inline-block mt-4">Buat Laporan Pertama</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {reports.map((r) => <ReportCard key={r.id} report={r} />)}
        </div>
      )}
    </div>
  );
}
