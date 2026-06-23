// Upgrid Frontend — Zustand Global State Store
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, DashboardStats, SkillProgress, Module } from './types';

// ─── Auth Store ────────────────────────────────────────────────────────────
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  updateUser: (updates: Partial<User>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      setAuth: (user, token) => {
        if (typeof window !== 'undefined') {
          localStorage.setItem('upgrid_token', token);
        }
        set({ user, token, isAuthenticated: true });
      },
      updateUser: (updates) =>
        set((state) => ({ user: state.user ? { ...state.user, ...updates } : null })),
      logout: () => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('upgrid_token');
          localStorage.removeItem('upgrid_user');
        }
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'upgrid-auth',
      partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
);

// ─── UI Store ──────────────────────────────────────────────────────────────
interface UIState {
  sidebarCollapsed: boolean;
  activeModule: string | null;
  setSidebarCollapsed: (v: boolean) => void;
  toggleSidebar: () => void;
  setActiveModule: (id: string | null) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      activeModule: null,
      setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setActiveModule: (id) => set({ activeModule: id }),
    }),
    { name: 'upgrid-ui', partialize: (s) => ({ sidebarCollapsed: s.sidebarCollapsed }) }
  )
);

// ─── Dashboard Store ───────────────────────────────────────────────────────
interface DashboardState {
  stats: DashboardStats | null;
  lastFetched: number | null;
  setStats: (stats: DashboardStats) => void;
  isStale: () => boolean;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  stats: null,
  lastFetched: null,
  setStats: (stats) => set({ stats, lastFetched: Date.now() }),
  isStale: () => {
    const { lastFetched } = get();
    return !lastFetched || Date.now() - lastFetched > 5 * 60 * 1000; // 5 min cache
  },
}));

// ─── Progress Store ────────────────────────────────────────────────────────
interface ProgressState {
  skillProgress: Record<string, SkillProgress>;
  setSkillProgress: (skills: SkillProgress[]) => void;
  updateSkill: (skillId: string, updates: Partial<SkillProgress>) => void;
}

export const useProgressStore = create<ProgressState>((set) => ({
  skillProgress: {},
  setSkillProgress: (skills) => {
    const map = Object.fromEntries(skills.map((s) => [s.skill_id, s]));
    set({ skillProgress: map });
  },
  updateSkill: (skillId, updates) =>
    set((state) => ({
      skillProgress: {
        ...state.skillProgress,
        [skillId]: { ...state.skillProgress[skillId], ...updates } as SkillProgress,
      },
    })),
}));

// ─── Modules Store ─────────────────────────────────────────────────────────
interface ModulesState {
  modules: Module[];
  setModules: (modules: Module[]) => void;
  getModule: (id: string) => Module | undefined;
}

export const useModulesStore = create<ModulesState>((set, get) => ({
  modules: [],
  setModules: (modules) => set({ modules }),
  getModule: (id) => get().modules.find((m) => m.id === id),
}));
