import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Newspaper,
  BookOpen,
  MessageSquare,
  Image,
  Calendar,
  Archive,
  Users,
  User,
  Settings,
  Home,
  LogOut,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const DashboardLayout: React.FC = () => {
  const { user, initAuth, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  useEffect(() => {
    // Redirect if not logged in
    const checkUser = localStorage.getItem('current_user');
    const u = checkUser ? JSON.parse(checkUser) : null;
    if (!u) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  const menuItems = [
    {
      name: 'Ikhtisar',
      path: '/dashboard',
      icon: LayoutDashboard,
      roles: ['super_admin', 'pengurus', 'kader']
    },
    {
      name: 'Kelola Berita',
      path: '/dashboard/berita',
      icon: Newspaper,
      roles: ['super_admin', 'pengurus']
    },
    {
      name: 'Kelola Artikel',
      path: '/dashboard/artikel',
      icon: BookOpen,
      roles: ['super_admin', 'pengurus', 'kader']
    },
    {
      name: 'Kelola Opini',
      path: '/dashboard/opini',
      icon: MessageSquare,
      roles: ['super_admin', 'pengurus', 'kader']
    },
    {
      name: 'Kelola Galeri',
      path: '/dashboard/galeri',
      icon: Image,
      roles: ['super_admin', 'pengurus']
    },
    {
      name: 'Kelola Agenda',
      path: '/dashboard/agenda',
      icon: Calendar,
      roles: ['super_admin', 'pengurus']
    },
    {
      name: 'Arsip Dokumen',
      path: '/dashboard/arsip',
      icon: Archive,
      roles: ['super_admin', 'pengurus']
    },
    {
      name: 'Manajemen User',
      path: '/dashboard/users',
      icon: Users,
      roles: ['super_admin']
    },
    {
      name: 'Profil Saya',
      path: '/dashboard/profil',
      icon: User,
      roles: ['super_admin', 'pengurus', 'kader']
    },
    {
      name: 'Pengaturan',
      path: '/dashboard/pengaturan',
      icon: Settings,
      roles: ['super_admin', 'pengurus']
    }
  ];

  const filteredMenuItems = menuItems.filter(item => item.roles.includes(user.role));

  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'super_admin': return 'Super Admin';
      case 'pengurus': return 'Pengurus Cabang';
      case 'kader': return 'Kader HMI';
      default: return 'Kader';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex md:w-64 bg-gray-900 flex-col text-white shadow-xl flex-shrink-0">
        {/* Brand header */}
        <div className="p-6 border-b border-gray-800 flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-extrabold text-sm">
            HMI
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wider uppercase m-0 leading-tight">MPO Gorontalo</h2>
            <p className="text-[10px] text-gray-400 m-0">Panel Kontrol</p>
          </div>
        </div>

        {/* Sidebar user profile */}
        <div className="p-4 border-b border-gray-800 bg-gray-950/50 flex items-center space-x-3">
          <img
            src={user.foto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}
            alt={user.nama}
            className="w-10 h-10 rounded-full border-2 border-primary object-cover"
          />
          <div className="overflow-hidden">
            <h4 className="text-sm font-bold text-white truncate m-0">{user.nama}</h4>
            <span className="text-[11px] font-semibold text-primary block mt-0.5">{getRoleLabel(user.role)}</span>
          </div>
        </div>

        {/* Navigation menu */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {filteredMenuItems.map(item => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all group ${
                  active
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                  <span>{item.name}</span>
                </div>
                {active && <ChevronRight className="w-4 h-4 text-white" />}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-800 space-y-2">
          <Link
            to="/"
            className="flex items-center space-x-3 text-sm text-gray-400 hover:text-white px-3 py-2 rounded-xl hover:bg-gray-800 transition-all font-semibold"
          >
            <Home className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <button
            onClick={async () => {
              await logout();
              navigate('/login');
            }}
            className="flex items-center space-x-3 text-sm text-red-400 hover:text-red-300 hover:bg-red-950/20 px-3 py-2 rounded-xl w-full transition-all font-semibold"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar Sesi</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header & Navbar */}
      <header className="md:hidden bg-gray-900 text-white p-4 flex justify-between items-center shadow-md">
        <Link to="/" className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-extrabold text-sm">
            H
          </div>
          <span className="font-bold text-sm">HMI MPO Gorontalo</span>
        </Link>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 rounded-lg hover:bg-gray-800">
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden animate-fade-in">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          
          {/* Drawer content */}
          <div className="relative flex flex-col w-64 max-w-xs bg-gray-900 text-white shadow-xl h-full z-50">
            <div className="p-5 border-b border-gray-800 flex justify-between items-center">
              <span className="font-bold text-sm">Menu Dashboard</span>
              <button onClick={() => setSidebarOpen(false)} className="p-1 rounded-lg hover:bg-gray-800">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 border-b border-gray-800 bg-gray-950/30 flex items-center space-x-3">
              <img
                src={user.foto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}
                alt={user.nama}
                className="w-10 h-10 rounded-full border-2 border-primary object-cover"
              />
              <div className="overflow-hidden">
                <h4 className="text-sm font-bold text-white truncate m-0">{user.nama}</h4>
                <span className="text-[10px] text-primary font-bold">{getRoleLabel(user.role)}</span>
              </div>
            </div>

            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              {filteredMenuItems.map(item => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      active ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-gray-800 space-y-2">
              <Link
                to="/"
                className="flex items-center space-x-3 text-sm text-gray-400 hover:text-white px-3 py-2 rounded-xl transition-all"
              >
                <Home className="w-4 h-4" />
                <span>Ke Beranda</span>
              </Link>
              <button
                onClick={async () => {
                  await logout();
                  navigate('/login');
                }}
                className="flex items-center space-x-3 text-sm text-red-400 hover:text-red-300 px-3 py-2 rounded-xl w-full text-left transition-all"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar Sesi</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="hidden md:flex bg-white border-b border-gray-200 h-16 items-center justify-between px-8 flex-shrink-0">
          <div className="flex items-center">
            <span className="text-gray-500 font-medium mr-2">Panel Kontrol</span>
            <ChevronRight className="w-4 h-4 text-gray-400 mr-2" />
            <span className="text-gray-800 font-bold capitalize">
              {location.pathname.split('/').pop() || 'Ikhtisar'}
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-sm font-bold text-gray-600 hover:text-primary transition-colors flex items-center space-x-1">
              <Home className="w-4 h-4" />
              <span>Lihat Situs</span>
            </Link>
            <div className="h-6 w-px bg-gray-200" />
            <div className="flex items-center space-x-2">
              <span className="text-sm font-semibold text-gray-700">{user.nama}</span>
              <span className="text-[10px] bg-green-50 text-primary border border-green-200 font-bold px-2 py-0.5 rounded-full">
                {getRoleLabel(user.role)}
              </span>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-grow p-4 md:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
