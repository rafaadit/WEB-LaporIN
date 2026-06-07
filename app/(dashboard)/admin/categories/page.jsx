'use client';
import { useEffect, useState } from 'react';
import { categoriesAPI } from '@/lib/api';
import { getUser } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Tag, Plus, Trash2, Edit, X, Check, Loader2 } from 'lucide-react';

export default function CategoriesPage() {
  const router = useRouter();
  const me = getUser();

  useEffect(() => {
    if (!['admin','super_admin'].includes(me?.role)) {
      toast.error('Akses ditolak');
      router.push('/dashboard');
    }
  }, []);

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: '', description: '' });

  const fetchCategories = async () => {
    try {
      const { data } = await categoriesAPI.getAll();
      setCategories(data.data);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await categoriesAPI.update(editId, form);
        toast.success('Kategori diperbarui');
      } else {
        await categoriesAPI.create(form);
        toast.success('Kategori ditambahkan');
      }
      setForm({ name: '', description: '' });
      setShowForm(false);
      setEditId(null);
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan kategori');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Hapus kategori ini?')) return;
    try {
      await categoriesAPI.remove(id);
      toast.success('Kategori dihapus');
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menghapus');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
            <Tag className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Kategori</h1>
            <p className="text-gray-500 text-sm">Kelola kategori laporan</p>
          </div>
        </div>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm({ name: '', description: '' }); }}
          className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Tambah Kategori
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card p-5 mb-6">
          <h3 className="font-semibold text-gray-800 mb-4">{editId ? 'Edit' : 'Tambah'} Kategori</h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input className="input" placeholder="Nama kategori *"
              value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            <input className="input" placeholder="Deskripsi (opsional)"
              value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
            <div className="flex gap-2">
              <button type="submit" className="btn-primary flex items-center gap-2">
                <Check className="w-4 h-4" /> Simpan
              </button>
              <button type="button" onClick={() => { setShowForm(false); setEditId(null); }}
                className="btn-secondary flex items-center gap-2">
                <X className="w-4 h-4" /> Batal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {categories.map((c) => (
              <div key={c.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Tag className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800 text-sm">{c.name}</p>
                  {c.description && <p className="text-xs text-gray-400">{c.description}</p>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setEditId(c.id); setForm({ name: c.name, description: c.description || '' }); setShowForm(true); }}
                    className="text-gray-400 hover:text-blue-600 transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(c.id)}
                    className="text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
