export type UserRole = 'super_admin' | 'pengurus' | 'kader';

export interface User {
  id: string;
  nama: string;
  email: string;
  role: UserRole;
  foto?: string;
  komisariat?: string;
  jabatan?: string;
  created_at: string;
}

export interface Berita {
  id: string;
  judul: string;
  slug: string;
  konten: string;
  thumbnail?: string;
  status: 'draft' | 'published';
  penulis_id: string;
  views: number;
  created_at: string;
  penulis?: User;
}

export interface Artikel {
  id: string;
  judul: string;
  slug: string;
  konten: string;
  status: 'draft' | 'review' | 'published';
  penulis_id: string;
  created_at: string;
  penulis?: User;
}

export interface Opini {
  id: string;
  judul: string;
  slug: string;
  konten: string;
  status: 'draft' | 'moderasi' | 'published';
  penulis_id: string;
  created_at: string;
  penulis?: User;
}

export interface Galeri {
  id: string;
  judul: string;
  gambar: string;
  kategori: 'foto' | 'video';
  created_at: string;
}

export interface Agenda {
  id: string;
  judul: string;
  lokasi: string;
  tanggal_mulai: string;
  tanggal_selesai: string;
  deskripsi: string;
}

export interface Dokumen {
  id: string;
  judul: string;
  file_url: string;
  kategori: string;
  created_at: string;
}
