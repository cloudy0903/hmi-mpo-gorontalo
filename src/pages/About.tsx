import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Award, Compass, Users, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  const { section } = useParams<{ section: string }>();

  const getSidebarLinks = () => {
    const list = [
      { slug: 'sejarah-hmi', label: 'Sejarah HMI' },
      { slug: 'sejarah-hmi-mpo', label: 'Sejarah HMI MPO' },
      { slug: 'sejarah-cabang', label: 'Sejarah Cabang Gorontalo' },
      { slug: 'visi-misi', label: 'Visi & Misi' },
      { slug: 'struktur-organisasi', label: 'Struktur Organisasi' },
      { slug: 'komisariat', label: 'Daftar Komisariat' }
    ];
    return list;
  };

  const renderContent = () => {
    switch (section) {
      case 'sejarah-hmi':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 font-serif border-b border-gray-200 pb-3">Sejarah Berdirinya HMI</h2>
            <div className="prose max-w-none text-gray-600 space-y-4">
              <p>
                Himpunan Mahasiswa Islam (HMI) didirikan di Yogyakarta pada tanggal <strong>14 Rabiul Awal 1366 H</strong> yang bertepatan dengan tanggal <strong>5 Februari 1947</strong>. Organisasi ini diprakarsai oleh <strong>Lafran Pane</strong> bersama 14 orang mahasiswa Sekolah Tinggi Islam (STI) yang kini bernama Universitas Islam Indonesia (UII).
              </p>
              <p>
                Pendirian HMI dilatarbelakangi oleh kondisi bangsa Indonesia yang baru merdeka dan memerlukan kontribusi pemuda serta mahasiswa Islam dalam mempertahankan kemerdekaan, serta kebutuhan akan wadah pembinaan keagamaan yang moderat bagi kalangan akademisi.
              </p>
              <p className="font-semibold text-gray-800">
                Tujuan awal pembentukan HMI adalah:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Mempertahankan Negara Republik Indonesia dan mempertinggi derajat Rakyat Indonesia.</li>
                <li>Menegakkan dan mengembangkan ajaran agama Islam.</li>
              </ul>
              <p>
                Sebagai organisasi mahasiswa tertua di tanah air, HMI telah melahirkan banyak tokoh bangsa yang berkiprah di berbagai sektor pemerintahan, sosial, akademisi, dan profesional.
              </p>
            </div>
          </div>
        );
      case 'sejarah-hmi-mpo':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 font-serif border-b border-gray-200 pb-3">Sejarah HMI MPO (Majelis Penyelamat Organisasi)</h2>
            <div className="prose max-w-none text-gray-600 space-y-4">
              <p>
                HMI MPO (Majelis Penyelamat Organisasi) lahir sebagai wujud konsistensi perjuangan kader HMI dalam menjaga independensi etis dan organisatoris Himpunan.
              </p>
              <p>
                Pada masa pemerintahan Orde Baru (tahun 1980-an), dikeluarkan kebijakan yang mengharuskan seluruh organisasi kemasyarakatan dan kepemudaan untuk menggunakan <strong>Pancasila sebagai asas tunggal</strong> (dikenal dengan UU Keormasan). Di dalam tubuh HMI terjadi perdebatan sengit mengenai penerapan aturan ini.
              </p>
              <p>
                Kongres HMI ke-16 di Padang (1986) secara formal memutuskan untuk mengubah asas Islam menjadi asas Pancasila. Sebagian kader yang dipelopori oleh cabang-cabang progresif menolak perubahan asas tersebut karena memandang Islam sebagai asas merupakan fondasi teologis-ideologis HMI yang tidak dapat ditawar.
              </p>
              <p>
                Kelompok yang konsisten mempertahankan asas Islam ini kemudian membentuk wadah koordinasi bernama <strong>Majelis Penyelamat Organisasi (MPO) HMI</strong> untuk menyelamatkan khittah perjuangan organisasi. Sejak saat itu perjuangan HMI berjalan dalam dua struktur: HMI (yang berasaskan Pancasila, sering disebut HMI Dipo) dan HMI MPO (yang tetap konsisten berasaskan Islam).
              </p>
              <div className="bg-green-50 border border-green-200 p-4 rounded-xl">
                <p className="font-semibold text-primary m-0">
                  Prinsip utama perjuangan HMI MPO adalah konsistensi pada Independensi Etis dan Independensi Organisatoris, serta menjadikan Islam sebagai sumber inspirasi perjuangan sosial, intelektual, dan gerakan mahasiswa.
                </p>
              </div>
            </div>
          </div>
        );
      case 'sejarah-cabang':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 font-serif border-b border-gray-200 pb-3">Sejarah HMI MPO Cabang Gorontalo</h2>
            <div className="prose max-w-none text-gray-600 space-y-4">
              <p>
                Keberadaan HMI MPO Cabang Gorontalo berawal dari inisiatif para kader mahasiswa yang bertekad membawa diskursus gerakan intelektual kritis ke bumi Serambi Madinah.
              </p>
              <p>
                Didirikan pada dekade 2000-an, HMI MPO Cabang Gorontalo secara konsisten melakukan kaderisasi mahasiswa di berbagai perguruan tinggi di Gorontalo. Gerakan diawali dengan berdirinya komisariat-komisariat rintisan di Universitas Negeri Gorontalo (UNG) dan IAIN Sultan Amai Gorontalo.
              </p>
              <p>
                Dalam perjalanannya, HMI MPO Cabang Gorontalo aktif mengawal berbagai kebijakan publik daerah, menyelenggarakan aksi sosial kemanusiaan, serta memfasilitasi kajian-kajian keislaman dan keilmuan yang progresif bagi mahasiswa.
              </p>
            </div>
          </div>
        );
      case 'visi-misi':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 font-serif border-b border-gray-200 pb-3">Visi & Misi HMI MPO</h2>
            <div className="space-y-6 text-gray-600">
              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-3">
                <div className="flex items-center space-x-2 text-primary">
                  <Compass className="w-6 h-6" />
                  <h3 className="text-lg font-bold text-gray-900 m-0">Visi Utama</h3>
                </div>
                <p className="text-base italic leading-relaxed">
                  "Terbinanya insan akademis, pencipta, pengabdi yang bernafaskan Islam dan bertanggung jawab atas terwujudnya tatanan masyarakat yang diridhai Allah Subhanahu Wa Ta'ala."
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-4">
                <div className="flex items-center space-x-2 text-primary">
                  <ShieldCheck className="w-6 h-6" />
                  <h3 className="text-lg font-bold text-gray-900 m-0">Misi Organisasi</h3>
                </div>
                <ul className="space-y-3 pl-2">
                  {[
                    'Membina karakter spiritual keislaman kader yang berlandaskan tauhid murni.',
                    'Menyelenggarakan perkaderan formal dan informal guna membentuk profil kader intelektual yang kritis dan solutif.',
                    'Melakukan gerakan advokasi dan pendampingan sosial kemasyarakatan demi terwujudnya keadilan sosial.',
                    'Berperan aktif dalam pengembangan wacana keilmuan, kebudayaan, dan teknologi modern bernilai luhur.',
                    'Menguatkan tata kelola organisasi yang profesional, modern, dan mandiri.'
                  ].map((misi, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{misi}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      case 'struktur-organisasi':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 font-serif border-b border-gray-200 pb-3">Struktur Organisasi HMI MPO Cabang Gorontalo</h2>
            <p className="text-gray-600">
              Berikut susunan kepengurusan struktural HMI MPO Cabang Gorontalo Periode 2026-2027:
            </p>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 bg-white border border-gray-150 rounded-2xl overflow-hidden shadow-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Jabatan</th>
                    <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Nama Lengkap</th>
                    <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Asal Komisariat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm text-gray-600">
                  <tr>
                    <td className="px-6 py-4 font-bold text-gray-950">Ketua Umum</td>
                    <td className="px-6 py-4">Ahmad M. Yusuf</td>
                    <td className="px-6 py-4">Komisariat Hukum UNG</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-bold text-gray-950">Sekretaris Umum</td>
                    <td className="px-6 py-4">Siti Nurhaliza</td>
                    <td className="px-6 py-4">Komisariat Tarbiyah IAIN</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-bold text-gray-950">Bendahara Umum</td>
                    <td className="px-6 py-4">Rivaldi Hasan</td>
                    <td className="px-6 py-4">Komisariat Ekonomi UNG</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-bold text-gray-950">Kabid. Pembinaan Anggota (PA)</td>
                    <td className="px-6 py-4">Fahri Al-Fatih</td>
                    <td className="px-6 py-4">Komisariat Teknik UNG</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-bold text-gray-950">Kabid. Partisipasi Pembangunan Daerah (PPD)</td>
                    <td className="px-6 py-4">Zulkifli Monoarfa</td>
                    <td className="px-6 py-4">Komisariat Sospol UNG</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'komisariat':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 font-serif border-b border-gray-200 pb-3">Daftar Komisariat Selingkup Cabang</h2>
            <p className="text-gray-600">
              Komisariat merupakan ujung tombak perkaderan dan pembinaan mahasiswa tingkat basis di perguruan tinggi. Berikut komisariat aktif di bawah naungan HMI MPO Cabang Gorontalo:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { nama: 'Komisariat Hukum UNG', kampus: 'Universitas Negeri Gorontalo', kaderCount: 35, alamat: 'Kampus 1 UNG' },
                { nama: 'Komisariat Tarbiyah IAIN', kampus: 'IAIN Sultan Amai Gorontalo', kaderCount: 42, alamat: 'Kampus Barat IAIN' },
                { nama: 'Komisariat Teknik UNG', kampus: 'Universitas Negeri Gorontalo', kaderCount: 28, alamat: 'Kampus 4 UNG (Kabila)' },
                { nama: 'Komisariat Ushuluddin IAIN', kampus: 'IAIN Sultan Amai Gorontalo', kaderCount: 24, alamat: 'Kampus Limboto IAIN' }
              ].map((kom, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-150 shadow-sm space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-900 m-0 text-base">{kom.nama}</h3>
                    <span className="text-[10px] bg-green-50 text-primary border border-green-200 font-bold px-2 py-0.5 rounded-full">
                      {kom.kaderCount} Kader
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 space-y-1">
                    <p className="m-0 flex items-center space-x-1">
                      <Users className="w-3.5 h-3.5 text-gray-400" />
                      <span>{kom.kampus}</span>
                    </p>
                    <p className="m-0 flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span>{kom.alamat}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-800">Halaman tidak ditemukan</h2>
            <p className="text-gray-500 mt-2">Silakan pilih menu di sidebar.</p>
          </div>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Nav */}
        <aside className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-gray-150 p-4 space-y-1 shadow-sm sticky top-24">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider px-3 mb-3">Menu Profil</h4>
            {getSidebarLinks().map(link => {
              const active = section === link.slug;
              return (
                <Link
                  key={link.slug}
                  to={`/tentang-kami/${link.slug}`}
                  className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? 'bg-primary text-white shadow-md shadow-primary/20'
                      : 'text-gray-600 hover:bg-green-50 hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </aside>

        {/* Content Area */}
        <div className="lg:col-span-9 bg-white rounded-3xl border border-gray-100 shadow-xl p-8 sm:p-12">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};
