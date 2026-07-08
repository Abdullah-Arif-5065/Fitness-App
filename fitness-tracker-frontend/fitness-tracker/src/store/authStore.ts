import { create } from "zustand";

interface AuthState {
  initialized: boolean;
  authenticated: boolean;
  keyCloakId: string | null;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  setSession: (session: Partial<AuthState>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  initialized: false,
  authenticated: false,
  keyCloakId: null,
  email: null,
  firstName: null,
  lastName: null,
  setSession: (session) => set(session),
}));
