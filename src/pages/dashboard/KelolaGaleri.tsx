import React, { useEffect, useState } from 'react';
import { PlusCircle, Edit, Trash2, X, Save } from 'lucide-react';
import { dbService } from '../../services/db';
import { Galeri } from '../../types';

export const KelolaGaleri: React.FC = () => {
  const [galeriList, setGaleriList] = useState<Galeri[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  
  // Form State
  const [editId, setEditId] = useState<string | null>(null);
  const [judul, setJudul] = useState('');
  const [gambar, setGambar] = useState('');
  const [kategori, setKategori] = useState<'foto' | 'video'>('foto');

  const fetchGaleri = async () => {
    try {
      setLoading(true);
      const list = await dbService.galeri.list();
      setGaleriList(list);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGaleri();
  }, []);

  const resetForm = () => {
    setEditId(null);
    setJudul('');
    setGambar('');
    setKategori('foto');
    setIsEditing(false);
  };

  const handleOpenCreate = () => {
    resetForm();
    setIsEditing(true);
  };

  const handleOpenEdit = (item: Galeri) => {
    setEditId(item.id);
    setJudul(item.judul);
    setGambar(item.gambar);
    setKategori(item.kategori);
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul || !gambar) {
      alert('Judul dan URL gambar wajib diisi!');
      return;
    }

    try {
      if (editId) {
        await dbService.galeri.update(editId, {
          judul,
          gambar,
          kategori
        });
      } else {
        await dbService.galeri.create({
          judul,
          gambar,
          kategori
        });
      }
      resetForm();
      fetchGaleri();
    } catch (e) {
      console.error(e);
      alert('Gagal menyimpan galeri');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus dokumentasi galeri ini?')) return;
    try {
      await dbService.galeri.delete(id);
      fetchGaleri();
    } catch (e) {
      console.error(e);
      alert('Gagal menghapus galeri');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 font-serif m-0">Kelola Galeri Media</h2>
          <p className="text-xs text-gray-500 font-medium">Unggah foto dokumentasi kegiatan atau tautan video resmi.</p>
        </div>
        {!isEditing && (
          <button
            onClick={handleOpenCreate}
            className="flex items-center space-x-1.5 bg-primary hover:bg-secondary text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-md shadow-primary/20"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Tambah Item Galeri</span>
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-gray-800 m-0 border-l-4 border-primary pl-3">
            {editId ? 'Ubah Item Galeri' : 'Tambah Item Galeri Baru'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Judul Kegiatan / Album</label>
              <input
                type="text"
                value={judul}
                onChange={e => setJudul(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Masukkan judul album kegiatan..."
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Kategori Galeri</label>
              <select
                value={kategori}
                onChange={e => setKategori(e.target.value as any)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-semibold"
              >
                <option value="foto">Foto Kegiatan</option>
                <option value="video">Video Kegiatan</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">URL Gambar / Sampul Video</label>
            <input
              type="text"
              value={gambar}
              onChange={e => setGambar(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              placeholder="https://images.unsplash.com/photo-..."
            />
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
              <span>Simpan Item</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white border border-gray-150 rounded-3xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 text-center text-gray-400 font-semibold">Memuat Galeri...</div>
          ) : galeriList.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Thumbnail</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Judul Kegiatan</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Kategori</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Tanggal Diunggah</th>
                    <th className="px-6 py-3.5 text-center font-bold text-gray-500">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150 text-gray-600">
                  {galeriList.map(item => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-3">
                        <img
                          src={item.gambar}
                          alt={item.judul}
                          className="w-16 h-10 object-cover rounded-lg border border-gray-100"
                        />
                      </td>
                      <td className="px-6 py-4 font-bold text-gray-950">{item.judul}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.kategori === 'video'
                            ? 'bg-blue-50 text-blue-600 border border-blue-200'
                            : 'bg-green-50 text-primary border border-green-200'
                        }`}>
                          {item.kategori}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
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
            <div className="p-12 text-center text-gray-400 font-semibold">Belum ada item galeri. Silakan tambahkan foto/video baru.</div>
          )}
        </div>
      )}
    </div>
  );
};
