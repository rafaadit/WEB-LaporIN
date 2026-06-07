'use client';
import { useEffect, useState } from 'react';
import { usersAPI } from '@/lib/api';
import { getUser } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Users, Trash2, Edit, Loader2, Shield } from 'lucide-react';

const ROLES = ['user', 'admin', 'super_admin'];

export default function UsersAdminPage() {
  const router = useRouter();
  const me = getUser();

  useEffect(() => {
    if (me?.role !== 'super_admin') {
      toast.error('Akses ditolak');
      router.push('/dashboard');
    }
  }, []);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [editRole, setEditRole] = useState('');

  const fetchUsers = async () => {
    try {
      const { data } = await usersAPI.getAll();
      setUsers(data.data);
    } catch { toast.error('Gagal memuat data user'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleUpdateRole = async (id, name) => {
    try {
      await usersAPI.update(id, { role: editRole, name });
      toast.success('Role user diperbarui');
      setEditId(null);
      fetchUsers();
    } catch { toast.error('Gagal memperbarui role'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Hapus user ini?')) return;
    try {
      await usersAPI.remove(id);
      toast.success('User dihapus');
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menghapus user');
    }
  };

  const roleColor = { user: 'bg-gray-100 text-gray-700', admin: 'bg-blue-100 text-blue-700', super_admin: 'bg-purple-100 text-purple-700' };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
          <Users className="w-5 h-5 text-purple-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kelola User</h1>
          <p className="text-gray-500 text-sm">Manajemen akun pengguna</p>
        </div>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Role</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Terdaftar</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-sm">
                        {u.name?.[0]?.toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{u.name}</p>
                        <p className="text-xs text-gray-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    {editId === u.id ? (
                      <select className="input py-1 text-xs w-36"
                        value={editRole} onChange={e => setEditRole(e.target.value)}>
                        {ROLES.map(r => <option key={r} value={r}>{r.replace('_', ' ')}</option>)}
                      </select>
                    ) : (
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${roleColor[u.role]}`}>
                        {u.role.replace('_', ' ')}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-gray-400 text-xs">
                    {new Date(u.created_at).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 justify-end">
                      {editId === u.id ? (
                        <>
                          <button onClick={() => handleUpdateRole(u.id, u.name)}
                            className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700">
                            Simpan
                          </button>
                          <button onClick={() => setEditId(null)}
                            className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1.5">
                            Batal
                          </button>
                        </>
                      ) : (
                        <>
                          {u.id !== me?.id && (
                            <>
                              <button onClick={() => { setEditId(u.id); setEditRole(u.role); }}
                                className="text-gray-400 hover:text-blue-600 transition-colors">
                                <Edit className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleDelete(u.id)}
                                className="text-gray-400 hover:text-red-600 transition-colors">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
