import React, { useEffect, useState } from 'react';
import { PlusCircle, Edit, Trash2, X, Check, Save } from 'lucide-react';
import { dbService } from '../../services/db';
import { useAuthStore } from '../../store/authStore';
import { Berita } from '../../types';

export const KelolaBerita: React.FC = () => {
  const { user } = useAuthStore();
  const [beritaList, setBeritaList] = useState<Berita[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  
  // Form State
  const [editId, setEditId] = useState<string | null>(null);
  const [judul, setJudul] = useState('');
  const [konten, setKonten] = useState('');
  const [thumbnail, setThumbnail] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('draft');

  const fetchBerita = async () => {
    try {
      setLoading(true);
      const list = await dbService.berita.list();
      setBeritaList(list);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBerita();
  }, []);

  const resetForm = () => {
    setEditId(null);
    setJudul('');
    setKonten('');
    setThumbnail('');
    setStatus('draft');
    setIsEditing(false);
  };

  const handleOpenCreate = () => {
    resetForm();
    setIsEditing(true);
  };

  const handleOpenEdit = (item: Berita) => {
    setEditId(item.id);
    setJudul(item.judul);
    setKonten(item.konten);
    setThumbnail(item.thumbnail || '');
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
        // Edit
        await dbService.berita.update(editId, {
          judul,
          slug,
          konten,
          thumbnail,
          status
        });
      } else {
        // Create
        if (!user) return;
        await dbService.berita.create({
          judul,
          slug,
          konten,
          thumbnail,
          status,
          penulis_id: user.id
        });
      }
      resetForm();
      fetchBerita();
    } catch (e) {
      console.error(e);
      alert('Gagal menyimpan berita');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus berita ini?')) return;
    try {
      await dbService.berita.delete(id);
      fetchBerita();
    } catch (e) {
      console.error(e);
      alert('Gagal menghapus berita');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 font-serif m-0">Kelola Berita Cabang</h2>
          <p className="text-xs text-gray-500 font-medium">Tulis rilis pers, liputan kegiatan, dan dokumentasi berita resmi.</p>
        </div>
        {!isEditing && (
          <button
            onClick={handleOpenCreate}
            className="flex items-center space-x-1.5 bg-primary hover:bg-secondary text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-md shadow-primary/20"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Tulis Berita Baru</span>
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-gray-800 m-0 border-l-4 border-primary pl-3">
            {editId ? 'Ubah Rilis Berita' : 'Tulis Rilis Berita Baru'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Judul Berita</label>
              <input
                type="text"
                value={judul}
                onChange={e => setJudul(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Masukkan judul berita utama..."
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">URL Gambar Thumbnail</label>
              <input
                type="text"
                value={thumbnail}
                onChange={e => setThumbnail(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="https://images.unsplash.com/photo-..."
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">Isi Berita</label>
            <textarea
              rows={10}
              value={konten}
              onChange={e => setKonten(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-mono"
              placeholder="Masukkan isi berita lengkap (Gunakan tag HTML dasar jika perlu)..."
            ></textarea>
          </div>

          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
            <div className="flex items-center space-x-2">
              <label className="text-xs font-bold text-gray-500 uppercase">Status Publikasi:</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as any)}
                className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option value="draft">Draft (Simpan sebagai draf)</option>
                <option value="published">Published (Tayangkan di web)</option>
              </select>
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
                <span>Simpan Berita</span>
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="bg-white border border-gray-150 rounded-3xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 text-center text-gray-400 font-semibold">Memuat Berita...</div>
          ) : beritaList.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Judul Berita</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Tanggal Buat</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Penulis</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Views</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Status</th>
                    <th className="px-6 py-3.5 text-center font-bold text-gray-500">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150 text-gray-600">
                  {beritaList.map(item => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-bold text-gray-950 max-w-xs truncate">{item.judul}</td>
                      <td className="px-6 py-4">
                        {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: '2-digit' })}
                      </td>
                      <td className="px-6 py-4">{item.penulis?.nama || 'Admin'}</td>
                      <td className="px-6 py-4">{item.views}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.status === 'published'
                            ? 'bg-green-50 text-primary border border-green-200'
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
            <div className="p-12 text-center text-gray-400 font-semibold">Belum ada berita dibuat. Silakan tambahkan berita baru.</div>
          )}
        </div>
      )}
    </div>
  );
};
