-- SQL Schema untuk Supabase (PostgreSQL)
-- Sistem Informasi HMI MPO Cabang Gorontalo

-- 1. Tabel Users (Profil Pengguna)
-- Catatan: Id merujuk ke tabel auth.users Supabase
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    nama VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    role VARCHAR(50) NOT NULL DEFAULT 'kader' CHECK (role IN ('super_admin', 'pengurus', 'kader')),
    foto TEXT,
    komisariat VARCHAR(255),
    jabatan VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Mengaktifkan Row Level Security (RLS) pada Users
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- 2. Tabel Berita
CREATE TABLE IF NOT EXISTS public.berita (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    judul VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    konten TEXT NOT NULL,
    thumbnail TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    penulis_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    views INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Mengaktifkan RLS pada Berita
ALTER TABLE public.berita ENABLE ROW LEVEL SECURITY;

-- 3. Tabel Artikel
CREATE TABLE IF NOT EXISTS public.artikel (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    judul VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    konten TEXT NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'review', 'published')),
    penulis_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Mengaktifkan RLS pada Artikel
ALTER TABLE public.artikel ENABLE ROW LEVEL SECURITY;

-- 4. Tabel Opini
CREATE TABLE IF NOT EXISTS public.opini (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    judul VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    konten TEXT NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'moderasi', 'published')),
    penulis_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Mengaktifkan RLS pada Opini
ALTER TABLE public.opini ENABLE ROW LEVEL SECURITY;

-- 5. Tabel Galeri
CREATE TABLE IF NOT EXISTS public.galeri (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    judul VARCHAR(255) NOT NULL,
    gambar TEXT NOT NULL,
    kategori VARCHAR(50) NOT NULL DEFAULT 'foto' CHECK (kategori IN ('foto', 'video')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Mengaktifkan RLS pada Galeri
ALTER TABLE public.galeri ENABLE ROW LEVEL SECURITY;

-- 6. Tabel Agenda
CREATE TABLE IF NOT EXISTS public.agenda (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    judul VARCHAR(255) NOT NULL,
    lokasi VARCHAR(255) NOT NULL,
    tanggal_mulai TIMESTAMP WITH TIME ZONE NOT NULL,
    tanggal_selesai TIMESTAMP WITH TIME ZONE NOT NULL,
    deskripsi TEXT
);

-- Mengaktifkan RLS pada Agenda
ALTER TABLE public.agenda ENABLE ROW LEVEL SECURITY;

-- 7. Tabel Dokumen (Arsip)
CREATE TABLE IF NOT EXISTS public.dokumen (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    judul VARCHAR(255) NOT NULL,
    file_url TEXT NOT NULL,
    kategori VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Mengaktifkan RLS pada Dokumen
ALTER TABLE public.dokumen ENABLE ROW LEVEL SECURITY;


-- ==========================================
-- KEBIJAKAN KEAMANAN (RLS POLICIES)
-- ==========================================

-- Hapus kebijakan RLS lama jika sudah ada sebelumnya agar script ini re-runnable (idempotent)
DROP POLICY IF EXISTS "Profil dapat dilihat oleh semua orang" ON public.users;
DROP POLICY IF EXISTS "Pengguna dapat mengubah profil sendiri" ON public.users;

DROP POLICY IF EXISTS "Berita terbit dapat dilihat oleh semua orang" ON public.berita;
DROP POLICY IF EXISTS "Pengurus dan Super Admin dapat mengelola berita" ON public.berita;

DROP POLICY IF EXISTS "Artikel terbit dapat dilihat oleh semua orang" ON public.artikel;
DROP POLICY IF EXISTS "Kader dapat membuat artikel" ON public.artikel;
DROP POLICY IF EXISTS "Penulis dapat mengedit artikel draft mereka sendiri" ON public.artikel;
DROP POLICY IF EXISTS "Pengurus dan Admin dapat mengelola semua artikel" ON public.artikel;

DROP POLICY IF EXISTS "Opini terbit dapat dilihat oleh semua orang" ON public.opini;
DROP POLICY IF EXISTS "Kader dapat membuat opini" ON public.opini;
DROP POLICY IF EXISTS "Penulis dapat mengedit opini draft mereka sendiri" ON public.opini;
DROP POLICY IF EXISTS "Pengurus dan Admin dapat mengelola semua opini" ON public.opini;

DROP POLICY IF EXISTS "Galeri dapat dilihat oleh semua orang" ON public.galeri;
DROP POLICY IF EXISTS "Pengurus dan Admin dapat mengelola galeri" ON public.galeri;

DROP POLICY IF EXISTS "Agenda dapat dilihat oleh semua orang" ON public.agenda;
DROP POLICY IF EXISTS "Pengurus dan Admin dapat mengelola agenda" ON public.agenda;

DROP POLICY IF EXISTS "Arsip dapat dilihat oleh semua orang" ON public.dokumen;
DROP POLICY IF EXISTS "Pengurus dan Admin dapat mengelola arsip" ON public.dokumen;


-- Kebijakan Users
CREATE POLICY "Profil dapat dilihat oleh semua orang" ON public.users
    FOR SELECT USING (true);

CREATE POLICY "Pengguna dapat mengubah profil sendiri" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- Kebijakan Berita
CREATE POLICY "Berita terbit dapat dilihat oleh semua orang" ON public.berita
    FOR SELECT USING (status = 'published');

CREATE POLICY "Pengurus dan Super Admin dapat mengelola berita" ON public.berita
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role IN ('super_admin', 'pengurus')
        )
    );

-- Kebijakan Artikel
CREATE POLICY "Artikel terbit dapat dilihat oleh semua orang" ON public.artikel
    FOR SELECT USING (status = 'published');

CREATE POLICY "Kader dapat membuat artikel" ON public.artikel
    FOR INSERT WITH CHECK (
        auth.uid() = penulis_id AND 
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role IN ('kader', 'pengurus', 'super_admin')
        )
    );

CREATE POLICY "Penulis dapat mengedit artikel draft mereka sendiri" ON public.artikel
    FOR UPDATE USING (
        auth.uid() = penulis_id AND status = 'draft'
    );

CREATE POLICY "Pengurus dan Admin dapat mengelola semua artikel" ON public.artikel
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role IN ('super_admin', 'pengurus')
        )
    );

-- Kebijakan Opini
CREATE POLICY "Opini terbit dapat dilihat oleh semua orang" ON public.opini
    FOR SELECT USING (status = 'published');

CREATE POLICY "Kader dapat membuat opini" ON public.opini
    FOR INSERT WITH CHECK (
        auth.uid() = penulis_id AND 
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role IN ('kader', 'pengurus', 'super_admin')
        )
    );

CREATE POLICY "Penulis dapat mengedit opini draft mereka sendiri" ON public.opini
    FOR UPDATE USING (
        auth.uid() = penulis_id AND status = 'draft'
    );

CREATE POLICY "Pengurus dan Admin dapat mengelola semua opini" ON public.opini
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role IN ('super_admin', 'pengurus')
        )
    );

-- Kebijakan Galeri
CREATE POLICY "Galeri dapat dilihat oleh semua orang" ON public.galeri
    FOR SELECT USING (true);

CREATE POLICY "Pengurus dan Admin dapat mengelola galeri" ON public.galeri
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role IN ('super_admin', 'pengurus')
        )
    );

-- Kebijakan Agenda
CREATE POLICY "Agenda dapat dilihat oleh semua orang" ON public.agenda
    FOR SELECT USING (true);

CREATE POLICY "Pengurus dan Admin dapat mengelola agenda" ON public.agenda
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role IN ('super_admin', 'pengurus')
        )
    );

-- Kebijakan Dokumen (Arsip)
CREATE POLICY "Arsip dapat dilihat oleh semua orang" ON public.dokumen
    FOR SELECT USING (true);

CREATE POLICY "Pengurus dan Admin dapat mengelola arsip" ON public.dokumen
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role IN ('super_admin', 'pengurus')
        )
    );

-- Trigger untuk membuat profil secara otomatis ketika user baru mendaftar di auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, nama, email, role)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'nama', new.email),
    new.email,
    'kader'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
