import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, ArrowLeft, MessageSquare, Share2 } from 'lucide-react';
import { dbService } from '../services/db';
import { Opini } from '../types';

export const OpiniDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [opini, setOpini] = useState<Opini | null>(null);
  const [otherOpini, setOtherOpini] = useState<Opini[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!slug) return;
      try {
        setLoading(true);
        const data = await dbService.opini.getBySlug(slug);
        setOpini(data);

        // Fetch other opini items
        const list = await dbService.opini.list();
        setOtherOpini(list.filter(o => o.status === 'published' && o.slug !== slug).slice(0, 3));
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

  if (!opini) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Opini tidak ditemukan</h2>
        <p className="text-gray-500">Opini yang Anda cari mungkin masih dalam tahap moderasi pengurus.</p>
        <Link to="/opini" className="inline-flex items-center space-x-2 text-primary font-bold">
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Opini</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back button */}
      <Link to="/opini" className="inline-flex items-center space-x-2 text-gray-500 hover:text-primary font-bold text-sm mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Opini</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Content */}
        <article className="lg:col-span-8 space-y-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight font-serif m-0">
            {opini.judul}
          </h1>

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-6 border-y border-gray-100 py-4 text-xs font-semibold text-gray-500">
            <div className="flex items-center space-x-3">
              <img
                src={opini.penulis?.foto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}
                alt={opini.penulis?.nama}
                className="w-9 h-9 rounded-full object-cover"
              />
              <div>
                <span className="text-gray-800 font-bold block">{opini.penulis?.nama}</span>
                <span className="text-[10px] text-gray-400 block">{opini.penulis?.komisariat} | {opini.penulis?.jabatan || 'Kader'}</span>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{new Date(opini.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center space-x-1 text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Mimbar Opini</span>
            </div>
          </div>

          {/* Content Body */}
          <div
            className="prose max-w-none text-gray-700 leading-relaxed space-y-4 text-base font-normal pt-4"
            dangerouslySetInnerHTML={{ __html: opini.konten }}
          ></div>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          {/* Share */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider border-b border-gray-100 pb-2">Bagikan Opini</h4>
            <button
              onClick={() => alert('Link opini disalin!')}
              className="w-full flex items-center justify-center space-x-2 bg-green-50 text-primary border border-green-200 py-2.5 rounded-xl text-sm font-bold hover:bg-primary hover:text-white transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>Salin Tautan</span>
            </button>
          </div>

          {/* Other Opini */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider border-b border-gray-100 pb-2">Opini Lainnya</h4>
            <div className="space-y-4">
              {otherOpini.length > 0 ? (
                otherOpini.map(item => (
                  <div key={item.id} className="min-w-0 space-y-1">
                    <h5 className="font-bold text-gray-950 text-xs line-clamp-2 hover:text-primary transition-colors leading-snug">
                      <Link to={`/opini/${item.slug}`}>{item.judul}</Link>
                    </h5>
                    <span className="text-[10px] text-gray-400 font-bold block">
                      Oleh: {item.penulis?.nama}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-400 font-semibold">Tidak ada opini lain.</p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
