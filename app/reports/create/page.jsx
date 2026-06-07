'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { reportsAPI, categoriesAPI } from '@/lib/api';
import axios from 'axios';
import Cookies from 'js-cookie';
import toast from 'react-hot-toast';
import { Upload, X, MapPin, Loader2, ArrowLeft, Sparkles, Wand2 } from 'lucide-react';
import Link from 'next/link';
import ChatbotWidget from '@/components/ChatbotWidget';

const aiApi = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_URL + '/api' });
aiApi.interceptors.request.use(cfg => {
  const t = Cookies.get('token');
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

export default function CreateReportPage() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(false);
  const [previews, setPreviews]     = useState([]);
  const [categorizing, setCategorizing] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', location: '',
    latitude: '', longitude: '', category_id: '',
  });
  const [images, setImages] = useState([]);

  useEffect(() => {
    categoriesAPI.getAll().then(({ data }) => setCategories(data.data));

    const saved = sessionStorage.getItem('chatbot_form');
    if (saved) {
      try {
        const formData = JSON.parse(saved);
        setForm((f) => ({
          ...f,
          title: formData.title || f.title,
          description: formData.description || f.description,
          location: formData.location || f.location,
          category_id: formData.category_id ? String(formData.category_id) : f.category_id,
        }));
        toast.success('Form diisi dari chatbot!');
      } catch { /* ignore */ }
      sessionStorage.removeItem('chatbot_form');
    }
  }, []);

  // ── Auto-Kategorisasi ────────────────────────────────────────
  const handleAutoCategorize = async () => {
    if (!form.title && !form.description) {
      toast.error('Isi judul atau deskripsi dulu!');
      return;
    }
    setCategorizing(true);
    try {
      const { data } = await aiApi.post('/ai/categorize', {
        title: form.title,
        description: form.description,
      });
      const { category_id, category_name, reason } = data.data;
      setForm(f => ({ ...f, category_id: String(category_id) }));
      toast.success(`✨ Kategori: ${category_name}\n${reason}`, { duration: 4000 });
    } catch {
      toast.error('Auto-kategorisasi gagal, pilih manual.');
    } finally {
      setCategorizing(false);
    }
  };

  // ── Chatbot fill form ────────────────────────────────────────
  const handleChatbotFill = (formData) => {
    setForm(f => ({
      ...f,
      title:       formData.title       || f.title,
      description: formData.description || f.description,
      location:    formData.location    || f.location,
      category_id: formData.category_id ? String(formData.category_id) : f.category_id,
    }));
    toast.success('✅ Form diisi dari chatbot!');
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 5) { toast.error('Maksimal 5 gambar'); return; }
    setImages(files);
    setPreviews(files.map(f => URL.createObjectURL(f)));
  };

  const removeImage = (idx) => {
    setImages(images.filter((_, i) => i !== idx));
    setPreviews(previews.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.category_id) { toast.error('Pilih kategori terlebih dahulu'); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v) fd.append(k, v); });
      images.forEach(img => fd.append('images', img));
      await reportsAPI.create(fd);
      toast.success('Laporan berhasil dikirim!');
      router.push('/reports');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal mengirim laporan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/reports" className="text-gray-400 hover:text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Buat Laporan</h1>
          <p className="text-gray-500 text-sm mt-0.5">Laporkan kerusakan fasilitas umum di sekitarmu</p>
        </div>
      </div>

      {/* AI Hint Banner */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-blue-800">Butuh bantuan mengisi laporan?</p>
          <p className="text-xs text-blue-600 mt-0.5">Klik tombol <strong>💬</strong> di pojok kanan bawah — asisten AI akan bantu kamu ngisi form ini!</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Info Laporan */}
        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Informasi Laporan</h2>

          <div>
            <label className="label">Judul Laporan *</label>
            <input className="input" placeholder="Contoh: Jalan berlubang depan SDN 01"
              value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="label mb-0">Kategori *</label>
              <button type="button" onClick={handleAutoCategorize} disabled={categorizing}
                className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-medium disabled:opacity-50">
                {categorizing
                  ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  : <Wand2 className="w-3.5 h-3.5" />
                }
                {categorizing ? 'Menganalisis...' : 'Auto-kategorisasi AI'}
              </button>
            </div>
            <select className="input" value={form.category_id}
              onChange={e => setForm({...form, category_id: e.target.value})} required>
              <option value="">-- Pilih Kategori --</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Deskripsi *</label>
            <textarea className="input min-h-[100px] resize-none"
              placeholder="Jelaskan kondisi kerusakan secara detail..."
              value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
          </div>
        </div>

        {/* Lokasi */}
        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Lokasi</h2>
          <div>
            <label className="label">Alamat Lengkap *</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input className="input pl-9" placeholder="Jl. Contoh No. 1, Kelurahan, Kota"
                value={form.location} onChange={e => setForm({...form, location: e.target.value})} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Latitude (opsional)</label>
              <input className="input" type="number" step="any" placeholder="-6.208763"
                value={form.latitude} onChange={e => setForm({...form, latitude: e.target.value})} />
            </div>
            <div>
              <label className="label">Longitude (opsional)</label>
              <input className="input" type="number" step="any" placeholder="106.845599"
                value={form.longitude} onChange={e => setForm({...form, longitude: e.target.value})} />
            </div>
          </div>
        </div>

        {/* Upload */}
        <div className="card p-6">
          <h2 className="font-semibold text-gray-800 text-sm uppercase tracking-wide mb-4">Foto Bukti</h2>
          {previews.length === 0 ? (
            <label className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center
                              justify-center cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-colors">
              <Upload className="w-8 h-8 text-gray-300 mb-2" />
              <p className="text-sm font-medium text-gray-600">Klik untuk upload foto</p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG, WEBP — Maks. 5 foto, 5MB/foto</p>
              <input type="file" accept="image/*" multiple className="hidden" onChange={handleImages} />
            </label>
          ) : (
            <div>
              <div className="grid grid-cols-3 gap-3 mb-3">
                {previews.map((src, i) => (
                  <div key={i} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                    <img src={src} alt="" className="w-full h-full object-cover" />
                    <button type="button" onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                {previews.length < 5 && (
                  <label className="aspect-square border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:border-blue-300 hover:bg-blue-50">
                    <Upload className="w-6 h-6 text-gray-300" />
                    <input type="file" accept="image/*" multiple className="hidden" onChange={handleImages} />
                  </label>
                )}
              </div>
              <p className="text-xs text-gray-400">{previews.length}/5 foto dipilih</p>
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <Link href="/reports" className="btn-secondary flex-1 text-center">Batal</Link>
          <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2" disabled={loading}>
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? 'Mengirim...' : 'Kirim Laporan'}
          </button>
        </div>
      </form>

      {/* Chatbot Widget */}
      <ChatbotWidget onFormFill={handleChatbotFill} />
    </div>
  );
}
