import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, BookOpen, Calendar, Image, Users, PlusCircle, ArrowRight, UserCircle } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { dbService } from '../../services/db';

export const Overview: React.FC = () => {
  const { user } = useAuthStore();
  const [stats, setStats] = useState({ kaderCount: 0, beritaCount: 0, artikelCount: 0, kegiatanCount: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await dbService.getStats();
        setStats(res);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (!user) return null;

  const quickActions = [
    {
      name: 'Tulis Artikel',
      path: '/dashboard/artikel',
      desc: 'Submit tulisan kajian, riset, atau naskah ilmiah',
      icon: BookOpen,
      roles: ['super_admin', 'pengurus', 'kader']
    },
    {
      name: 'Tulis Berita',
      path: '/dashboard/berita',
      desc: 'Rilis berita kegiatan cabang atau komisariat',
      icon: Newspaper,
      roles: ['super_admin', 'pengurus']
    },
    {
      name: 'Tambah Agenda',
      path: '/dashboard/agenda',
      desc: 'Buat jadwal kegiatan baru',
      icon: Calendar,
      roles: ['super_admin', 'pengurus']
    },
    {
      name: 'Unggah Galeri',
      path: '/dashboard/galeri',
      desc: 'Upload dokumentasi foto atau video terbaru',
      icon: Image,
      roles: ['super_admin', 'pengurus']
    }
  ].filter(act => act.roles.includes(user.role));

  return (
    <div className="space-y-8">
      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-green-950 to-primary text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]"></div>
        <div className="relative z-10 space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold font-serif m-0">Selamat Datang, {user.nama}!</h1>
          <p className="text-sm text-green-200">
            Anda masuk sebagai <strong className="text-white uppercase tracking-wider">{user.role.replace('_', ' ')}</strong>. Gunakan panel kontrol ini untuk mengelola publikasi media dan data organisasi.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      {user.role !== 'kader' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Kader', value: stats.kaderCount, icon: Users, color: 'text-blue-600 bg-blue-50 border-blue-100' },
            { label: 'Berita Aktif', value: stats.beritaCount, icon: Newspaper, color: 'text-green-600 bg-green-50 border-green-100' },
            { label: 'Artikel & Opini', value: stats.artikelCount, icon: BookOpen, color: 'text-purple-600 bg-purple-50 border-purple-100' },
            { label: 'Agenda Acara', value: stats.kegiatanCount, icon: Calendar, color: 'text-amber-600 bg-amber-50 border-amber-100' }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">{item.label}</span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-gray-900 block mt-1">{item.value}</span>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick Actions */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-primary pl-3 font-serif">Aksi Cepat</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <Link
                key={idx}
                to={action.path}
                className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm hover:shadow-md hover:border-primary/50 transition-all group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-green-50 text-primary border border-green-150 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm group-hover:text-primary transition-colors m-0">{action.name}</h4>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed font-normal">{action.desc}</p>
                  </div>
                </div>
                <span className="text-xs text-primary font-bold inline-flex items-center space-x-1 mt-4 group-hover:translate-x-1 transition-transform self-start">
                  <span>Mulai Sekarang</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
