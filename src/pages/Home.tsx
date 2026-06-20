import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, BookOpen, Calendar, Image as ImageIcon, ArrowRight, Award, Bookmark, Users, ChevronRight } from 'lucide-react';
import { dbService } from '../services/db';
import { Berita, Artikel, Agenda, Galeri } from '../types';

export const Home: React.FC = () => {
  const [stats, setStats] = useState({ kaderCount: 0, beritaCount: 0, artikelCount: 0, kegiatanCount: 0 });
  const [latestBerita, setLatestBerita] = useState<Berita[]>([]);
  const [latestArtikel, setLatestArtikel] = useState<Artikel[]>([]);
  const [agendas, setAgendas] = useState<Agenda[]>([]);
  const [galeri, setGaleri] = useState<Galeri[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsData = await dbService.getStats();
        setStats(statsData);

        const bList = await dbService.berita.list();
        setLatestBerita(bList.filter(b => b.status === 'published').slice(0, 3));

        const aList = await dbService.artikel.list();
        setLatestArtikel(aList.filter(a => a.status === 'published').slice(0, 3));

        const agList = await dbService.agenda.list();
        setAgendas(agList.slice(0, 3));

        const gList = await dbService.galeri.list();
        setGaleri(gList.slice(0, 4));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-16 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-emerald-800 text-white py-24 px-4 sm:px-6 lg:px-8">
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl opacity-20"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-xs sm:text-sm font-semibold tracking-wide">
            <Award className="w-4 h-4 text-emerald-400" />
            <span>Portal Resmi HMI MPO Cabang Gorontalo</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white max-w-4xl mx-auto font-serif">
            Membina Insan Akademis, Pencipta, Pengabdi yang Bernafaskan Islam
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto font-normal">
            Selamat datang di wadah intelektual, perjuangan, dan perkaderan Himpunan Mahasiswa Islam (HMI) Majelis Penyelamat Organisasi Cabang Gorontalo.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <Link
              to="/tentang-kami/sejarah-hmi"
              className="w-full sm:w-auto bg-primary hover:bg-secondary text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5"
            >
              Kenali HMI MPO
            </Link>
            <Link
              to="/kontak"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold px-8 py-3.5 rounded-xl backdrop-blur-md transition-all hover:-translate-y-0.5"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Sambutan Ketua Umum */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-4 bg-gradient-to-tr from-green-950 to-primary flex items-center justify-center p-8 relative min-h-[300px]">
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]"></div>
            <div className="relative text-center">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300"
                alt="Ketua Umum"
                className="w-32 h-32 rounded-full border-4 border-emerald-400 mx-auto object-cover shadow-xl mb-4"
              />
              <h3 className="text-xl font-bold text-white mb-0">Ahmad M. Yusuf</h3>
              <p className="text-xs text-emerald-300 font-semibold uppercase tracking-wider mt-1">Ketua Umum Cabang</p>
            </div>
          </div>
          <div className="lg:col-span-8 p-8 sm:p-12 flex flex-col justify-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 border-l-4 border-primary pl-4 font-serif">Sambutan Ketua Umum</h2>
            <div className="text-gray-600 leading-relaxed space-y-4">
              <p className="italic">
                "Assalamu'alaikum Warahmatullahi Wabarakatuh,"
              </p>
              <p>
                Puji syukur senantiasa kita panjatkan ke hadirat Allah SWT atas limpahan rahmat dan hidayah-Nya. Shalawat serta salam semoga tercurah kepada baginda Rasulullah SAW, teladan sejati dalam perjuangan menegakkan kebenaran.
              </p>
              <p>
                Kehadiran Sistem Informasi HMI MPO Cabang Gorontalo ini merupakan wujud transformasi digital gerakan kita. Portal ini dirancang untuk menyatukan gerak kader, mendokumentasikan khazanah pemikiran, mempublikasikan program kerja, dan menjadi jembatan komunikasi resmi antara himpunan dengan masyarakat umum.
              </p>
              <p className="font-semibold text-gray-800">
                Yakin Usaha Sampai!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Statistik Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Kader Aktif', value: stats.kaderCount, icon: Users, color: 'from-green-500 to-emerald-600' },
            { label: 'Berita Terpublikasi', value: stats.beritaCount, icon: Newspaper, color: 'from-emerald-600 to-teal-700' },
            { label: 'Artikel & Opini', value: stats.artikelCount, icon: BookOpen, color: 'from-teal-700 to-cyan-800' },
            { label: 'Agenda Kegiatan', value: stats.kegiatanCount, icon: Calendar, color: 'from-cyan-800 to-green-900' }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-md flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${item.color} flex items-center justify-center text-white shadow-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-2xl sm:text-3xl font-extrabold text-gray-900 block">{item.value}</span>
                  <span className="text-xs sm:text-sm text-gray-500 font-semibold">{item.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Berita Terbaru */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 font-serif">Berita Terbaru</h2>
            <p className="text-sm text-gray-500 font-semibold mt-1">Ikuti liputan kegiatan terhangat dari cabang dan komisariat</p>
          </div>
          <Link to="/berita" className="text-primary hover:text-secondary font-bold text-sm flex items-center space-x-1 group">
            <span>Lihat Semua Berita</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestBerita.length > 0 ? (
            latestBerita.map(berita => (
              <article key={berita.id} className="bg-white rounded-2xl border border-gray-150 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col group">
                <div className="aspect-video w-full overflow-hidden bg-gray-100 relative">
                  <img
                    src={berita.thumbnail || 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=600'}
                    alt={berita.judul}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full uppercase">
                    Berita
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-xs text-gray-400 font-bold block">
                      {new Date(berita.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-primary transition-colors line-clamp-2">
                      <Link to={`/berita/${berita.slug}`}>{berita.judul}</Link>
                    </h3>
                  </div>
                  <Link
                    to={`/berita/${berita.slug}`}
                    className="text-primary hover:text-secondary font-bold text-sm inline-flex items-center space-x-1 group-hover:underline"
                  >
                    <span>Baca Selengkapnya</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-3 text-center py-12 text-gray-400 font-semibold bg-white rounded-2xl border border-dashed border-gray-200">
              Belum ada berita terbit.
            </div>
          )}
        </div>
      </section>

      {/* 5. Artikel Terbaru */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 font-serif">Artikel Intelektual</h2>
            <p className="text-sm text-gray-500 font-semibold mt-1">Wadah menuangkan pemikiran kritis dan reflektif dari kader</p>
          </div>
          <Link to="/artikel" className="text-primary hover:text-secondary font-bold text-sm flex items-center space-x-1 group">
            <span>Lihat Semua Artikel</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestArtikel.length > 0 ? (
            latestArtikel.map(artikel => (
              <article key={artikel.id} className="bg-white rounded-2xl border border-gray-100 shadow-md p-6 flex flex-col justify-between hover:shadow-lg transition-shadow group">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Bookmark className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Gagasan & Kajian</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-primary transition-colors line-clamp-2">
                    <Link to={`/artikel/${artikel.slug}`}>{artikel.judul}</Link>
                  </h3>
                  <div className="text-sm text-gray-500 line-clamp-3 font-normal" dangerouslySetInnerHTML={{ __html: artikel.konten }}></div>
                </div>
                
                <div className="border-t border-gray-100 pt-4 mt-6 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={artikel.penulis?.foto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}
                      alt={artikel.penulis?.nama}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <span className="text-xs font-bold text-gray-800 block">{artikel.penulis?.nama}</span>
                      <span className="text-[10px] text-gray-400 block">{artikel.penulis?.komisariat}</span>
                    </div>
                  </div>
                  <Link to={`/artikel/${artikel.slug}`} className="p-2 bg-green-50 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-3 text-center py-12 text-gray-400 font-semibold bg-white rounded-2xl border border-dashed border-gray-200">
              Belum ada artikel terbit.
            </div>
          )}
        </div>
      </section>

      {/* 6. Agenda & Galeri */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Agenda */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex justify-between items-end border-b border-gray-150 pb-4">
            <h2 className="text-2xl font-bold text-gray-900 font-serif">Agenda Mendatang</h2>
            <Link to="/agenda" className="text-primary hover:text-secondary text-xs font-bold uppercase tracking-wider">Semua Agenda</Link>
          </div>

          <div className="space-y-4">
            {agendas.length > 0 ? (
              agendas.map(agenda => (
                <div key={agenda.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start space-x-4">
                  <div className="bg-green-50 border border-green-200 text-primary p-3 rounded-lg flex flex-col items-center justify-center w-14 flex-shrink-0">
                    <span className="text-xs font-bold uppercase text-center block">
                      {new Date(agenda.tanggal_mulai).toLocaleDateString('id-ID', { month: 'short' })}
                    </span>
                    <span className="text-lg font-extrabold block leading-none mt-1">
                      {new Date(agenda.tanggal_mulai).toLocaleDateString('id-ID', { day: 'numeric' })}
                    </span>
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h4 className="font-bold text-gray-900 text-sm truncate">{agenda.judul}</h4>
                    <p className="text-xs text-gray-500 font-medium truncate">{agenda.lokasi}</p>
                    <span className="text-[10px] text-gray-400 block font-semibold">
                      {new Date(agenda.tanggal_mulai).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} - Selesai
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-gray-400 font-semibold bg-white rounded-xl border border-dashed border-gray-200">
                Tidak ada agenda terdekat.
              </div>
            )}
          </div>
        </div>

        {/* Galeri */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex justify-between items-end border-b border-gray-150 pb-4">
            <h2 className="text-2xl font-bold text-gray-900 font-serif">Galeri Terbaru</h2>
            <Link to="/galeri" className="text-primary hover:text-secondary text-xs font-bold uppercase tracking-wider">Lihat Galeri</Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {galeri.length > 0 ? (
              galeri.map(item => (
                <div key={item.id} className="relative rounded-xl overflow-hidden aspect-video group shadow-sm border border-gray-100 bg-gray-50">
                  <img
                    src={item.gambar}
                    alt={item.judul}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[9px] bg-primary text-white self-start px-2 py-0.5 rounded-full uppercase font-bold mb-1">
                      {item.kategori}
                    </span>
                    <h5 className="text-white text-xs font-bold leading-tight truncate">{item.judul}</h5>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-12 text-gray-400 font-semibold bg-white rounded-xl border border-dashed border-gray-200">
                Belum ada galeri diupload.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
