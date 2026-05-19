import { create } from 'zustand';

export type UserRole =
  | 'tourist'
  | 'rider'
  | 'vendor'
  | 'operator';

interface UserProfile {
  id: string;
  full_name: string;
  role: UserRole;
  phone: string;
}

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  setUser: (user: UserProfile | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,

  setUser: (user) => set({ user }),

  logout: () =>
    set({
      user: null,
      token: null
    })
}));