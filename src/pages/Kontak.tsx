import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle } from 'lucide-react';

export const Kontak: React.FC = () => {
  const [formData, setFormData] = useState({ nama: '', email: '', subjek: '', pesan: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.email || !formData.pesan) {
      alert('Harap isi nama, email, dan pesan Anda!');
      return;
    }
    // Simulate sending message
    setSent(true);
    setFormData({ nama: '', email: '', subjek: '', pesan: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Banner */}
      <section className="bg-gradient-to-r from-green-950 to-primary text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold">
            <Mail className="w-4 h-4 text-emerald-400" />
            <span>Hubungi Himpunan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif m-0">Kontak Kami</h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto">
            Silakan kirim kritik, saran, pertanyaan kemitraan, atau pertanyaan pendaftaran kader baru melalui formulir resmi di bawah ini.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-gray-900 border-l-4 border-primary pl-4 font-serif">Sekretariat Cabang</h3>
            <p className="text-sm text-gray-500 font-medium">
              Anda juga dapat berkunjung langsung ke wisma atau sekretariat HMI MPO Cabang Gorontalo di alamat berikut:
            </p>

            <div className="space-y-6 text-sm text-gray-600">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 text-primary border border-green-150 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 m-0">Alamat Wisma</h4>
                  <p className="text-gray-500 mt-1 leading-relaxed">Jl. H.B. Jassin, Kel. Wumialo, Kec. Kota Tengah, Kota Gorontalo, Provinsi Gorontalo, Indonesia 96128</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 text-primary border border-green-150 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 m-0">Alamat Email</h4>
                  <p className="text-gray-500 mt-1 leading-relaxed">kontak@hmimpo-gorontalo.or.id<br />hmimpogorontalo@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 text-primary border border-green-150 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 m-0">Saluran Telepon / WA</h4>
                  <p className="text-gray-500 mt-1 leading-relaxed">+62 812-3456-7890 (Ketum)<br />+62 823-4567-8901 (Sekum)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-150 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-gray-900 border-l-4 border-primary pl-4 font-serif">Kirim Pesan Langsung</h3>
            
            {sent && (
              <div className="bg-green-50 border border-green-200 text-primary p-4 rounded-2xl text-sm font-semibold">
                Pesan Anda berhasil dikirim! Kami akan segera menindaklanjuti saran/pertanyaan Anda. Terima kasih.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase">Nama Lengkap</label>
                  <input
                    type="text"
                    value={formData.nama}
                    onChange={e => setFormData({ ...formData, nama: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="Nama Anda"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase">Alamat Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="email@anda.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase">Subjek Pesan</label>
                <input
                  type="text"
                  value={formData.subjek}
                  onChange={e => setFormData({ ...formData, subjek: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="Kategori pesan"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase">Isi Pesan Anda</label>
                <textarea
                  rows={5}
                  value={formData.pesan}
                  onChange={e => setFormData({ ...formData, pesan: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 bg-primary hover:bg-secondary text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Pesan</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
