import React, { useEffect, useState } from 'react';
import { Archive, Download, FileText, Search, Tag } from 'lucide-react';
import { dbService } from '../services/db';
import { Dokumen } from '../types';

export const ArsipList: React.FC = () => {
  const [documents, setDocuments] = useState<Dokumen[]>([]);
  const [filtered, setFiltered] = useState<Dokumen[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDocs = async () => {
      try {
        const list = await dbService.dokumen.list();
        setDocuments(list);
        setFiltered(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDocs();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    if (!val.trim()) {
      setFiltered(documents);
    } else {
      setFiltered(documents.filter(d =>
        d.judul.toLowerCase().includes(val.toLowerCase()) ||
        d.kategori.toLowerCase().includes(val.toLowerCase())
      ));
    }
  };

  const handleDownload = (doc: Dokumen) => {
    alert(`Mengunduh dokumen: ${doc.judul}\nFormat: PDF`);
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
            <Archive className="w-4 h-4 text-emerald-400" />
            <span>Kearsipan Organisasi</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif m-0">Arsip & Dokumen Resmi</h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto">
            Akses konstitusi AD/ART HMI, GBHO, ketetapan kongres/musyawarah cabang, silabus perkaderan, serta berkas administratif penting.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Search filter */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-2xl border border-gray-150 shadow-sm gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari nama berkas..."
              value={search}
              onChange={handleSearch}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
          <div className="text-xs text-gray-500 font-bold">
            Total Berkas: {filtered.length} Dokumen
          </div>
        </div>

        {/* List of files */}
        {filtered.length > 0 ? (
          <div className="bg-white border border-gray-150 rounded-3xl shadow-sm overflow-hidden divide-y divide-gray-100">
            {filtered.map(doc => (
              <div key={doc.id} className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center flex-shrink-0 border border-red-150">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-gray-900 text-sm sm:text-base m-0 leading-snug">{doc.judul}</h3>
                    <div className="flex items-center space-x-3 text-xs text-gray-400 font-semibold">
                      <span className="flex items-center space-x-1">
                        <Tag className="w-3.5 h-3.5" />
                        <span>{doc.kategori}</span>
                      </span>
                      <span>•</span>
                      <span>Diunggah: {new Date(doc.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleDownload(doc)}
                  className="flex items-center justify-center space-x-2 bg-green-50 text-primary border border-green-200 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-primary hover:text-white transition-all self-start sm:self-center"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh PDF</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <Archive className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-700">Berkas tidak ditemukan</h3>
            <p className="text-sm text-gray-500 max-w-xs mx-auto mt-1">Coba ketik kata kunci penelusuran lainnya.</p>
          </div>
        )}
      </div>
    </div>
  );
};
