import React, { useEffect, useState } from 'react';
import { PlusCircle, Edit, Trash2, X, Save } from 'lucide-react';
import { dbService } from '../../services/db';
import { Agenda } from '../../types';

export const KelolaAgenda: React.FC = () => {
  const [agendas, setAgendas] = useState<Agenda[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  
  // Form State
  const [editId, setEditId] = useState<string | null>(null);
  const [judul, setJudul] = useState('');
  const [lokasi, setLokasi] = useState('');
  const [tanggalMulai, setTanggalMulai] = useState('');
  const [tanggalSelesai, setTanggalSelesai] = useState('');
  const [deskripsi, setDeskripsi] = useState('');

  const fetchAgendas = async () => {
    try {
      setLoading(true);
      const list = await dbService.agenda.list();
      setAgendas(list);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgendas();
  }, []);

  const resetForm = () => {
    setEditId(null);
    setJudul('');
    setLokasi('');
    setTanggalMulai('');
    setTanggalSelesai('');
    setDeskripsi('');
    setIsEditing(false);
  };

  const handleOpenCreate = () => {
    resetForm();
    setIsEditing(true);
  };

  const handleOpenEdit = (item: Agenda) => {
    setEditId(item.id);
    setJudul(item.judul);
    setLokasi(item.lokasi);
    
    // Convert ISO String to datetime-local format string
    // e.g. "2026-06-20T19:31:26.000Z" -> "2026-06-20T19:31"
    const start = new Date(item.tanggal_mulai);
    const end = new Date(item.tanggal_selesai);
    
    const formatDateTimeLocal = (date: Date) => {
      const tzoffset = date.getTimezoneOffset() * 60000; //offset in milliseconds
      const localISOTime = (new Date(date.getTime() - tzoffset)).toISOString().slice(0, 16);
      return localISOTime;
    };

    setTanggalMulai(formatDateTimeLocal(start));
    setTanggalSelesai(formatDateTimeLocal(end));
    setDeskripsi(item.deskripsi || '');
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul || !lokasi || !tanggalMulai || !tanggalSelesai) {
      alert('Judul, Lokasi, dan Tanggal Kegiatan wajib diisi!');
      return;
    }

    try {
      const payload = {
        judul,
        lokasi,
        tanggal_mulai: new Date(tanggalMulai).toISOString(),
        tanggal_selesai: new Date(tanggalSelesai).toISOString(),
        deskripsi
      };

      if (editId) {
        await dbService.agenda.update(editId, payload);
      } else {
        await dbService.agenda.create(payload);
      }
      resetForm();
      fetchAgendas();
    } catch (e) {
      console.error(e);
      alert('Gagal menyimpan agenda');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus agenda kegiatan ini?')) return;
    try {
      await dbService.agenda.delete(id);
      fetchAgendas();
    } catch (e) {
      console.error(e);
      alert('Gagal menghapus agenda');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 font-serif m-0">Kelola Agenda Kegiatan</h2>
          <p className="text-xs text-gray-500 font-medium">Buat, ubah, dan hapus jadwal kegiatan harian/mingguan organisasi.</p>
        </div>
        {!isEditing && (
          <button
            onClick={handleOpenCreate}
            className="flex items-center space-x-1.5 bg-primary hover:bg-secondary text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-md shadow-primary/20"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Tambah Agenda Baru</span>
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-gray-800 m-0 border-l-4 border-primary pl-3">
            {editId ? 'Ubah Agenda Acara' : 'Buat Agenda Acara Baru'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Judul Agenda</label>
              <input
                type="text"
                value={judul}
                onChange={e => setJudul(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Diskusi Kajian Nilai Dasar..."
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Tempat / Lokasi</label>
              <input
                type="text"
                value={lokasi}
                onChange={e => setLokasi(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Sekretariat Cabang / Zoom Meeting..."
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Tanggal Mulai</label>
              <input
                type="datetime-local"
                value={tanggalMulai}
                onChange={e => setTanggalMulai(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-semibold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Tanggal Selesai</label>
              <input
                type="datetime-local"
                value={tanggalSelesai}
                onChange={e => setTanggalSelesai(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">Deskripsi Kegiatan</label>
            <textarea
              rows={4}
              value={deskripsi}
              onChange={e => setDeskripsi(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              placeholder="Masukkan penjelasan detail agenda..."
            ></textarea>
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
              <span>Simpan Agenda</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white border border-gray-150 rounded-3xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 text-center text-gray-400 font-semibold">Memuat Agenda...</div>
          ) : agendas.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Nama Kegiatan</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Lokasi</th>
                    <th className="px-6 py-3.5 text-left font-bold text-gray-500">Tanggal Kegiatan</th>
                    <th className="px-6 py-3.5 text-center font-bold text-gray-500">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150 text-gray-600">
                  {agendas.map(item => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-bold text-gray-950">{item.judul}</td>
                      <td className="px-6 py-4 font-semibold text-gray-500">{item.lokasi}</td>
                      <td className="px-6 py-4">
                        {new Date(item.tanggal_mulai).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                        {' WITA'}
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
            <div className="p-12 text-center text-gray-400 font-semibold">Belum ada agenda dibuat. Silakan buat agenda pertama Anda.</div>
          )}
        </div>
      )}
    </div>
  );
};
