import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, BookOpen, Newspaper, MessageSquare, Image, Calendar, Archive, Phone, LogIn, LayoutDashboard, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const PublicLayout: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const isAboutActive = () => {
    return location.pathname.startsWith('/tentang-kami');
  };

  const isInfoActive = () => {
    return ['/berita', '/artikel', '/opini'].some(p => location.pathname.startsWith(p));
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Sticky Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-white py-4 border-b border-gray-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo and Title */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-extrabold text-lg shadow-md group-hover:scale-105 transition-transform">
                HMI
              </div>
              <div>
                <h1 className="text-lg font-bold text-text-dark leading-tight group-hover:text-primary transition-colors m-0 text-left">HMI MPO</h1>
                <p className="text-xs text-gray-500 font-medium m-0 text-left">Cabang Gorontalo</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              <Link
                to="/"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  isActive('/') ? 'text-primary bg-green-50' : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                }`}
              >
                Beranda
              </Link>

              {/* Tentang Kami Dropdown */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown('about')}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                    isAboutActive() ? 'text-primary bg-green-50' : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                  }`}
                >
                  <span>Tentang Kami</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'about' ? 'rotate-180' : ''}`} />
                </button>
                {activeDropdown === 'about' && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setActiveDropdown(null)} />
                    <div className="absolute left-0 mt-2 w-56 rounded-xl bg-white shadow-xl ring-1 ring-black/5 z-20 py-2 animate-fade-in">
                      <Link to="/tentang-kami/sejarah-hmi" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-primary transition-colors font-medium">Sejarah HMI</Link>
                      <Link to="/tentang-kami/sejarah-hmi-mpo" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-primary transition-colors font-medium">Sejarah HMI MPO</Link>
                      <Link to="/tentang-kami/sejarah-cabang" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-primary transition-colors font-medium">Sejarah Cabang</Link>
                      <Link to="/tentang-kami/visi-misi" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-primary transition-colors font-medium">Visi & Misi</Link>
                      <Link to="/tentang-kami/struktur-organisasi" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-primary transition-colors font-medium">Struktur Organisasi</Link>
                      <Link to="/tentang-kami/komisariat" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-primary transition-colors font-medium">Komisariat</Link>
                    </div>
                  </>
                )}
              </div>

              {/* Informasi Dropdown */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown('info')}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                    isInfoActive() ? 'text-primary bg-green-50' : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                  }`}
                >
                  <span>Informasi</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'info' ? 'rotate-180' : ''}`} />
                </button>
                {activeDropdown === 'info' && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setActiveDropdown(null)} />
                    <div className="absolute left-0 mt-2 w-48 rounded-xl bg-white shadow-xl ring-1 ring-black/5 z-20 py-2">
                      <Link to="/berita" className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-primary transition-colors font-medium">
                        <Newspaper className="w-4 h-4 text-green-600" />
                        <span>Berita</span>
                      </Link>
                      <Link to="/artikel" className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-primary transition-colors font-medium">
                        <BookOpen className="w-4 h-4 text-green-600" />
                        <span>Artikel</span>
                      </Link>
                      <Link to="/opini" className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-primary transition-colors font-medium">
                        <MessageSquare className="w-4 h-4 text-green-600" />
                        <span>Opini</span>
                      </Link>
                    </div>
                  </>
                )}
              </div>

              <Link
                to="/galeri"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  isActive('/galeri') ? 'text-primary bg-green-50' : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                }`}
              >
                Galeri
              </Link>

              <Link
                to="/agenda"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  isActive('/agenda') ? 'text-primary bg-green-50' : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                }`}
              >
                Agenda
              </Link>

              <Link
                to="/arsip"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  isActive('/arsip') ? 'text-primary bg-green-50' : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                }`}
              >
                Arsip
              </Link>

              <Link
                to="/kontak"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  isActive('/kontak') ? 'text-primary bg-green-50' : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                }`}
              >
                Kontak
              </Link>
            </nav>

            {/* Action Button */}
            <div className="hidden lg:flex items-center space-x-3">
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    className="flex items-center space-x-1.5 bg-primary text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-secondary transition-all hover:shadow-lg shadow-primary/20"
                  >
                    <LayoutDashboard className="w-4. h-4" />
                    <span>Dashboard</span>
                  </Link>
                  <button
                    onClick={async () => {
                      await logout();
                      navigate('/');
                    }}
                    className="flex items-center space-x-1 px-3 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl font-semibold transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Keluar</span>
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center space-x-1.5 bg-gray-150 border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-200 hover:text-primary transition-all"
                >
                  <LogIn className="w-4 h-4 text-primary" />
                  <span>Login Kader</span>
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-xl text-gray-500 hover:text-primary hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-100 mt-2 py-3 bg-white px-4 animate-fade-in">
            <div className="space-y-1">
              <Link to="/" className="block px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-green-50 hover:text-primary">Beranda</Link>
              
              {/* Tentang Kami Section */}
              <div className="px-3 py-2">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Tentang Kami</p>
                <div className="pl-3 space-y-1">
                  <Link to="/tentang-kami/sejarah-hmi" className="block py-1.5 text-sm text-gray-600 hover:text-primary font-medium">Sejarah HMI</Link>
                  <Link to="/tentang-kami/sejarah-hmi-mpo" className="block py-1.5 text-sm text-gray-600 hover:text-primary font-medium">Sejarah HMI MPO</Link>
                  <Link to="/tentang-kami/sejarah-cabang" className="block py-1.5 text-sm text-gray-600 hover:text-primary font-medium">Sejarah Cabang</Link>
                  <Link to="/tentang-kami/visi-misi" className="block py-1.5 text-sm text-gray-600 hover:text-primary font-medium">Visi & Misi</Link>
                  <Link to="/tentang-kami/struktur-organisasi" className="block py-1.5 text-sm text-gray-600 hover:text-primary font-medium">Struktur Organisasi</Link>
                  <Link to="/tentang-kami/komisariat" className="block py-1.5 text-sm text-gray-600 hover:text-primary font-medium">Komisariat</Link>
                </div>
              </div>

              {/* Informasi Section */}
              <div className="px-3 py-2">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Informasi</p>
                <div className="pl-3 space-y-1">
                  <Link to="/berita" className="flex items-center space-x-2 py-1.5 text-sm text-gray-600 hover:text-primary font-medium">
                    <Newspaper className="w-4 h-4 text-green-600" />
                    <span>Berita</span>
                  </Link>
                  <Link to="/artikel" className="flex items-center space-x-2 py-1.5 text-sm text-gray-600 hover:text-primary font-medium">
                    <BookOpen className="w-4 h-4 text-green-600" />
                    <span>Artikel</span>
                  </Link>
                  <Link to="/opini" className="flex items-center space-x-2 py-1.5 text-sm text-gray-600 hover:text-primary font-medium">
                    <MessageSquare className="w-4 h-4 text-green-600" />
                    <span>Opini</span>
                  </Link>
                </div>
              </div>

              <Link to="/galeri" className="block px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-green-50 hover:text-primary">Galeri</Link>
              <Link to="/agenda" className="block px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-green-50 hover:text-primary">Agenda</Link>
              <Link to="/arsip" className="block px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-green-50 hover:text-primary">Arsip</Link>
              <Link to="/kontak" className="block px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-green-50 hover:text-primary">Kontak</Link>
              
              <div className="border-t border-gray-100 pt-4 mt-2">
                {user ? (
                  <div className="space-y-2">
                    <Link
                      to="/dashboard"
                      className="flex items-center justify-center space-x-2 bg-primary text-white py-2.5 rounded-xl font-bold w-full"
                    >
                      <LayoutDashboard className="w-5 h-5" />
                      <span>Dashboard</span>
                    </Link>
                    <button
                      onClick={async () => {
                        await logout();
                        navigate('/');
                      }}
                      className="flex items-center justify-center space-x-2 bg-red-50 text-red-600 py-2.5 rounded-xl font-bold w-full"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Keluar</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    className="flex items-center justify-center space-x-2 bg-green-50 border border-green-200 text-primary py-2.5 rounded-xl font-bold w-full"
                  >
                    <LogIn className="w-5 h-5" />
                    <span>Login Kader</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="space-y-4 md:col-span-2">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-extrabold text-lg">
                  HMI
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg m-0">HMI MPO Cabang Gorontalo</h3>
                  <p className="text-xs text-gray-400 m-0">Yakin Usaha Sampai (Yakusa)</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 max-w-sm">
                Portal resmi pengelolaan data, publikasi berita, artikel, dan opini kader Himpunan Mahasiswa Islam (Haji MPO) Cabang Gorontalo.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Navigasi</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/tentang-kami/sejarah-hmi" className="hover:text-primary transition-colors">Tentang Kami</Link></li>
                <li><Link to="/berita" className="hover:text-primary transition-colors">Berita Utama</Link></li>
                <li><Link to="/artikel" className="hover:text-primary transition-colors">Artikel Kader</Link></li>
                <li><Link to="/opini" className="hover:text-primary transition-colors">Opini</Link></li>
                <li><Link to="/agenda" className="hover:text-primary transition-colors">Agenda Perjuangan</Link></li>
              </ul>
            </div>

            {/* Contact Details */}
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Kontak Sekretariat</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-start space-x-2">
                  <span className="text-primary font-bold">Alamat:</span>
                  <span>Jl. H.B. Jassin, Kota Gorontalo, Provinsi Gorontalo, Indonesia</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-primary font-bold">Email:</span>
                  <span>kontak@hmimpo-gorontalo.or.id</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-primary font-bold">WhatsApp:</span>
                  <span>+62 812-3456-7890</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} HMI MPO Cabang Gorontalo. All Rights Reserved.</p>
            <div className="flex space-x-4 mt-4 sm:mt-0">
              <a href="#" className="hover:text-primary">Kebijakan Privasi</a>
              <a href="#" className="hover:text-primary">Syarat & Ketentuan</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
