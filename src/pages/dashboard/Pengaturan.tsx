import React, { useState } from 'react';
import { Settings, Save, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../../services/db';

export const Pengaturan: React.FC = () => {
  const [siteTitle, setSiteTitle] = useState('Sistem Informasi HMI MPO Cabang Gorontalo');
  const [slogan, setSlogan] = useState('Yakin Usaha Sampai (Yakusa)');
  const [whatsapp, setWhatsapp] = useState('+62 812-3456-7890');
  const [email, setEmail] = useState('kontak@hmimpo-gorontalo.or.id');
  const [saved, setSaved] = useState(false);

  const isSupabaseConnected = supabase !== null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 4000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="border-b border-gray-250 pb-4">
        <h2 className="text-xl font-bold text-gray-950 font-serif m-0">Pengaturan Sistem</h2>
        <p className="text-xs text-gray-500 font-medium">Ubah konfigurasi dasar situs dan monitoring status integrasi server database.</p>
      </div>

      {saved && (
        <div className="bg-green-50 border border-green-200 text-primary p-4 rounded-2xl text-sm font-semibold flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-primary" />
          <span>Pengaturan berhasil disimpan secara lokal!</span>
        </div>
      )}

      {/* Connection status card */}
      <div className={`p-6 rounded-3xl border ${
        isSupabaseConnected
          ? 'bg-emerald-50/50 border-emerald-200 text-emerald-800'
          : 'bg-yellow-50/50 border-yellow-200 text-yellow-800'
      } space-y-4`}>
        <div className="flex items-center space-x-2 font-bold text-sm">
          {isSupabaseConnected ? (
            <>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Status Koneksi: Supabase Terhubung</span>
            </>
          ) : (
            <>
              <AlertCircle className="w-5 h-5 text-yellow-600 animate-pulse" />
              <span>Status Koneksi: Mode Uji Coba (Local Storage)</span>
            </>
          )}
        </div>
        <p className="text-xs leading-relaxed m-0 font-normal">
          {isSupabaseConnected
            ? 'Aplikasi terhubung langsung dengan backend Supabase PostgreSQL Anda. Seluruh operasi CRUD akan tersimpan langsung di server database cloud.'
            : 'Aplikasi saat ini berjalan dalam mode Uji Coba menggunakan simulasi penyimpanan Local Storage karena variabel lingkungan VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY belum dikonfigurasi di file .env. Data perubahan tetap tersimpan di peramban Anda.'
          }
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-gray-800 m-0 border-l-4 border-primary pl-3">Pengaturan Umum</h3>
        
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">Nama Portal / Judul Situs</label>
            <input
              type="text"
              value={siteTitle}
              onChange={e => setSiteTitle(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-semibold text-gray-700"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">Semboyan Himpunan (Slogan)</label>
            <input
              type="text"
              value={slogan}
              onChange={e => setSlogan(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-gray-700"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Hubungi WhatsApp</label>
              <input
                type="text"
                value={whatsapp}
                onChange={e => setWhatsapp(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-gray-700"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase">Surel Kontak</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-gray-700"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center space-x-2 bg-primary hover:bg-secondary text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20"
        >
          <Save className="w-4 h-4" />
          <span>Simpan Konfigurasi</span>
        </button>
      </form>
    </div>
  );
};
