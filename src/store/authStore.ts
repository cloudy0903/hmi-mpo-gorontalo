import { create } from 'zustand';
import { User } from '../types';
import { dbService } from '../services/db';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password_unused: string) => Promise<{ success: boolean; error: string | null }>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<boolean>;
  initAuth: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  loading: false,
  error: null,
  
  initAuth: () => {
    const user = dbService.auth.getCurrentUser();
    set({ user });
  },
  
  login: async (email, password) => {
    set({ loading: true, error: null });
    const { user, error } = await dbService.auth.login(email, password);
    if (error) {
      set({ loading: false, error });
      return { success: false, error };
    }
    set({ user, loading: false });
    return { success: true, error: null };
  },
  
  logout: async () => {
    await dbService.auth.logout();
    set({ user: null });
  },

  updateProfile: async (updates) => {
    const currentUser = get().user;
    if (!currentUser) return false;
    
    try {
      const updated = await dbService.users.update(currentUser.id, updates);
      set({ user: updated });
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  }
}));
