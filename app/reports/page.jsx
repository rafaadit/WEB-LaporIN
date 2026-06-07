'use client';
import { useEffect, useState } from 'react';
import { reportsAPI } from '@/lib/api';
import ReportCard from '@/components/ReportCard';
import { Search, Filter, PlusCircle, FileText } from 'lucide-react';
import Link from 'next/link';

const STATUS_OPTIONS = [
  { value: '', label: 'Semua Status' },
  { value: 'pending',     label: 'Menunggu' },
  { value: 'approved',    label: 'Disetujui' },
  { value: 'in_progress', label: 'Diproses' },
  { value: 'resolved',    label: 'Selesai' },
  { value: 'rejected',    label: 'Ditolak' },
];

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  const fetchReports = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (status) params.status = status;
      const { data } = await reportsAPI.getAll(params);
      setReports(data.data);
      setPagination(data.pagination);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReports(); }, [status, page]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Semua Laporan</h1>
          <p className="text-gray-500 text-sm mt-1">
            {pagination.total || 0} laporan ditemukan
          </p>
        </div>
        <Link href="/reports/create" className="btn-primary flex items-center gap-2">
          <PlusCircle className="w-4 h-4" />
          Buat Laporan
        </Link>
      </div>

      {/* Filter */}
      <div className="card p-4 mb-6 flex gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Filter className="w-4 h-4" />
          Filter:
        </div>
        <div className="flex gap-2 flex-wrap">
          {STATUS_OPTIONS.map((s) => (
            <button key={s.value}
              onClick={() => { setStatus(s.value); setPage(1); }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                status === s.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {loading ? (
        <div className="space-y-3">
          {[1,2,3,4].map(i => (
            <div key={i} className="card p-5 flex gap-4 animate-pulse">
              <div className="w-20 h-20 bg-gray-200 rounded-lg" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
                <div className="h-3 bg-gray-200 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : reports.length === 0 ? (
        <div className="card p-16 text-center">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">Tidak ada laporan</p>
          <p className="text-gray-400 text-sm mt-1">Coba ubah filter atau buat laporan baru</p>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {reports.map((r) => <ReportCard key={r.id} report={r} />)}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button onClick={() => setPage(p => p - 1)} disabled={page === 1}
                className="btn-secondary px-3 py-1.5 text-sm disabled:opacity-40">← Prev</button>
              <span className="text-sm text-gray-600">
                Halaman {page} / {pagination.totalPages}
              </span>
              <button onClick={() => setPage(p => p + 1)} disabled={page === pagination.totalPages}
                className="btn-secondary px-3 py-1.5 text-sm disabled:opacity-40">Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
