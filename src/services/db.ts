import { createClient } from '@supabase/supabase-js';
import { User, Berita, Artikel, Opini, Galeri, Agenda, Dokumen } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '';

// Singleton client to prevent multiple GoTrueClient instances warning on Hot Module Replacement (HMR)
const getSupabaseClient = () => {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  if (typeof window !== 'undefined') {
    const targetWindow = window as any;
    if (!targetWindow.__supabaseInstance) {
      targetWindow.__supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
    }
    return targetWindow.__supabaseInstance;
  }
  return createClient(supabaseUrl, supabaseAnonKey);
};

export const supabase = getSupabaseClient();

// ==========================================
// MOCK DATA SEED
// ==========================================

const defaultUsers: User[] = [
  {
    id: 'user-admin-id',
    nama: 'Ahmad M. Yusuf',
    email: 'admin@hmimpo-gorontalo.or.id',
    role: 'super_admin',
    foto: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
    komisariat: 'Komisariat Hukum UNG',
    jabatan: 'Super Admin',
    created_at: new Date(2026, 1, 1).toISOString()
  },
  {
    id: 'user-pengurus-id',
    nama: 'Siti Nurhaliza',
    email: 'pengurus@hmimpo-gorontalo.or.id',
    role: 'pengurus',
    foto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    komisariat: 'Komisariat Tarbiyah IAIN',
    jabatan: 'Sekretaris Umum',
    created_at: new Date(2026, 1, 15).toISOString()
  },
  {
    id: 'user-kader-id',
    nama: 'Fahri Al-Fatih',
    email: 'kader@hmimpo-gorontalo.or.id',
    role: 'kader',
    foto: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200',
    komisariat: 'Komisariat Teknik UNG',
    jabatan: 'Anggota Biasa',
    created_at: new Date(2026, 2, 10).toISOString()
  }
];

const defaultBerita: Berita[] = [
  {
    id: 'berita-1',
    judul: 'HMI MPO Cabang Gorontalo Sukses Gelar Latihan Kader I (Masta)',
    slug: 'hmi-mpo-cabang-gorontalo-sukses-gelar-latihan-kader-i-masta',
    konten: `<p><strong>Gorontalo, HMI MPO News -</strong> Himpunan Mahasiswa Islam (HMI) Cabang Gorontalo sukses menyelenggarakan Latihan Kader I (Masa Perkenalan Calon Anggota / Masta) yang bertempat di Aula Wisma HMI, Sabtu (15/06/2026).</p>
    <p>Kegiatan ini diikuti oleh puluhan mahasiswa dari berbagai kampus di Provinsi Gorontalo, di antaranya Universitas Negeri Gorontalo (UNG), IAIN Sultan Amai Gorontalo, dan Universitas Muhammadiyah Gorontalo.</p>
    <p>Ketua Umum HMI MPO Cabang Gorontalo dalam sambutannya menekankan pentingnya Latihan Kader I sebagai pintu gerbang perjuangan intelektual mahasiswa muslim. "HMI hadir untuk membina insan akademis, pencipta, pengabdi yang bernafaskan Islam, dan bertanggung jawab atas terwujudnya masyarakat adil makmur yang diridhai Allah SWT," ujarnya.</p>
    <p>Selama tiga hari, peserta dibekali dengan berbagai materi mendasar seperti Sejarah HMI, Nilai-Nilai Dasar Perjuangan (NDP), Konsep Keislaman dan Keindonesiaan, serta Retorika dan Kepemimpinan.</p>`,
    thumbnail: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=600',
    status: 'published',
    penulis_id: 'user-pengurus-id',
    views: 145,
    created_at: new Date(2026, 5, 15).toISOString()
  },
  {
    id: 'berita-2',
    judul: 'Pelantikan Pengurus Baru: Menatap Masa Depan Organisasi yang Progresif',
    slug: 'pelantikan-pengurus-baru-menatap-masa-depan-organisasi-yang-progresif',
    konten: `<p><strong>Gorontalo -</strong> Jajaran pengurus HMI MPO Cabang Gorontalo periode 2026-2027 resmi dilantik. Upacara pelantikan berlangsung khidmat di Hotel Grand Q Gorontalo, dihadiri oleh alumni, perwakilan organisasi kepemudaan (OKP), serta perwakilan pemerintah daerah.</p>
    <p>Pelantikan ini mengusung tema "Revitalisasi Gerakan Khittah HMI: Menjawab Tantangan Zaman di Era Transformed Digital". Ketua Umum terlantik menyampaikan komitmennya untuk mengembalikan marwah gerakan intelektual HMI MPO di Gorontalo.</p>
    <p>"HMI MPO Cabang Gorontalo akan terus menjadi mitra kritis pemerintah daerah dalam mengawal kebijakan publik, sekaligus menjadi wadah pencetak kader bangsa yang berintegritas tinggi," ungkap Ketua Umum terpilih.</p>`,
    thumbnail: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600',
    status: 'published',
    penulis_id: 'user-admin-id',
    views: 98,
    created_at: new Date(2026, 5, 1).toISOString()
  }
];

const defaultArtikel: Artikel[] = [
  {
    id: 'artikel-1',
    judul: 'Khittah Perjuangan HMI dalam Mewujudkan Keadilan Sosial',
    slug: 'khittah-perjuangan-hmi-dalam-mewujudkan-keadilan-sosial',
    konten: `<p>Sebagai organisasi mahasiswa Islam tertua di Indonesia, HMI memikul tanggung jawab moral dan intelektual yang besar. Khittah perjuangan HMI sejatinya mengarahkan setiap kadernya untuk senantiasa berpihak pada kebenaran dan keadilan sosial (Mustadh'afin).</p>
    <p>Dalam konteks modern, tantangan keadilan sosial menjelma dalam bentuk ketimpangan ekonomi, akses pendidikan yang tidak merata, serta dominasi kapitalisme global. Kader HMI dituntut untuk tidak sekadar menjadi penonton, melainkan motor penggerak perubahan melalui gagasan-gagasan yang progresif dan solutif.</p>
    <p>Nilai-Nilai Dasar Perjuangan (NDP) HMI menjadi landasan teologis yang menerangi arah gerakan sosial ini. Memahami NDP berarti memahami bahwa tauhid harus dimanifestasikan dalam bentuk aksi nyata membela kemanusiaan.</p>`,
    status: 'published',
    penulis_id: 'user-kader-id',
    created_at: new Date(2026, 5, 18).toISOString()
  },
  {
    id: 'artikel-2',
    judul: 'Islam, Intelektualitas, dan Tantangan Era Kecerdasan Buatan (AI)',
    slug: 'islam-intelektualitas-dan-tantangan-era-kecerdasan-buatan-ai',
    konten: `<p>Perkembangan teknologi Kecerdasan Buatan (AI) membawa disrupsi di segala lini kehidupan, tidak terkecuali dunia akademik dan gerakan kemahasiswaan. Bagaimana seharusnya mahasiswa muslim memposisikan diri?</p>
    <p>Islam sejak awal menekankan pentingnya membaca (Iqra) dan menggunakan akal pikiran secara kritis. Kecerdasan Buatan seharusnya tidak menumpulkan pisau analisis kader, melainkan menjadi alat akselerasi dalam menyebarkan nilai-nilai kebaikan.</p>
    <p>Intelektualitas kader HMI diuji: apakah kita akan tergilas oleh arus disrupsi ini, atau kita mampu menungganginya untuk kemaslahatan umat? Jawaban tersebut berada pada keseriusan kita dalam memperdalam keilmuan dan menjaga integritas akademik.</p>`,
    status: 'published',
    penulis_id: 'user-kader-id',
    created_at: new Date(2026, 5, 10).toISOString()
  }
];

const defaultOpini: Opini[] = [
  {
    id: 'opini-1',
    judul: 'Menakar Arah Kebijakan Pendidikan di Provinsi Gorontalo',
    slug: 'menakar-arah-kebijakan-pendidikan-di-provinsi-gorontalo',
    konten: `<p>Kebijakan pendidikan di Gorontalo masih menyisakan beberapa catatan penting, terutama terkait pemerataan infrastruktur sekolah di daerah terpencil dan kualitas kompetensi guru.</p>
    <p>Anggaran pendidikan yang dialokasikan semestinya tidak sekadar habis untuk belanja birokrasi, namun difokuskan pada peningkatan kualitas literasi siswa. Kita membutuhkan kolaborasi lintas sektor yang berani keluar dari zona nyaman formalitas demi mencetak generasi Gorontalo yang unggul di masa mendatang.</p>`,
    status: 'published',
    penulis_id: 'user-kader-id',
    created_at: new Date(2026, 5, 19).toISOString()
  }
];

const defaultGaleri: Galeri[] = [
  {
    id: 'galeri-1',
    judul: 'Peserta Latihan Kader I HMI MPO Cabang Gorontalo 2026',
    gambar: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
    kategori: 'foto',
    created_at: new Date(2026, 5, 15).toISOString()
  },
  {
    id: 'galeri-2',
    judul: 'Diskusi Publik Refleksi Hari Kebangkitan Nasional',
    gambar: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800',
    kategori: 'foto',
    created_at: new Date(2026, 4, 20).toISOString()
  },
  {
    id: 'galeri-3',
    judul: 'Video Profil Perjuangan HMI MPO Gorontalo',
    gambar: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800',
    kategori: 'video',
    created_at: new Date(2026, 3, 10).toISOString()
  }
];

const defaultAgenda: Agenda[] = [
  {
    id: 'agenda-1',
    judul: 'Kajian NDP (Nilai-Nilai Dasar Perjuangan) Bab I-III',
    lokasi: 'Sekretariat HMI MPO Cabang Gorontalo',
    tanggal_mulai: new Date(2026, 5, 25, 19, 30).toISOString(),
    tanggal_selesai: new Date(2026, 5, 25, 22, 0).toISOString(),
    deskripsi: 'Kajian rutin wajib bagi kader muda HMI MPO untuk mendalami bab dasar ideologis organisasi.'
  },
  {
    id: 'agenda-2',
    judul: 'Intermediate Training (LK II) Tingkat Nasional',
    lokasi: 'BPKP Provinsi Gorontalo',
    tanggal_mulai: new Date(2026, 6, 10, 8, 0).toISOString(),
    tanggal_selesai: new Date(2026, 6, 17, 18, 0).toISOString(),
    deskripsi: 'Latihan Kader Tingkat Menengah (LK II) HMI MPO Cabang Gorontalo yang diikuti oleh delegasi cabang se-Indonesia.'
  }
];

const defaultDokumen: Dokumen[] = [
  {
    id: 'dokumen-1',
    judul: 'AD-ART HMI MPO Terbaru',
    file_url: '#',
    kategori: 'Konstitusi',
    created_at: new Date(2026, 0, 1).toISOString()
  },
  {
    id: 'dokumen-2',
    judul: 'Ketetapan Muscab HMI MPO Gorontalo Periode Sebelumnya',
    file_url: '#',
    kategori: 'Ketetapan Organisasi',
    created_at: new Date(2026, 4, 30).toISOString()
  }
];

// Initialize localStorage databases if not exists
const initLocalStorage = () => {
  if (!localStorage.getItem('db_users')) {
    localStorage.setItem('db_users', JSON.stringify(defaultUsers));
  }
  if (!localStorage.getItem('db_berita')) {
    localStorage.setItem('db_berita', JSON.stringify(defaultBerita));
  }
  if (!localStorage.getItem('db_artikel')) {
    localStorage.setItem('db_artikel', JSON.stringify(defaultArtikel));
  }
  if (!localStorage.getItem('db_opini')) {
    localStorage.setItem('db_opini', JSON.stringify(defaultOpini));
  }
  if (!localStorage.getItem('db_galeri')) {
    localStorage.setItem('db_galeri', JSON.stringify(defaultGaleri));
  }
  if (!localStorage.getItem('db_agenda')) {
    localStorage.setItem('db_agenda', JSON.stringify(defaultAgenda));
  }
  if (!localStorage.getItem('db_dokumen')) {
    localStorage.setItem('db_dokumen', JSON.stringify(defaultDokumen));
  }
  if (!localStorage.getItem('current_user')) {
    // Start with guest
    localStorage.setItem('current_user', JSON.stringify(null));
  }
};

if (typeof window !== 'undefined') {
  initLocalStorage();
}

// Helper to get local data
const getLocal = <T>(key: string): T[] => {
  if (typeof window === 'undefined') return [];
  const val = localStorage.getItem(key);
  return val ? JSON.parse(val) : [];
};

// Helper to set local data
const setLocal = <T>(key: string, data: T[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(data));
  }
};

// ==========================================
// DB SERVICE INTERFACE
// ==========================================

const isMockSession = (): boolean => {
  if (!supabase) return true;
  if (typeof window === 'undefined') return true;
  const cur = localStorage.getItem('current_user');
  if (!cur) return false; // Guest/public view: fetch from Supabase if connected
  try {
    const u = JSON.parse(cur) as User;
    const mockIds = ['user-admin-id', 'user-pengurus-id', 'user-kader-id'];
    return mockIds.includes(u?.id);
  } catch (e) {
    return true;
  }
};

export const dbService = {
  // --- AUTHENTICATION ---
  auth: {
    async login(email: string, password_unused: string): Promise<{ user: User | null; error: string | null }> {
      if (supabase) {
        // Real supabase implementation
        try {
          const { data, error } = await supabase.auth.signInWithPassword({ email, password: password_unused });
          if (!error && data.user) {
            // Fetch profile details
            const { data: profile } = await supabase.from('users').select('*').eq('id', data.user.id).single();
            if (profile) {
              localStorage.setItem('current_user', JSON.stringify(profile));
              return { user: profile as User, error: null };
            }
            // fallback
            const basicUser: User = {
              id: data.user.id,
              nama: data.user.email?.split('@')[0] || 'User',
              email: data.user.email || '',
              role: 'kader',
              created_at: new Date().toISOString()
            };
            localStorage.setItem('current_user', JSON.stringify(basicUser));
            return { user: basicUser, error: null };
          }
          
          // If Supabase login fails, check if the email is one of the mock users
          // (This is extremely useful when the user is testing the app locally with Supabase credentials
          // but hasn't created the demo users in Supabase Auth yet)
          const mockUsers = getLocal<User>('db_users');
          const mockFound = mockUsers.find(u => u.email === email);
          if (mockFound) {
            localStorage.setItem('current_user', JSON.stringify(mockFound));
            return { user: mockFound, error: null };
          }
          
          return { user: null, error: error ? error.message : 'Login gagal' };
        } catch (e: any) {
          // If network error/etc, fall back to mock
          const mockUsers = getLocal<User>('db_users');
          const mockFound = mockUsers.find(u => u.email === email);
          if (mockFound) {
            localStorage.setItem('current_user', JSON.stringify(mockFound));
            return { user: mockFound, error: null };
          }
          return { user: null, error: e.message };
        }
      } else {
        // Mock implementation
        const users = getLocal<User>('db_users');
        const found = users.find(u => u.email === email);
        if (found) {
          localStorage.setItem('current_user', JSON.stringify(found));
          return { user: found, error: null };
        }
        return { user: null, error: 'Email atau password salah (Untuk uji coba gunakan: admin@hmimpo-gorontalo.or.id, pengurus@hmimpo-gorontalo.or.id, atau kader@hmimpo-gorontalo.or.id)' };
      }
    },

    async logout(): Promise<void> {
      if (supabase) {
        await supabase.auth.signOut();
      }
      localStorage.setItem('current_user', JSON.stringify(null));
    },

    getCurrentUser(): User | null {
      if (typeof window === 'undefined') return null;
      const val = localStorage.getItem('current_user');
      return val ? JSON.parse(val) : null;
    }
  },

  // --- BERITA SERVICES ---
  berita: {
    async list(): Promise<Berita[]> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('berita').select('*, penulis:users(*)').order('created_at', { ascending: false });
        if (!error && data) return data as Berita[];
      }
      // Local
      const berita = getLocal<Berita>('db_berita');
      const users = getLocal<User>('db_users');
      return berita.map(b => ({
        ...b,
        penulis: users.find(u => u.id === b.penulis_id)
      })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    },

    async getBySlug(slug: string): Promise<Berita | null> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('berita').select('*, penulis:users(*)').eq('slug', slug).single();
        if (!error && data) return data as Berita;
      }
      const berita = getLocal<Berita>('db_berita');
      const found = berita.find(b => b.slug === slug);
      if (found) {
        const users = getLocal<User>('db_users');
        found.penulis = users.find(u => u.id === found.penulis_id);
        
        // increment views
        found.views += 1;
        setLocal('db_berita', berita);
        
        return found;
      }
      return null;
    },

    async create(data: Omit<Berita, 'id' | 'created_at' | 'views'>): Promise<Berita> {
      const newBerita: Berita = {
        ...data,
        id: 'b-' + Math.random().toString(36).substr(2, 9),
        views: 0,
        created_at: new Date().toISOString()
      };
      
      if (supabase && !isMockSession()) {
        const { data: res, error } = await supabase.from('berita').insert(newBerita).select().single();
        if (!error && res) return res as Berita;
      }
      
      const beritaList = getLocal<Berita>('db_berita');
      beritaList.push(newBerita);
      setLocal('db_berita', beritaList);
      return newBerita;
    },

    async update(id: string, updates: Partial<Berita>): Promise<Berita> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('berita').update(updates).eq('id', id).select().single();
        if (!error && data) return data as Berita;
      }
      const beritaList = getLocal<Berita>('db_berita');
      const idx = beritaList.findIndex(b => b.id === id);
      if (idx !== -1) {
        beritaList[idx] = { ...beritaList[idx], ...updates };
        setLocal('db_berita', beritaList);
        return beritaList[idx];
      }
      throw new Error('Berita tidak ditemukan');
    },

    async delete(id: string): Promise<boolean> {
      if (supabase && !isMockSession()) {
        const { error } = await supabase.from('berita').delete().eq('id', id);
        if (!error) return true;
      }
      const beritaList = getLocal<Berita>('db_berita');
      const filtered = beritaList.filter(b => b.id !== id);
      setLocal('db_berita', filtered);
      return true;
    }
  },

  // --- ARTIKEL SERVICES ---
  artikel: {
    async list(): Promise<Artikel[]> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('artikel').select('*, penulis:users(*)').order('created_at', { ascending: false });
        if (!error && data) return data as Artikel[];
      }
      const artikel = getLocal<Artikel>('db_artikel');
      const users = getLocal<User>('db_users');
      return artikel.map(a => ({
        ...a,
        penulis: users.find(u => u.id === a.penulis_id)
      })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    },

    async getBySlug(slug: string): Promise<Artikel | null> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('artikel').select('*, penulis:users(*)').eq('slug', slug).single();
        if (!error && data) return data as Artikel;
      }
      const artikel = getLocal<Artikel>('db_artikel');
      const found = artikel.find(a => a.slug === slug);
      if (found) {
        const users = getLocal<User>('db_users');
        found.penulis = users.find(u => u.id === found.penulis_id);
        return found;
      }
      return null;
    },

    async create(data: Omit<Artikel, 'id' | 'created_at'>): Promise<Artikel> {
      const newArt: Artikel = {
        ...data,
        id: 'a-' + Math.random().toString(36).substr(2, 9),
        created_at: new Date().toISOString()
      };
      
      if (supabase && !isMockSession()) {
        const { data: res, error } = await supabase.from('artikel').insert(newArt).select().single();
        if (!error && res) return res as Artikel;
      }
      
      const artikelList = getLocal<Artikel>('db_artikel');
      artikelList.push(newArt);
      setLocal('db_artikel', artikelList);
      return newArt;
    },

    async update(id: string, updates: Partial<Artikel>): Promise<Artikel> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('artikel').update(updates).eq('id', id).select().single();
        if (!error && data) return data as Artikel;
      }
      const list = getLocal<Artikel>('db_artikel');
      const idx = list.findIndex(a => a.id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...updates };
        setLocal('db_artikel', list);
        return list[idx];
      }
      throw new Error('Artikel tidak ditemukan');
    },

    async delete(id: string): Promise<boolean> {
      if (supabase && !isMockSession()) {
        const { error } = await supabase.from('artikel').delete().eq('id', id);
        if (!error) return true;
      }
      const list = getLocal<Artikel>('db_artikel');
      const filtered = list.filter(a => a.id !== id);
      setLocal('db_artikel', filtered);
      return true;
    }
  },

  // --- OPINI SERVICES ---
  opini: {
    async list(): Promise<Opini[]> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('opini').select('*, penulis:users(*)').order('created_at', { ascending: false });
        if (!error && data) return data as Opini[];
      }
      const opini = getLocal<Opini>('db_opini');
      const users = getLocal<User>('db_users');
      return opini.map(o => ({
        ...o,
        penulis: users.find(u => u.id === o.penulis_id)
      })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    },

    async getBySlug(slug: string): Promise<Opini | null> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('opini').select('*, penulis:users(*)').eq('slug', slug).single();
        if (!error && data) return data as Opini;
      }
      const opini = getLocal<Opini>('db_opini');
      const found = opini.find(o => o.slug === slug);
      if (found) {
        const users = getLocal<User>('db_users');
        found.penulis = users.find(u => u.id === found.penulis_id);
        return found;
      }
      return null;
    },

    async create(data: Omit<Opini, 'id' | 'created_at'>): Promise<Opini> {
      const newOp: Opini = {
        ...data,
        id: 'o-' + Math.random().toString(36).substr(2, 9),
        created_at: new Date().toISOString()
      };
      
      if (supabase && !isMockSession()) {
        const { data: res, error } = await supabase.from('opini').insert(newOp).select().single();
        if (!error && res) return res as Opini;
      }
      
      const list = getLocal<Opini>('db_opini');
      list.push(newOp);
      setLocal('db_opini', list);
      return newOp;
    },

    async update(id: string, updates: Partial<Opini>): Promise<Opini> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('opini').update(updates).eq('id', id).select().single();
        if (!error && data) return data as Opini;
      }
      const list = getLocal<Opini>('db_opini');
      const idx = list.findIndex(o => o.id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...updates };
        setLocal('db_opini', list);
        return list[idx];
      }
      throw new Error('Opini tidak ditemukan');
    },

    async delete(id: string): Promise<boolean> {
      if (supabase && !isMockSession()) {
        const { error } = await supabase.from('opini').delete().eq('id', id);
        if (!error) return true;
      }
      const list = getLocal<Opini>('db_opini');
      const filtered = list.filter(o => o.id !== id);
      setLocal('db_opini', filtered);
      return true;
    }
  },

  // --- GALERI SERVICES ---
  galeri: {
    async list(): Promise<Galeri[]> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('galeri').select('*').order('created_at', { ascending: false });
        if (!error && data) return data as Galeri[];
      }
      return getLocal<Galeri>('db_galeri').sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    },

    async create(data: Omit<Galeri, 'id' | 'created_at'>): Promise<Galeri> {
      const newGal: Galeri = {
        ...data,
        id: 'g-' + Math.random().toString(36).substr(2, 9),
        created_at: new Date().toISOString()
      };
      
      if (supabase && !isMockSession()) {
        const { data: res, error } = await supabase.from('galeri').insert(newGal).select().single();
        if (!error && res) return res as Galeri;
      }
      
      const list = getLocal<Galeri>('db_galeri');
      list.push(newGal);
      setLocal('db_galeri', list);
      return newGal;
    },

    async update(id: string, updates: Partial<Galeri>): Promise<Galeri> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('galeri').update(updates).eq('id', id).select().single();
        if (!error && data) return data as Galeri;
      }
      const list = getLocal<Galeri>('db_galeri');
      const idx = list.findIndex(g => g.id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...updates };
        setLocal('db_galeri', list);
        return list[idx];
      }
      throw new Error('Galeri tidak ditemukan');
    },

    async delete(id: string): Promise<boolean> {
      if (supabase && !isMockSession()) {
        const { error } = await supabase.from('galeri').delete().eq('id', id);
        if (!error) return true;
      }
      const list = getLocal<Galeri>('db_galeri');
      const filtered = list.filter(g => g.id !== id);
      setLocal('db_galeri', filtered);
      return true;
    }
  },

  // --- AGENDA SERVICES ---
  agenda: {
    async list(): Promise<Agenda[]> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('agenda').select('*').order('tanggal_mulai', { ascending: true });
        if (!error && data) return data as Agenda[];
      }
      return getLocal<Agenda>('db_agenda').sort((a, b) => new Date(a.tanggal_mulai).getTime() - new Date(b.tanggal_mulai).getTime());
    },

    async create(data: Omit<Agenda, 'id'>): Promise<Agenda> {
      const newAg: Agenda = {
        ...data,
        id: 'ag-' + Math.random().toString(36).substr(2, 9)
      };
      
      if (supabase && !isMockSession()) {
        const { data: res, error } = await supabase.from('agenda').insert(newAg).select().single();
        if (!error && res) return res as Agenda;
      }
      
      const list = getLocal<Agenda>('db_agenda');
      list.push(newAg);
      setLocal('db_agenda', list);
      return newAg;
    },

    async update(id: string, updates: Partial<Agenda>): Promise<Agenda> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('agenda').update(updates).eq('id', id).select().single();
        if (!error && data) return data as Agenda;
      }
      const list = getLocal<Agenda>('db_agenda');
      const idx = list.findIndex(a => a.id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...updates };
        setLocal('db_agenda', list);
        return list[idx];
      }
      throw new Error('Agenda tidak ditemukan');
    },

    async delete(id: string): Promise<boolean> {
      if (supabase && !isMockSession()) {
        const { error } = await supabase.from('agenda').delete().eq('id', id);
        if (!error) return true;
      }
      const list = getLocal<Agenda>('db_agenda');
      const filtered = list.filter(a => a.id !== id);
      setLocal('db_agenda', filtered);
      return true;
    }
  },

  // --- DOKUMEN SERVICES ---
  dokumen: {
    async list(): Promise<Dokumen[]> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('dokumen').select('*').order('created_at', { ascending: false });
        if (!error && data) return data as Dokumen[];
      }
      return getLocal<Dokumen>('db_dokumen').sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    },

    async create(data: Omit<Dokumen, 'id' | 'created_at'>): Promise<Dokumen> {
      const newDoc: Dokumen = {
        ...data,
        id: 'd-' + Math.random().toString(36).substr(2, 9),
        created_at: new Date().toISOString()
      };
      
      if (supabase && !isMockSession()) {
        const { data: res, error } = await supabase.from('dokumen').insert(newDoc).select().single();
        if (!error && res) return res as Dokumen;
      }
      
      const list = getLocal<Dokumen>('db_dokumen');
      list.push(newDoc);
      setLocal('db_dokumen', list);
      return newDoc;
    },

    async update(id: string, updates: Partial<Dokumen>): Promise<Dokumen> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('dokumen').update(updates).eq('id', id).select().single();
        if (!error && data) return data as Dokumen;
      }
      const list = getLocal<Dokumen>('db_dokumen');
      const idx = list.findIndex(d => d.id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...updates };
        setLocal('db_dokumen', list);
        return list[idx];
      }
      throw new Error('Dokumen tidak ditemukan');
    },

    async delete(id: string): Promise<boolean> {
      if (supabase && !isMockSession()) {
        const { error } = await supabase.from('dokumen').delete().eq('id', id);
        if (!error) return true;
      }
      const list = getLocal<Dokumen>('db_dokumen');
      const filtered = list.filter(d => d.id !== id);
      setLocal('db_dokumen', filtered);
      return true;
    }
  },

  // --- USER MANAGEMENT ---
  users: {
    async list(): Promise<User[]> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('users').select('*').order('nama', { ascending: true });
        if (!error && data) return data as User[];
      }
      return getLocal<User>('db_users').sort((a, b) => a.nama.localeCompare(b.nama));
    },

    async create(data: Omit<User, 'id' | 'created_at'>): Promise<User> {
      const newUser: User = {
        ...data,
        id: 'u-' + Math.random().toString(36).substr(2, 9),
        created_at: new Date().toISOString()
      };
      
      if (supabase && !isMockSession()) {
        const { data: res, error } = await supabase.from('users').insert(newUser).select().single();
        if (!error && res) return res as User;
      }
      
      const list = getLocal<User>('db_users');
      list.push(newUser);
      setLocal('db_users', list);
      return newUser;
    },

    async update(id: string, updates: Partial<User>): Promise<User> {
      if (supabase && !isMockSession()) {
        const { data, error } = await supabase.from('users').update(updates).eq('id', id).select().single();
        if (!error && data) return data as User;
      }
      const list = getLocal<User>('db_users');
      const idx = list.findIndex(u => u.id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...updates };
        setLocal('db_users', list);
        
        // update current user in storage if it is updated
        const cur = localStorage.getItem('current_user');
        if (cur) {
          const uCur = JSON.parse(cur) as User;
          if (uCur.id === id) {
            localStorage.setItem('current_user', JSON.stringify(list[idx]));
          }
        }
        
        return list[idx];
      }
      throw new Error('Pengguna tidak ditemukan');
    },

    async delete(id: string): Promise<boolean> {
      if (supabase && !isMockSession()) {
        const { error } = await supabase.from('users').delete().eq('id', id);
        if (!error) return true;
      }
      const list = getLocal<User>('db_users');
      const filtered = list.filter(u => u.id !== id);
      setLocal('db_users', filtered);
      return true;
    }
  },

  // --- STATISTICS ---
  async getStats() {
    const users = getLocal<User>('db_users');
    const berita = getLocal<Berita>('db_berita');
    const artikel = getLocal<Artikel>('db_artikel');
    const agenda = getLocal<Agenda>('db_agenda');
    
    return {
      kaderCount: users.filter(u => u.role === 'kader' || u.role === 'pengurus').length,
      beritaCount: berita.filter(b => b.status === 'published').length,
      artikelCount: artikel.filter(a => a.status === 'published').length,
      kegiatanCount: agenda.length
    };
  }
};
