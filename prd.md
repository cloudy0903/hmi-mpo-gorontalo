# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Sistem Informasi HMI MPO Cabang Gorontalo

### 1. Executive Summary

Sistem Informasi HMI MPO Cabang Gorontalo merupakan platform digital berbasis web yang bertujuan menjadi pusat informasi, dokumentasi, publikasi, dan pengelolaan data organisasi.

Platform ini melayani tiga kelompok pengguna:

* Pengunjung Umum
* Kader
* Pengurus/Admin

Sistem menyediakan publikasi berita, artikel, opini, galeri, agenda kegiatan, arsip organisasi, dan dashboard manajemen konten.

---

## 2. Problem Statement

Saat ini informasi organisasi masih tersebar melalui:

* WhatsApp
* Instagram
* Facebook
* Dokumen fisik

Permasalahan:

* Informasi sulit diarsipkan.
* Artikel kader tidak terdokumentasi.
* Dokumentasi kegiatan tercecer.
* Tidak ada media resmi organisasi.
* Sulit mencari riwayat kegiatan.

---

## 3. Goals

### Goals Organisasi

* Meningkatkan eksistensi digital organisasi.
* Menjadi pusat informasi resmi.
* Mengarsipkan kegiatan organisasi.
* Menjadi wadah intelektual kader.

### Goals Sistem

* Mengelola publikasi.
* Mengelola pengguna.
* Mengelola galeri.
* Menyimpan arsip organisasi.
* Menampilkan agenda kegiatan.

---

## 4. Target Users

### Pengunjung Umum

Kebutuhan:

* Membaca berita.
* Membaca artikel.
* Melihat galeri.
* Menghubungi organisasi.

---

### Kader

Kebutuhan:

* Menulis artikel.
* Menulis opini.
* Mengelola profil.
* Melihat publikasi.

---

### Pengurus

Kebutuhan:

* Mengelola konten.
* Mengelola agenda.
* Mengelola galeri.

---

### Super Admin

Kebutuhan:

* Mengelola seluruh sistem.
* Mengelola role pengguna.

---

# 5. Teknologi

## Frontend

* React.js 19
* TypeScript
* Vite
* Tailwind CSS
* React Router
* TanStack Query
* Zustand

## Backend

* Supabase

## Database

* PostgreSQL

## Authentication

* Supabase Auth

## Storage

* Supabase Storage

## Hosting

* Vercel

---

# 6. Sitemap

```text
/
│
├── Beranda
│
├── Tentang Kami
│   ├── Sejarah HMI
│   ├── Sejarah HMI MPO
│   ├── Sejarah Cabang
│   ├── Visi Misi
│   ├── Struktur Organisasi
│   └── Komisariat
│
├── Informasi
│   ├── Berita
│   ├── Artikel
│   └── Opini
│
├── Galeri
│   ├── Foto
│   └── Video
│
├── Agenda
│
├── Arsip Organisasi
│
├── Kontak
│
├── Login
│
└── Dashboard
```

---

# 7. Modul Sistem

## Modul Berita

Fitur:

* Tambah berita
* Edit berita
* Hapus berita
* Draft
* Publish
* Featured News

---

## Modul Artikel

Fitur:

* Submit Artikel
* Review Artikel
* Publish Artikel

---

## Modul Opini

Fitur:

* Submit Opini
* Moderasi
* Publish

---

## Modul Galeri

Fitur:

* Upload Foto
* Upload Video
* Kategori

---

## Modul Agenda

Fitur:

* Tambah agenda
* Edit agenda
* Kalender kegiatan

---

## Modul Arsip

Fitur:

* Upload PDF
* Download Dokumen
* Kategori dokumen

---

# 8. Role Permission Matrix

| Fitur          | Super Admin | Pengurus | Kader |
| -------------- | ----------- | -------- | ----- |
| Kelola User    | ✅           | ❌        | ❌     |
| Kelola Berita  | ✅           | ✅        | ❌     |
| Kelola Artikel | ✅           | ✅        | Buat  |
| Kelola Opini   | ✅           | ✅        | Buat  |
| Kelola Galeri  | ✅           | ✅        | ❌     |
| Kelola Agenda  | ✅           | ✅        | ❌     |
| Kelola Arsip   | ✅           | ✅        | ❌     |
| Kelola Profil  | ✅           | ✅        | ✅     |

---

# 9. Database Design

## users

```sql
id uuid PK
nama varchar
email varchar
role varchar
foto text
komisariat varchar
jabatan varchar
created_at timestamp
```

---

## berita

```sql
id uuid PK
judul varchar
slug varchar
konten text
thumbnail text
status varchar
penulis_id uuid
views integer
created_at timestamp
```

---

## artikel

```sql
id uuid PK
judul varchar
slug varchar
konten text
status varchar
penulis_id uuid
created_at timestamp
```

---

## opini

```sql
id uuid PK
judul varchar
slug varchar
konten text
status varchar
penulis_id uuid
created_at timestamp
```

---

## galeri

```sql
id uuid PK
judul varchar
gambar text
kategori varchar
created_at timestamp
```

---

## agenda

```sql
id uuid PK
judul varchar
lokasi varchar
tanggal_mulai timestamp
tanggal_selesai timestamp
deskripsi text
```

---

## dokumen

```sql
id uuid PK
judul varchar
file_url text
kategori varchar
created_at timestamp
```

---

# 10. ERD

```text
Users
│
├── Berita
├── Artikel
└── Opini

Berita
Artikel
Opini
│
└── Penulis (Users)

Galeri

Agenda

Dokumen
```

---

# 11. Dashboard Layout

### Sidebar

```text
Dashboard
Berita
Artikel
Opini
Galeri
Agenda
Arsip
Pengguna
Profil
Pengaturan
```

---

# 12. UI/UX Requirements

### Style

Modern Islamic Organization

Karakter:

* Profesional
* Bersih
* Formal
* Modern

---

### Color Palette

Primary

```css
#006633
```

Secondary

```css
#00994d
```

Accent

```css
#f5f5f5
```

Text

```css
#1f2937
```

---

# 13. Homepage Sections

### Hero

* Logo HMI MPO
* Nama Organisasi
* CTA Button

### Sambutan Ketua Umum

### Statistik

* Total Kader
* Total Artikel
* Total Berita
* Total Kegiatan

### Berita Terbaru

### Artikel Terbaru

### Agenda Mendatang

### Galeri Terbaru

### Footer

---

# 14. MVP (Versi 1.0)

### Public

✅ Beranda

✅ Tentang Kami

✅ Berita

✅ Artikel

✅ Opini

✅ Galeri

✅ Agenda

✅ Kontak

---

### Dashboard

✅ Login

✅ CRUD Berita

✅ CRUD Artikel

✅ CRUD Opini

✅ CRUD Galeri

✅ CRUD Agenda

✅ Manajemen User

---

# 15. Future Roadmap (Versi 2.0)

### Sistem Kaderisasi

* Database kader
* Riwayat LK I
* Riwayat LK II
* Riwayat LK III

### E-Library

* Buku PDF
* Jurnal
* Kajian HMI

### E-Sertifikat

* QR Code Verification

### GIS Komisariat

* Peta Persebaran Komisariat

### Digital Archive

* Arsip Muscab
* Arsip Konfercab
* Arsip Kebijakan

---

## Struktur Folder React

```text
src
├── app
├── pages
├── layouts
├── components
│
├── features
│   ├── berita
│   ├── artikel
│   ├── opini
│   ├── galeri
│   ├── agenda
│   └── users
│
├── services
│   └── supabase
│
├── hooks
├── store
├── types
├── lib
└── routes
