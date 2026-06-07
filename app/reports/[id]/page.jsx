'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { reportsAPI, commentsAPI } from '@/lib/api';
import { getUser } from '@/lib/auth';
import StatusBadge from '@/components/StatusBadge';
import toast from 'react-hot-toast';
import axios from 'axios';
import Cookies from 'js-cookie';
import { MapPin, Calendar, Tag, User, ArrowLeft, Send, Loader2, Trash2, Sparkles, Wand2 } from 'lucide-react';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const STATUS_OPTIONS = ['pending','approved','rejected','in_progress','resolved'];
const TONE_OPTIONS = [
  { value: 'formal',   label: '🎩 Formal' },
  { value: 'friendly', label: '😊 Ramah' },
  { value: 'firm',     label: '💪 Tegas' },
];

const aiApi = axios.create({ baseURL: API_URL + '/api' });
aiApi.interceptors.request.use(cfg => {
  const t = Cookies.get('token');
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

export default function ReportDetailPage() {
  const { id }   = useParams();
  const router   = useRouter();
  const user     = getUser();
  const isAdmin  = ['admin','super_admin'].includes(user?.role);

  const [report, setReport]             = useState(null);
  const [loading, setLoading]           = useState(true);
  const [comment, setComment]           = useState('');
  const [submitting, setSubmitting]     = useState(false);
  const [statusForm, setStatusForm]     = useState({ status: '', admin_note: '' });
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [activeImg, setActiveImg]       = useState(0);
  const [smartReplyTone, setSmartReplyTone] = useState('friendly');
  const [generatingReply, setGeneratingReply] = useState(false);

  const fetchReport = async () => {
    try {
      const { data } = await reportsAPI.getOne(id);
      setReport(data.data);
      setStatusForm({ status: data.data.status, admin_note: data.data.admin_note || '' });
    } catch { toast.error('Laporan tidak ditemukan'); router.push('/reports'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchReport(); }, [id]);

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmitting(true);
    try {
      await commentsAPI.create({ report_id: Number(id), content: comment });
      setComment('');
      toast.success('Komentar ditambahkan');
      fetchReport();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menambahkan komentar');
    } finally { setSubmitting(false); }
  };

  const handleDeleteComment = async (cId) => {
    if (!confirm('Hapus komentar ini?')) return;
    try { await commentsAPI.remove(cId); fetchReport(); }
    catch { toast.error('Gagal menghapus'); }
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    setUpdatingStatus(true);
    try {
      await reportsAPI.updateStatus(id, statusForm);
      toast.success('Status laporan diperbarui');
      fetchReport();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal memperbarui status');
    } finally { setUpdatingStatus(false); }
  };

  const handleDelete = async () => {
    if (!confirm('Hapus laporan ini?')) return;
    try { await reportsAPI.remove(id); toast.success('Laporan dihapus'); router.push('/reports'); }
    catch (err) { toast.error(err.response?.data?.message || 'Gagal menghapus'); }
  };

  // ── Smart Reply ─────────────────────────────────────────────
  const handleSmartReply = async () => {
    setGeneratingReply(true);
    try {
      const { data } = await aiApi.post('/ai/smart-reply', {
        report_id: Number(id),
        tone: smartReplyTone,
      });
      setComment(data.data.reply);
      toast.success('✨ Balasan AI siap!');
    } catch {
      toast.error('Gagal generate balasan');
    } finally { setGeneratingReply(false); }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
    </div>
  );
  if (!report) return null;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/reports" className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900 flex-1 min-w-0 truncate">{report.title}</h1>
        <StatusBadge status={report.status} />
      </div>

      <div className="space-y-6">
        {/* Gambar */}
        {report.images?.length > 0 && (
          <div className="card overflow-hidden">
            <div className="aspect-video bg-gray-100">
              <img src={`${API_URL}${report.images[activeImg].image_url}`} alt=""
                className="w-full h-full object-cover" />
            </div>
            {report.images.length > 1 && (
              <div className="flex gap-2 p-3 overflow-x-auto">
                {report.images.map((img, i) => (
                  <button key={img.id} onClick={() => setActiveImg(i)}
                    className={`w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${
                      i === activeImg ? 'border-blue-500' : 'border-transparent'
                    }`}>
                    <img src={`${API_URL}${img.image_url}`} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Info */}
        <div className="card p-6">
          <h2 className="font-semibold text-gray-800 mb-4">Detail Laporan</h2>
          <p className="text-gray-700 text-sm leading-relaxed mb-4">{report.description}</p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 text-gray-500">
              <Tag className="w-4 h-4 text-gray-400" /><span>{report.category_name}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <User className="w-4 h-4 text-gray-400" /><span>{report.user_name}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 col-span-2">
              <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" /><span>{report.location}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{new Date(report.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
          </div>
          {report.admin_note && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-xs font-medium text-blue-700 mb-1">Catatan Admin:</p>
              <p className="text-sm text-blue-800">{report.admin_note}</p>
            </div>
          )}
          {(user?.id === report.user_id || user?.role === 'super_admin') && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <button onClick={handleDelete} className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700">
                <Trash2 className="w-4 h-4" /> Hapus Laporan
              </button>
            </div>
          )}
        </div>

        {/* Admin: Update Status */}
        {isAdmin && (
          <div className="card p-6">
            <h2 className="font-semibold text-gray-800 mb-4">Perbarui Status</h2>
            <form onSubmit={handleUpdateStatus} className="space-y-3">
              <select className="input" value={statusForm.status}
                onChange={e => setStatusForm({...statusForm, status: e.target.value})}>
                {STATUS_OPTIONS.map(s => (
                  <option key={s} value={s}>{s.replace('_',' ').replace(/^\w/,c=>c.toUpperCase())}</option>
                ))}
              </select>
              <textarea className="input resize-none" rows={3}
                placeholder="Catatan untuk pelapor (opsional)..."
                value={statusForm.admin_note}
                onChange={e => setStatusForm({...statusForm, admin_note: e.target.value})} />
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2" disabled={updatingStatus}>
                {updatingStatus && <Loader2 className="w-4 h-4 animate-spin" />}
                Simpan Status
              </button>
            </form>
          </div>
        )}

        {/* Komentar */}
        <div className="card p-6">
          <h2 className="font-semibold text-gray-800 mb-4">
            Komentar ({report.comments?.length || 0})
          </h2>

          {/* Form komentar */}
          <div className="mb-6">
            {/* Smart Reply (admin only) */}
            {isAdmin && (
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span className="text-xs text-gray-500 font-medium">Smart Reply AI:</span>
                <div className="flex gap-1">
                  {TONE_OPTIONS.map(t => (
                    <button key={t.value} type="button" onClick={() => setSmartReplyTone(t.value)}
                      className={`text-xs px-2 py-1 rounded-full transition-colors ${
                        smartReplyTone === t.value
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}>
                      {t.label}
                    </button>
                  ))}
                </div>
                <button onClick={handleSmartReply} disabled={generatingReply}
                  className="ml-auto flex items-center gap-1.5 text-xs bg-blue-50 text-blue-600 hover:bg-blue-100
                             px-3 py-1.5 rounded-lg font-medium transition-colors disabled:opacity-50">
                  {generatingReply ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Wand2 className="w-3.5 h-3.5" />}
                  {generatingReply ? 'Generating...' : 'Generate'}
                </button>
              </div>
            )}

            <form onSubmit={handleComment} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-sm flex-shrink-0">
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <div className="flex-1 flex gap-2">
                <input className="input flex-1" placeholder="Tulis komentar..."
                  value={comment} onChange={e => setComment(e.target.value)} />
                <button type="submit" className="btn-primary px-3" disabled={submitting || !comment.trim()}>
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </button>
              </div>
            </form>
          </div>

          {/* List komentar */}
          {report.comments?.length === 0 ? (
            <p className="text-center text-gray-400 text-sm py-6">Belum ada komentar</p>
          ) : (
            <div className="space-y-4">
              {report.comments.map((c) => (
                <div key={c.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-semibold text-sm flex-shrink-0">
                    {c.user_name?.[0]?.toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-gray-800">{c.user_name}</span>
                      {c.user_role !== 'user' && (
                        <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-medium capitalize">
                          {c.user_role.replace('_',' ')}
                        </span>
                      )}
                      <span className="text-xs text-gray-400">
                        {new Date(c.created_at).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{c.content}</p>
                  </div>
                  {(user?.id === c.user_id || isAdmin) && (
                    <button onClick={() => handleDeleteComment(c.id)}
                      className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
