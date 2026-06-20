import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock, Info, AlertTriangle } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  
  const { login, user, loading, error } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    // If already logged in, redirect
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!email || !password) {
      setFormError('Harap masukkan email dan password!');
      return;
    }

    const { success, error: apiError } = await login(email, password);
    if (success) {
      navigate('/dashboard');
    } else {
      setFormError(apiError);
    }
  };

  return (
    <div className="min-h-[80svh] flex items-center justify-center px-4 py-16 bg-gray-50">
      <div className="w-full max-w-md bg-white border border-gray-150 rounded-3xl shadow-xl overflow-hidden p-8 sm:p-10 space-y-8">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-extrabold text-xl mx-auto shadow-md">
            HMI
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 font-serif m-0">Login Kader HMI MPO</h2>
          <p className="text-xs text-gray-500 font-medium m-0">Sistem Informasi Cabang Gorontalo</p>
        </div>

        {/* Info panel for demo */}
        <div className="bg-green-50/50 border border-green-150 p-4 rounded-2xl space-y-2.5">
          <div className="flex items-center space-x-2 text-primary">
            <Info className="w-4. h-4 flex-shrink-0" />
            <span className="text-xs font-bold uppercase tracking-wider">Info Uji Coba</span>
          </div>
          <p className="text-[11px] text-gray-600 leading-relaxed m-0 font-normal">
            Sistem dapat disimulasikan menggunakan salah satu akun di bawah ini (Gunakan password apa saja):
          </p>
          <ul className="text-[11px] text-gray-600 font-semibold pl-4 list-disc space-y-1">
            <li><strong>Super Admin:</strong> admin@hmimpo-gorontalo.or.id</li>
            <li><strong>Pengurus Cabang:</strong> pengurus@hmimpo-gorontalo.or.id</li>
            <li><strong>Kader Biasa:</strong> kader@hmimpo-gorontalo.or.id</li>
          </ul>
        </div>

        {/* Error message */}
        {(formError || error) && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl text-xs font-semibold flex items-start space-x-2">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 text-red-500 mt-0.5" />
            <span>{formError || error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">Surel (Email)</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="email@hmimpo-gorontalo.or.id"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">Kata Sandi</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 bg-primary hover:bg-secondary text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
          >
            <LogIn className="w-4 h-4" />
            <span>{loading ? 'Masuk...' : 'Masuk Sistem'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
