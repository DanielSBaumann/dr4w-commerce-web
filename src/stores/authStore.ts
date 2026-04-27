import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthResponse } from '../types/api'

interface AuthState {
  auth: AuthResponse | null
  setAuth: (auth: AuthResponse) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      auth: null,
      setAuth: (auth) => set({ auth }),
      clearAuth: () => set({ auth: null }),
    }),
    { name: 'dr4w-auth' },
  ),
)

export const getToken = () => useAuthStore.getState().auth?.accessToken ?? null
