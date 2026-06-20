import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, User, Search, ChevronRight } from 'lucide-react';
import { dbService } from '../services/db';
import { Artikel } from '../types';

export const ArtikelList: React.FC = () => {
  const [artikel, setArtikel] = useState<Artikel[]>([]);
  const [filtered, setFiltered] = useState<Artikel[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArtikel = async () => {
      try {
        const list = await dbService.artikel.list();
        const published = list.filter(a => a.status === 'published');
        setArtikel(published);
        setFiltered(published);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchArtikel();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    if (!val.trim()) {
      setFiltered(artikel);
    } else {
      const filteredList = artikel.filter(a =>
        a.judul.toLowerCase().includes(val.toLowerCase()) ||
        a.konten.toLowerCase().includes(val.toLowerCase())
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
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>Khazanah Intelektual</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif m-0">Artikel & Pemikiran Kader</h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto">
            Kumpulan artikel ilmiah, gagasan perjuangan, telaah kritis keilmuan, dan analisis sosial dari kader HMI MPO Cabang Gorontalo.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Search and stats */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-2xl border border-gray-150 shadow-sm gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari artikel..."
              value={search}
              onChange={handleSearch}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
          <div className="text-xs text-gray-500 font-bold self-end sm:self-center">
            Menampilkan {filtered.length} Artikel
          </div>
        </div>

        {/* Artikel List */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filtered.map(item => (
              <article key={item.id} className="bg-white rounded-3xl border border-gray-150 shadow-sm p-6 flex flex-col justify-between hover:shadow-xl transition-all group">
                <div className="space-y-4">
                  <span className="text-xs text-gray-400 font-bold flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                    <span>{new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                    <Link to={`/artikel/${item.slug}`}>{item.judul}</Link>
                  </h3>
                  <div className="text-sm text-gray-500 line-clamp-3 font-normal" dangerouslySetInnerHTML={{ __html: item.konten }}></div>
                </div>
                
                <div className="border-t border-gray-100 pt-4 mt-6 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={item.penulis?.foto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}
                      alt={item.penulis?.nama}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <span className="text-xs font-bold text-gray-800 block">{item.penulis?.nama}</span>
                      <span className="text-[9px] text-gray-400 block">{item.penulis?.komisariat}</span>
                    </div>
                  </div>
                  <Link to={`/artikel/${item.slug}`} className="p-2 bg-green-50 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-700">Tidak ada artikel ditemukan</h3>
            <p className="text-sm text-gray-500 max-w-xs mx-auto mt-1">Coba kata kunci lain atau silakan hubungi pengurus jika artikel belum dimoderasi.</p>
          </div>
        )}
      </div>
    </div>
  );
};
