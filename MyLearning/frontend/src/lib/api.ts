// Upgrid Frontend — Axios API Client
import axios from 'axios';

import {
  MOCK_USER,
  MOCK_MODULES,
  MOCK_PROGRESS,
  MOCK_PROJECTS,
  MOCK_DASHBOARD
} from './mockData';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

// Attach JWT token from localStorage
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('upgrid_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Handle 401 & offline/database-less mock fallback
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // If backend is down, not connected, or returns an error (like 401/404/500), fall back to local mock data
    const isOffline = !err.response || err.response.status >= 400 || err.code === 'ERR_NETWORK';
    const url = err.config?.url || '';

    if (isOffline) {
      console.warn(`[Upgrid Demo Mode] Backend offline/missing. Falling back to local Mock Data for: ${url}`);

      if (url.includes('/auth/login') || url.includes('/auth/register')) {
        return Promise.resolve({
          data: { user: MOCK_USER, access_token: 'demo_token' },
          status: 200,
          statusText: 'OK',
          headers: {},
          config: err.config,
        });
      }

      if (url.includes('/auth/me')) {
        return Promise.resolve({
          data: MOCK_USER,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: err.config,
        });
      }

      if (url.includes('/progress/dashboard')) {
        return Promise.resolve({
          data: MOCK_DASHBOARD,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: err.config,
        });
      }

      if (url.includes('/progress/')) {
        const parts = url.split('/');
        const moduleId = parts[parts.length - 1];
        const progress = MOCK_PROGRESS.filter((p) => p.module_id === moduleId);
        return Promise.resolve({
          data: progress,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: err.config,
        });
      }

      if (url.includes('/progress')) {
        return Promise.resolve({
          data: MOCK_PROGRESS,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: err.config,
        });
      }

      if (url.includes('/modules/')) {
        const parts = url.split('/');
        const moduleId = parts[parts.length - 1];
        const m = MOCK_MODULES.find((mod) => mod.id === moduleId);
        return Promise.resolve({
          data: m,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: err.config,
        });
      }

      if (url.includes('/modules')) {
        return Promise.resolve({
          data: { modules: MOCK_MODULES },
          status: 200,
          statusText: 'OK',
          headers: {},
          config: err.config,
        });
      }

      if (url.includes('/projects/module/')) {
        const parts = url.split('/');
        const moduleId = parts[parts.length - 1];
        const projects = MOCK_PROJECTS.filter((p) => p.module_id === moduleId);
        return Promise.resolve({
          data: projects,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: err.config,
        });
      }

      if (url.includes('/projects')) {
        return Promise.resolve({
          data: MOCK_PROJECTS,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: err.config,
        });
      }
    }

    if (err.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('upgrid_token');
      localStorage.removeItem('upgrid_user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

// ─── Auth ──────────────────────────────────────────────────────────────────
export const authApi = {
  register: (data: { email: string; username: string; password: string; full_name?: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
  updateMe: (data: { full_name?: string; theme_preference?: string; is_onboarded?: boolean }) =>
    api.put('/auth/me', data),
};

// ─── Modules ───────────────────────────────────────────────────────────────
export const modulesApi = {
  getAll: () => api.get('/modules'),
  getOne: (id: string) => api.get(`/modules/${id}`),
};

// ─── Progress ──────────────────────────────────────────────────────────────
export const progressApi = {
  getDashboard: () => api.get('/progress/dashboard'),
  getAll: () => api.get('/progress'),
  getByModule: (moduleId: string) => api.get(`/progress/${moduleId}`),
  updateSkill: (skillId: string, data: { status?: string; proficiency?: string; time_spent_mins?: number; notes?: string }) =>
    api.put(`/progress/${skillId}`, data),
  bulkUpdate: (skills: Array<{ skill_id: string; module_id: string; status?: string; proficiency?: string }>) =>
    api.post('/progress/bulk', { skills }),
  logSession: (data: { module_id: string; skill_id?: string; duration_mins: number; notes?: string }) =>
    api.post('/progress/sessions', data),
};

// ─── Projects ──────────────────────────────────────────────────────────────
export const projectsApi = {
  getAll: () => api.get('/projects'),
  getByModule: (moduleId: string) => api.get(`/projects/module/${moduleId}`),
  create: (data: object) => api.post('/projects', data),
  update: (id: number, data: object) => api.put(`/projects/${id}`, data),
  delete: (id: number) => api.delete(`/projects/${id}`),
};

export default api;
