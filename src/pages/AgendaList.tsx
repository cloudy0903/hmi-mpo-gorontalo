import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, Clock, Info } from 'lucide-react';
import { dbService } from '../services/db';
import { Agenda } from '../types';

export const AgendaList: React.FC = () => {
  const [agendas, setAgendas] = useState<Agenda[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAgendas = async () => {
      try {
        const list = await dbService.agenda.list();
        setAgendas(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAgendas();
  }, []);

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
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span>Garasi Kegiatan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif m-0">Agenda Himpunan</h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto">
            Jadwal kegiatan, diskusi publik, kajian keagamaan, latihan kepemimpinan (LK), dan agenda resmi kepengurusan.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {agendas.length > 0 ? (
          <div className="relative border-l-2 border-gray-250 ml-4 md:ml-32 space-y-10 py-4">
            {agendas.map(item => {
              const startDate = new Date(item.tanggal_mulai);
              const endDate = new Date(item.tanggal_selesai);
              
              return (
                <div key={item.id} className="relative pl-8 sm:pl-12 group">
                  {/* Timeline point */}
                  <span className="absolute -left-[11px] top-1.5 w-5 h-5 bg-white border-4 border-primary rounded-full group-hover:bg-primary transition-colors"></span>
                  
                  {/* Date label for larger screens */}
                  <div className="hidden md:block absolute -left-32 top-0.5 w-24 text-right">
                    <span className="text-sm font-bold text-gray-900 block leading-none">
                      {startDate.toLocaleDateString('id-ID', { day: 'numeric' })}
                    </span>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mt-1">
                      {startDate.toLocaleDateString('id-ID', { month: 'short' })}
                    </span>
                  </div>

                  {/* Card content */}
                  <div className="bg-white rounded-3xl border border-gray-150 p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow space-y-4">
                    <div className="space-y-2">
                      {/* Mobile date badge */}
                      <span className="md:hidden inline-flex items-center space-x-1 bg-green-50 text-primary border border-green-200 text-xs font-bold px-2.5 py-1 rounded-full mb-2">
                        {startDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                      
                      <h3 className="text-lg md:text-xl font-bold text-gray-950 m-0 leading-snug">
                        {item.judul}
                      </h3>
                    </div>

                    {/* Metadata */}
                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500">
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{item.lokasi}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>
                          {startDate.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} - {endDate.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WITA
                        </span>
                      </span>
                    </div>

                    {item.deskripsi && (
                      <div className="text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4 font-normal">
                        {item.deskripsi}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-700">Tidak ada agenda terdekat</h3>
            <p className="text-sm text-gray-500 max-w-xs mx-auto mt-1">Belum ada jadwal agenda yang diumumkan untuk saat ini.</p>
          </div>
        )}
      </div>
    </div>
  );
};
