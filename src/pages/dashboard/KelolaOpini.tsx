import React, { useEffect, useState } from 'react';
import { PlusCircle, Edit, Trash2, X, Save } from 'lucide-react';
import { dbService } from '../../services/db';
import { useAuthStore } from '../../store/authStore';
import { Opini } from '../../types';

export const KelolaOpini: React.FC = () => {
  const { user } = useAuthStore();
  const [opiniList, setOpiniList] = useState<Opini[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  
  // Form State
  const [editId, setEditId] = useState<string | null>(null);
  const [judul, setJudul] = useState('');
  const [konten, setKonten] = useState('');
  const [status, setStatus] = useState<'draft' | 'moderasi' | 'published'>('draft');

  const fetchOpini = async () => {
    try {
      setLoading(true);
      const list = await dbService.opini.list();
      
      if (user && user.role === 'kader') {
        setOpiniList(list.filter(o => o.penulis_id === user.id));
      } else {
        setOpiniList(list);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpini();
  }, [user]);

  const resetForm = () => {
    setEditId(null);
    setJudul('');
    setKonten('');
    setStatus('draft');
    setIsEditing(false);
  };

  const handleOpenCreate = () => {
    resetForm();
    setIsEditing(true);
  };

  const handleOpenEdit = (item: Opini) => {
    setEditId(item.id);
    setJudul(item.judul);
    setKonten(item.konten);
    setStatus(item.status);
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul || !konten) {
      alert('Judul dan Konten wajib diisi!');
      return;
    }

    const slug = judul.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    try {
      if (editId) {
        await dbService.opini.update(editId, {
          judul,
          slug,
          konten,
          status
        });
      } else {
        if (!user) return;
        await dbService.opini.create({
          judul,
          slug,
          konten,
          status: user.role === 'kader' ? 'moderasi' : status,
          penulis_id: user.id
        });
      }
      resetForm();
      fetchOpini();
    } catch (e) {
      console.error(e);
      alert('Gagal menyimpan opini');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus opini ini?')) return;
    try {
      await dbService.opini.delete(id);
      fetchOpini();
    } catch (e) {
      console.error(e);
      alert('Gagal menghapus opini');
    }
  };

  if (!user) return null;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 font-serif m-0">Kelola Opini Bebas</h2>
          <p className="text-xs text-gray-500 font-medium">
            {user.role === 'kader'
              ? 'Tulis pandangan bebas Anda terhadap isu sosial kemasyarakatan daerah.'
              : 'Kelola, tinjau, dan moderasi publikasi kolom opini bebas dari kader.'
            }
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={handleOpenCreate}
            className="flex items-center space-x-1.5 bg-primary hover:bg-secondary text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-md shadow-primary/20"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Tulis Opini Baru</span>
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-gray-800 m-0 border-l-4 border-primary pl-3">
            {editId ? 'Ubah Opini' : 'Tulis Opini Baru'}
          </h3>
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">Judul Opini</label>
            <input
              type="text"
              value={judul}
              onChange={e => setJudul(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              placeholder="Masukkan judul opini kritis..."
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">Isi Tulisan</label>
            <textarea
              rows={12}
              value={konten}
              onChange={e => setKonten(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-sans text-gray-700"
              placeholder="Tulis opini kritis Anda di sini..."
            ></textarea>
          </div>

          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
            <div className="flex items-center space-x-2">
              {user.role !== 'kader' ? (
                <>
                  <label className="text-xs font-bold text-gray-500 uppercase">Status Moderasi:</label>
                  <select
                    value={status}
                    onChange={e => setStatus(e.target.value as any)}
                    className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-semibold"
                  >
                    <option value="draft">Draft (Draf pribadi)</option>
                    <option value="moderasi">Moderasi (Menunggu moderasi)</option>
                    <option value="published">Published (Tayangkan di web)</option>
                  </select>
                </>
              ) : (
                <p className="text-xs text-gray-400 font-semibold italic">
                  * Opini Anda akan dikirim ke status 'Moderasi' untuk disetujui Pengurus sebelum tayang secara umum.
                </p>
              )}
            </div>
            
            <div className="flex space-x-3">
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
                <span>Simpan Opini</span>
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="bg-white border border-gray-150 rounded-3xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 text-center text-gray-400 font-semibold">Memuat Opini...</div>
          ) : opiniList.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Judul Opini</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Penulis</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Komisariat</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Tanggal Buat</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Status</th>
                    <th className="px-6 py-3.5 text-center font-bold text-gray-500">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150 text-gray-600">
                  {opiniList.map(item => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-bold text-gray-950 max-w-xs truncate">{item.judul}</td>
                      <td className="px-6 py-4">{item.penulis?.nama || 'Kader'}</td>
                      <td className="px-6 py-4 text-xs font-semibold text-gray-500">{item.penulis?.komisariat || '-'}</td>
                      <td className="px-6 py-4">
                        {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: '2-digit' })}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          item.status === 'published'
                            ? 'bg-green-50 text-primary border border-green-200'
                            : item.status === 'moderasi'
                            ? 'bg-orange-50 text-orange-600 border border-orange-200'
                            : 'bg-yellow-50 text-yellow-600 border border-yellow-200'
                        }`}>
                          {item.status}
                        </span>
                      </td>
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
            <div className="p-12 text-center text-gray-400 font-semibold">Belum ada kolom opini Anda. Mulailah menuangkan pemikiran kritis pertama Anda!</div>
          )}
        </div>
      )}
    </div>
  );
};
