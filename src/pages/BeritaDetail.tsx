import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, Eye, ArrowLeft, User, MessageSquare, Share2 } from 'lucide-react';
import { dbService } from '../services/db';
import { Berita } from '../types';

export const BeritaDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [berita, setBerita] = useState<Berita | null>(null);
  const [latest, setLatest] = useState<Berita[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDetail = async () => {
      if (!slug) return;
      try {
        setLoading(true);
        const data = await dbService.berita.getBySlug(slug);
        setBerita(data);

        // Fetch latest news sidebar
        const list = await dbService.berita.list();
        setLatest(list.filter(b => b.status === 'published' && b.slug !== slug).slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!berita) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Berita tidak ditemukan</h2>
        <p className="text-gray-500">Berita yang Anda cari mungkin telah dihapus atau diubah tautannya.</p>
        <Link to="/berita" className="inline-flex items-center space-x-2 text-primary font-bold">
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Berita</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back button */}
      <Link to="/berita" className="inline-flex items-center space-x-2 text-gray-500 hover:text-primary font-bold text-sm mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Berita</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Content */}
        <article className="lg:col-span-8 space-y-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight font-serif m-0">
            {berita.judul}
          </h1>

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-6 border-y border-gray-100 py-4 text-xs font-semibold text-gray-500">
            <div className="flex items-center space-x-3">
              <img
                src={berita.penulis?.foto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}
                alt={berita.penulis?.nama}
                className="w-9 h-9 rounded-full object-cover"
              />
              <div>
                <span className="text-gray-800 font-bold block">{berita.penulis?.nama}</span>
                <span className="text-[10px] text-gray-400 block">{berita.penulis?.jabatan || 'Pengurus'}</span>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{new Date(berita.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4 text-gray-400" />
              <span>{berita.views} Kali Dilihat</span>
            </div>
          </div>

          {/* Thumbnail */}
          {berita.thumbnail && (
            <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 bg-gray-50 aspect-video">
              <img
                src={berita.thumbnail}
                alt={berita.judul}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Content Body */}
          <div
            className="prose max-w-none text-gray-700 leading-relaxed space-y-4 text-base font-normal pt-4"
            dangerouslySetInnerHTML={{ __html: berita.konten }}
          ></div>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          {/* Share widget */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider border-b border-gray-100 pb-2">Bagikan Berita</h4>
            <div className="flex gap-3">
              <button
                onClick={() => alert('Link berita disalin!')}
                className="flex-1 flex items-center justify-center space-x-2 bg-green-50 text-primary border border-green-200 py-2.5 rounded-xl text-sm font-bold hover:bg-primary hover:text-white transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>Salin Tautan</span>
              </button>
            </div>
          </div>

          {/* Latest News */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider border-b border-gray-100 pb-2">Berita Lainnya</h4>
            <div className="space-y-4">
              {latest.length > 0 ? (
                latest.map(item => (
                  <div key={item.id} className="flex gap-4">
                    {item.thumbnail && (
                      <img
                        src={item.thumbnail}
                        alt={item.judul}
                        className="w-16 h-16 rounded-xl object-cover flex-shrink-0 bg-gray-100"
                      />
                    )}
                    <div className="min-w-0 space-y-1">
                      <h5 className="font-bold text-gray-950 text-xs line-clamp-2 hover:text-primary transition-colors leading-snug">
                        <Link to={`/berita/${item.slug}`}>{item.judul}</Link>
                      </h5>
                      <span className="text-[10px] text-gray-400 font-bold block">
                        {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-400 font-semibold">Tidak ada berita lain.</p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
