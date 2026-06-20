import React, { useState } from 'react';
import { Save, User, Award, Home, Landmark } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export const Profil: React.FC = () => {
  const { user, updateProfile } = useAuthStore();
  const [nama, setNama] = useState(user?.nama || '');
  const [foto, setFoto] = useState(user?.foto || '');
  const [komisariat, setKomisariat] = useState(user?.komisariat || '');
  const [jabatan, setJabatan] = useState(user?.jabatan || '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  if (!user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama) {
      alert('Nama lengkap tidak boleh kosong!');
      return;
    }
    setSaving(true);
    setMessage(null);

    const success = await updateProfile({
      nama,
      foto,
      komisariat,
      jabatan
    });

    setSaving(false);
    if (success) {
      setMessage('Profil Anda berhasil diperbarui!');
      setTimeout(() => setMessage(null), 5000);
    } else {
      alert('Gagal memperbarui profil');
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="border-b border-gray-250 pb-4">
        <h2 className="text-xl font-bold text-gray-950 font-serif m-0">Profil Saya</h2>
        <p className="text-xs text-gray-500 font-medium">Ubah informasi personal, foto profil, komisariat, dan jabatan kepengurusan.</p>
      </div>

      {message && (
        <div className="bg-green-50 border border-green-200 text-primary p-4 rounded-2xl text-sm font-semibold">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm space-y-6">
        
        {/* User Card view */}
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 bg-gray-50 p-5 rounded-2xl border border-gray-100">
          <img
            src={foto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}
            alt={user.nama}
            className="w-20 h-20 rounded-full object-cover border-4 border-primary shadow-md"
          />
          <div className="text-center sm:text-left space-y-1">
            <h3 className="font-extrabold text-gray-950 text-lg m-0">{user.nama}</h3>
            <p className="text-xs text-gray-400 font-semibold m-0">{user.email}</p>
            <span className="inline-block mt-2 text-[10px] bg-green-50 border border-green-200 text-primary uppercase tracking-wider font-extrabold px-3 py-0.5 rounded-full">
              {user.role.replace('_', ' ')}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase flex items-center space-x-1.5">
              <User className="w-4 h-4 text-gray-400" />
              <span>Nama Lengkap</span>
            </label>
            <input
              type="text"
              value={nama}
              onChange={e => setNama(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-semibold"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase flex items-center space-x-1.5">
              <User className="w-4 h-4 text-gray-400" />
              <span>Foto Profil URL</span>
            </label>
            <input
              type="text"
              value={foto}
              onChange={e => setFoto(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              placeholder="https://images.unsplash.com/photo-..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase flex items-center space-x-1.5">
                <Landmark className="w-4 h-4 text-gray-400" />
                <span>Asal Komisariat</span>
              </label>
              <input
                type="text"
                value={komisariat}
                onChange={e => setKomisariat(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Komisariat..."
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-gray-400" />
                <span>Jabatan Struktural</span>
              </label>
              <input
                type="text"
                value={jabatan}
                onChange={e => setJabatan(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Jabatan..."
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full flex items-center justify-center space-x-2 bg-primary hover:bg-secondary text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Menyimpan...' : 'Perbarui Profil'}</span>
        </button>
      </form>
    </div>
  );
};
