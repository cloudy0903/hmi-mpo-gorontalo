import React, { useEffect, useState } from 'react';
import { Image as ImageIcon, Video, Calendar, Search } from 'lucide-react';
import { dbService } from '../services/db';
import { Galeri } from '../types';

export const GaleriList: React.FC = () => {
  const [galeri, setGaleri] = useState<Galeri[]>([]);
  const [filtered, setFiltered] = useState<Galeri[]>([]);
  const [category, setCategory] = useState<'semua' | 'foto' | 'video'>('semua');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGaleri = async () => {
      try {
        const list = await dbService.galeri.list();
        setGaleri(list);
        setFiltered(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchGaleri();
  }, []);

  const filterByCategory = (cat: 'semua' | 'foto' | 'video') => {
    setCategory(cat);
    if (cat === 'semua') {
      setFiltered(galeri);
    } else {
      setFiltered(galeri.filter(g => g.kategori === cat));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-20">
      {/* Banner */}
      <section className="bg-gradient-to-r from-green-950 to-primary text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold">
            <ImageIcon className="w-4 h-4 text-emerald-400" />
            <span>Dokumentasi Visual</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif m-0">Galeri Kegiatan</h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto">
            Dokumentasi foto dan video dari berbagai macam aktivitas perkaderan, aksi kemahasiswaan, kajian, dan pengabdian masyarakat.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category Filter */}
        <div className="flex justify-center space-x-2 bg-white p-2 rounded-2xl border border-gray-150 shadow-sm max-w-md mx-auto">
          {[
            { id: 'semua', label: 'Semua Dokumentasi' },
            { id: 'foto', label: 'Foto Kegiatan' },
            { id: 'video', label: 'Video Kegiatan' }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => filterByCategory(btn.id as any)}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                category === btn.id
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-primary'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map(item => (
              <div key={item.id} className="bg-white rounded-3xl border border-gray-150 shadow-sm overflow-hidden group hover:shadow-xl transition-all flex flex-col justify-between">
                <div className="aspect-video relative overflow-hidden bg-gray-100">
                  <img
                    src={item.gambar}
                    alt={item.judul}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full uppercase flex items-center space-x-1">
                    {item.kategori === 'video' ? (
                      <>
                        <Video className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Video</span>
                      </>
                    ) : (
                      <>
                        <ImageIcon className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Foto</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-5 flex-grow space-y-2">
                  <span className="text-[10px] text-gray-400 font-bold flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                    <span>{new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </span>
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base leading-snug line-clamp-2 m-0">
                    {item.judul}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-700">Galeri belum tersedia</h3>
            <p className="text-sm text-gray-500 max-w-xs mx-auto mt-1">Belum ada file dokumentasi dengan kategori ini.</p>
          </div>
        )}
      </div>
    </div>
  );
};
