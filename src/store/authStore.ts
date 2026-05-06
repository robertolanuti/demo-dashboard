import { create } from 'zustand';
import type { LoginResult, Tenant, User } from '../domain/models';

type AuthState = {
  user?: User;
  tenant?: Tenant;
  isAuthenticated: boolean;
  setSession: (session: LoginResult) => void;
  clearSession: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  setSession: (session) => set({ user: session.user, tenant: session.tenant, isAuthenticated: true }),
  clearSession: () => set({ user: undefined, tenant: undefined, isAuthenticated: false }),
}));
