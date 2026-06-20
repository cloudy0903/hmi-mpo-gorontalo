import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { DashboardLayout } from './layouts/DashboardLayout';

// Public Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { BeritaList } from './pages/BeritaList';
import { BeritaDetail } from './pages/BeritaDetail';
import { ArtikelList } from './pages/ArtikelList';
import { ArtikelDetail } from './pages/ArtikelDetail';
import { OpiniList } from './pages/OpiniList';
import { OpiniDetail } from './pages/OpiniDetail';
import { GaleriList } from './pages/GaleriList';
import { AgendaList } from './pages/AgendaList';
import { ArsipList } from './pages/ArsipList';
import { Kontak } from './pages/Kontak';
import { Login } from './pages/Login';

// Dashboard Pages
import { Overview } from './pages/dashboard/Overview';
import { KelolaBerita } from './pages/dashboard/KelolaBerita';
import { KelolaArtikel } from './pages/dashboard/KelolaArtikel';
import { KelolaOpini } from './pages/dashboard/KelolaOpini';
import { KelolaGaleri } from './pages/dashboard/KelolaGaleri';
import { KelolaAgenda } from './pages/dashboard/KelolaAgenda';
import { KelolaArsip } from './pages/dashboard/KelolaArsip';
import { ManajemenUser } from './pages/dashboard/ManajemenUser';
import { Profil } from './pages/dashboard/Profil';
import { Pengaturan } from './pages/dashboard/Pengaturan';

function App() {
  const { initAuth } = useAuthStore();

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="tentang-kami" element={<Navigate to="/tentang-kami/sejarah-hmi" replace />} />
          <Route path="tentang-kami/:section" element={<About />} />
          <Route path="berita" element={<BeritaList />} />
          <Route path="berita/:slug" element={<BeritaDetail />} />
          <Route path="artikel" element={<ArtikelList />} />
          <Route path="artikel/:slug" element={<ArtikelDetail />} />
          <Route path="opini" element={<OpiniList />} />
          <Route path="opini/:slug" element={<OpiniDetail />} />
          <Route path="galeri" element={<GaleriList />} />
          <Route path="agenda" element={<AgendaList />} />
          <Route path="arsip" element={<ArsipList />} />
          <Route path="kontak" element={<Kontak />} />
          <Route path="login" element={<Login />} />
        </Route>

        {/* Protected Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="berita" element={<KelolaBerita />} />
          <Route path="artikel" element={<KelolaArtikel />} />
          <Route path="opini" element={<KelolaOpini />} />
          <Route path="galeri" element={<KelolaGaleri />} />
          <Route path="agenda" element={<KelolaAgenda />} />
          <Route path="arsip" element={<KelolaArsip />} />
          <Route path="users" element={<ManajemenUser />} />
          <Route path="profil" element={<Profil />} />
          <Route path="pengaturan" element={<Pengaturan />} />
        </Route>

        {/* Fallback Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
