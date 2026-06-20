import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, Calendar, Eye, ArrowRight, Search, ChevronRight } from 'lucide-react';
import { dbService } from '../services/db';
import { Berita } from '../types';

export const BeritaList: React.FC = () => {
  const [berita, setBerita] = useState<Berita[]>([]);
  const [filtered, setFiltered] = useState<Berita[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const list = await dbService.berita.list();
        const published = list.filter(b => b.status === 'published');
        setBerita(published);
        setFiltered(published);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBerita();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    if (!val.trim()) {
      setFiltered(berita);
    } else {
      const filteredList = berita.filter(b =>
        b.judul.toLowerCase().includes(val.toLowerCase()) ||
        b.konten.toLowerCase().includes(val.toLowerCase())
      );
      setFiltered(filteredList);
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
            <Newspaper className="w-4 h-4 text-emerald-400" />
            <span>Kabar Perjuangan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif m-0">Berita HMI MPO Gorontalo</h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto">
            Ikuti berbagai rilis media, liputan kegiatan, aksi perjuangan, dan siaran pers resmi dari HMI MPO Cabang Gorontalo.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Search Filter Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-2xl border border-gray-150 shadow-sm gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari berita..."
              value={search}
              onChange={handleSearch}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
          <div className="text-xs text-gray-500 font-bold self-end sm:self-center">
            Menampilkan {filtered.length} Berita
          </div>
        </div>

        {/* Berita Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filtered.map(item => (
              <article key={item.id} className="bg-white rounded-3xl border border-gray-150 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col group">
                <div className="aspect-video w-full overflow-hidden bg-gray-100 relative">
                  <img
                    src={item.thumbnail || 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=600'}
                    alt={item.judul}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white text-[9px] font-extrabold tracking-wider px-2.5 py-1 rounded-full uppercase">
                    Kabar HMI
                  </div>
                </div>
                
                <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-4 text-[11px] text-gray-400 font-bold">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>{new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Eye className="w-3.5 h-3.5 text-gray-400" />
                        <span>{item.views} Dilihat</span>
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                      <Link to={`/berita/${item.slug}`}>{item.judul}</Link>
                    </h3>
                    <div className="text-sm text-gray-500 font-normal line-clamp-3" dangerouslySetInnerHTML={{ __html: item.konten }}></div>
                  </div>
                  
                  <Link
                    to={`/berita/${item.slug}`}
                    className="text-primary hover:text-secondary font-bold text-sm inline-flex items-center space-x-1 group-hover:underline self-start"
                  >
                    <span>Baca Selengkapnya</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <Newspaper className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-700">Tidak ada berita ditemukan</h3>
            <p className="text-sm text-gray-500 max-w-xs mx-auto mt-1">Coba kata kunci lain atau silakan kembali nanti untuk berita terbaru.</p>
          </div>
        )}
      </div>
    </div>
  );
};
