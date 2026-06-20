import React, { useEffect, useState } from 'react';
import { PlusCircle, Edit, Trash2, X, Save } from 'lucide-react';
import { dbService } from '../../services/db';
import { User, UserRole } from '../../types';

export const ManajemenUser: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  // Form State
  const [editId, setEditId] = useState<string | null>(null);
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('kader');
  const [foto, setFoto] = useState('');
  const [komisariat, setKomisariat] = useState('');
  const [jabatan, setJabatan] = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const list = await dbService.users.list();
      setUsers(list);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const resetForm = () => {
    setEditId(null);
    setNama('');
    setEmail('');
    setRole('kader');
    setFoto('');
    setKomisariat('');
    setJabatan('');
    setIsEditing(false);
  };

  const handleOpenCreate = () => {
    resetForm();
    setIsEditing(true);
  };

  const handleOpenEdit = (item: User) => {
    setEditId(item.id);
    setNama(item.nama);
    setEmail(item.email);
    setRole(item.role);
    setFoto(item.foto || '');
    setKomisariat(item.komisariat || '');
    setJabatan(item.jabatan || '');
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama || !email) {
      alert('Nama dan Email wajib diisi!');
      return;
    }

    try {
      const payload = {
        nama,
        email,
        role,
        foto,
        komisariat,
        jabatan
      };

      if (editId) {
        await dbService.users.update(editId, payload);
      } else {
        await dbService.users.create(payload);
      }
      resetForm();
      fetchUsers();
    } catch (e) {
      console.error(e);
      alert('Gagal menyimpan profil pengguna');
    }
  };

  const handleDelete = async (id: string) => {
    const cur = localStorage.getItem('current_user');
    if (cur) {
      const uCur = JSON.parse(cur) as User;
      if (uCur.id === id) {
        alert('Anda tidak bisa menghapus akun Anda sendiri yang sedang aktif digunakan!');
        return;
      }
    }

    if (!confirm('Apakah Anda yakin ingin menghapus akun pengguna ini?')) return;
    try {
      await dbService.users.delete(id);
      fetchUsers();
    } catch (e) {
      console.error(e);
      alert('Gagal menghapus pengguna');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 font-serif m-0">Manajemen Pengguna</h2>
          <p className="text-xs text-gray-500 font-medium">Kelola hak akses sistem, role, dan jabatan kader di kepengurusan.</p>
        </div>
        {!isEditing && (
          <button
            onClick={handleOpenCreate}
            className="flex items-center space-x-1.5 bg-primary hover:bg-secondary text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-md shadow-primary/20"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Tambah Pengguna Baru</span>
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-gray-800 m-0 border-l-4 border-primary pl-3">
            {editId ? 'Ubah Profil Pengguna' : 'Tambah Pengguna Sistem Baru'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Nama Lengkap</label>
              <input
                type="text"
                value={nama}
                onChange={e => setNama(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Masukkan nama lengkap..."
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Surel (Email)</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="email@hmimpo-gorontalo.or.id"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Hak Akses (Role)</label>
              <select
                value={role}
                onChange={e => setRole(e.target.value as UserRole)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-semibold"
              >
                <option value="super_admin">Super Admin (Akses Penuh)</option>
                <option value="pengurus">Pengurus Cabang (Kelola Konten)</option>
                <option value="kader">Kader Biasa (Tulis Artikel/Opini)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Foto Profil URL</label>
              <input
                type="text"
                value={foto}
                onChange={e => setFoto(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="https://images.unsplash.com/photo-..."
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Komisariat Ranting</label>
              <input
                type="text"
                value={komisariat}
                onChange={e => setKomisariat(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Komisariat Hukum UNG..."
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Jabatan Struktural</label>
              <input
                type="text"
                value={jabatan}
                onChange={e => setJabatan(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Ketua Komisariat / Anggota Bidang..."
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={resetForm}
              className="flex items-center space-x-1 border border-gray-200 text-gray-500 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-50"
            >
              <X className="w-4 h-4" />
              <span>Batal</span>
            </button>
            <button
              type="submit"
              className="flex items-center space-x-1 bg-primary hover:bg-secondary text-white px-5 py-2 rounded-xl text-sm font-bold shadow-md shadow-primary/20"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Pengguna</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white border border-gray-150 rounded-3xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 text-center text-gray-400 font-semibold">Memuat Pengguna...</div>
          ) : users.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Nama Lengkap</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Surel (Email)</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Role</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Komisariat</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Jabatan</th>
                    <th className="px-6 py-3.5 text-center font-bold text-gray-500">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-155 text-gray-600">
                  {users.map(item => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={item.foto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}
                            alt={item.nama}
                            className="w-8 h-8 rounded-full object-cover border border-gray-200"
                          />
                          <span className="font-bold text-gray-950">{item.nama}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-500">{item.email}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.role === 'super_admin'
                            ? 'bg-red-50 text-red-600 border border-red-200'
                            : item.role === 'pengurus'
                            ? 'bg-blue-50 text-blue-600 border border-blue-200'
                            : 'bg-green-50 text-primary border border-green-200'
                        }`}>
                          {item.role.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs font-semibold text-gray-400">{item.komisariat || '-'}</td>
                      <td className="px-6 py-4 text-xs font-semibold text-gray-400">{item.jabatan || '-'}</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center space-x-2">
                          <button
                            onClick={() => handleOpenEdit(item)}
                            className="p-1 text-blue-600 hover:bg-blue-50 border border-blue-150 rounded-lg"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-1 text-red-600 hover:bg-red-50 border border-red-150 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center text-gray-400 font-semibold font-serif">Tidak ada data pengguna.</div>
          )}
        </div>
      )}
    </div>
  );
};
