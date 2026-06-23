'use client';
// Upgrid — Dashboard Home Page
import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import { progressApi, modulesApi } from '@/lib/api';
import { useAuthStore, useDashboardStore, useModulesStore } from '@/lib/store';
import { formatDuration } from '@/lib/utils';
import {
  Flame, Trophy, Clock, BookOpen, FolderKanban,
  Award, TrendingUp, ArrowRight, Zap
} from 'lucide-react';

const CONTAINER_VARIANTS = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { stats, setStats } = useDashboardStore();
  const { modules, setModules } = useModulesStore();

  const { data: dashData, isLoading: dashLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => progressApi.getDashboard().then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  });

  const { data: modData } = useQuery({
    queryKey: ['modules'],
    queryFn: () => modulesApi.getAll().then((r) => r.data.modules),
    staleTime: Infinity,
  });

  useEffect(() => { if (dashData) setStats(dashData); }, [dashData, setStats]);
  useEffect(() => { if (modData) setModules(modData); }, [modData, setModules]);

  const s = stats ?? dashData;

  return (
    <AppShell>
      <div className="page-container">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold mb-1">
            Welcome back, <span className="gradient-text">{user?.full_name?.split(' ')[0] || user?.username}</span> 👋
          </h2>
          <p className="text-muted-foreground">
            Your AI/ML career transition dashboard — keep the momentum going.
          </p>
        </motion.div>

        {/* Top Stats Row */}
        <motion.div
          variants={CONTAINER_VARIANTS}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8"
        >
          {/* Job Readiness */}
          <motion.div variants={ITEM_VARIANTS} className="col-span-2 sm:col-span-1 lg:col-span-2 stat-card flex items-center gap-4">
            <div className="relative w-20 h-20 shrink-0">
              <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                <circle cx="40" cy="40" r="33" fill="none" stroke="hsl(var(--border))" strokeWidth="7" />
                <circle
                  cx="40" cy="40" r="33"
                  fill="none"
                  stroke="url(#grad)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={`${((s?.job_readiness_pct ?? 0) / 100) * 207.3} 207.3`}
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold">{Math.round(s?.job_readiness_pct ?? 0)}%</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Job Readiness</p>
              <p className="font-bold text-lg gradient-text">
                {(s?.job_readiness_pct ?? 0) < 30 ? 'Starting Out'
                  : (s?.job_readiness_pct ?? 0) < 60 ? 'Building Up'
                  : (s?.job_readiness_pct ?? 0) < 85 ? 'Getting There'
                  : 'Interview Ready! 🎉'}
              </p>
            </div>
          </motion.div>

          {/* Streak */}
          <motion.div variants={ITEM_VARIANTS} className="stat-card flex flex-col items-center justify-center gap-1">
            <Flame size={22} className="text-orange-500" />
            <span className="text-2xl font-bold">{s?.current_streak_days ?? 0}</span>
            <span className="text-xs text-muted-foreground text-center">Day Streak</span>
          </motion.div>

          {/* Skills */}
          <motion.div variants={ITEM_VARIANTS} className="stat-card flex flex-col items-center justify-center gap-1">
            <BookOpen size={22} className="text-primary" />
            <span className="text-2xl font-bold">{s?.completed_skills ?? 0}<span className="text-sm text-muted-foreground">/{s?.total_skills ?? '—'}</span></span>
            <span className="text-xs text-muted-foreground text-center">Skills Done</span>
          </motion.div>

          {/* Projects */}
          <motion.div variants={ITEM_VARIANTS} className="stat-card flex flex-col items-center justify-center gap-1">
            <FolderKanban size={22} className="text-emerald-500" />
            <span className="text-2xl font-bold">{s?.completed_projects ?? 0}<span className="text-sm text-muted-foreground">/{s?.total_projects ?? 0}</span></span>
            <span className="text-xs text-muted-foreground text-center">Projects</span>
          </motion.div>

          {/* Study Hours */}
          <motion.div variants={ITEM_VARIANTS} className="stat-card flex flex-col items-center justify-center gap-1">
            <Clock size={22} className="text-cyan-500" />
            <span className="text-2xl font-bold">{s?.total_study_hours ?? 0}<span className="text-sm text-muted-foreground">h</span></span>
            <span className="text-xs text-muted-foreground text-center">Study Hours</span>
          </motion.div>
        </motion.div>

        {/* Main content: Module Progress + Priority Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Module Progress */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 stat-card"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold flex items-center gap-2">
                <TrendingUp size={18} className="text-primary" />
                Module Progress
              </h3>
              <Link href="/progress" className="text-xs text-primary hover:underline flex items-center gap-1">
                View All <ArrowRight size={12} />
              </Link>
            </div>
            <div className="space-y-3">
              {(s?.module_progress ?? []).slice(0, 8).map((m) => (
                <div key={m.module_id} className="flex items-center gap-3">
                  <span className="w-6 text-base text-center shrink-0">{m.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="truncate font-medium">{m.name}</span>
                      <span className="text-xs text-muted-foreground ml-2 shrink-0">{m.pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${m.pct}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                        className="h-full rounded-full"
                        style={{ background: m.color }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Priority Skills */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="stat-card"
          >
            <h3 className="font-semibold flex items-center gap-2 mb-5">
              <Zap size={18} className="text-amber-500" />
              Top Priority Skills
            </h3>
            <div className="space-y-2">
              {(s?.priority_skills ?? []).slice(0, 7).map((skill, i) => (
                <div key={skill.skill_id} className="flex items-center gap-2.5 py-1.5">
                  <span className="text-xs font-bold text-muted-foreground w-4 shrink-0">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{skill.name}</p>
                    <p className="text-xs text-muted-foreground">{skill.module}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-semibold shrink-0">
                    <span className="text-primary">{skill.jd_frequency}</span>
                    <span className="text-muted-foreground">/8</span>
                  </div>
                </div>
              ))}
              {(!s?.priority_skills || s.priority_skills.length === 0) && (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  <p>🎉 Complete your skill assessment</p>
                  <p className="text-xs mt-1">to see priority recommendations</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Module Quick Access */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">All Learning Modules</h3>
            <span className="text-xs text-muted-foreground">{modules.length} modules</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
            {(modules.length > 0 ? modules : FALLBACK_MODULES).map((mod) => (
              <Link key={mod.id} href={mod.route ?? `/${mod.id}`}>
                <motion.div
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="module-card flex flex-col items-center text-center gap-2 py-5 cursor-pointer"
                  style={{ borderColor: `${mod.color}30` }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: `${mod.color}20` }}
                  >
                    {mod.icon}
                  </div>
                  <p className="text-xs font-semibold leading-tight">{mod.name}</p>
                  <span
                    className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                    style={{ background: `${mod.color}20`, color: mod.color }}
                  >
                    {mod.jd_frequency ?? 0}/8
                  </span>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}

// Fallback if API not connected yet
const FALLBACK_MODULES = [
  { id: 'python', name: 'Python', icon: '🐍', route: '/python', color: '#3b82f6', jd_frequency: 8 },
  { id: 'rag', name: 'RAG', icon: '🔍', route: '/rag', color: '#8b5cf6', jd_frequency: 7 },
  { id: 'llms', name: 'LLMs', icon: '🤖', route: '/llms', color: '#06b6d4', jd_frequency: 8 },
  { id: 'langchain', name: 'LangChain', icon: '🔗', route: '/langchain', color: '#10b981', jd_frequency: 6 },
  { id: 'langgraph', name: 'LangGraph', icon: '🕸️', route: '/langgraph', color: '#f59e0b', jd_frequency: 3 },
  { id: 'mcp-servers', name: 'MCP Servers', icon: '🖥️', route: '/mcp-servers', color: '#ec4899', jd_frequency: 2 },
  { id: 'evals-guardrails', name: 'Evals & Guardrails', icon: '🛡️', route: '/evals-guardrails', color: '#ef4444', jd_frequency: 3 },
  { id: 'agents', name: 'AI Agents', icon: '👥', route: '/agents', color: '#6366f1', jd_frequency: 5 },
  { id: 'vector-dbs', name: 'Vector DBs', icon: '🗃️', route: '/vector-dbs', color: '#14b8a6', jd_frequency: 6 },
  { id: 'apis', name: 'APIs', icon: '⚡', route: '/apis', color: '#f97316', jd_frequency: 7 },
  { id: 'databases', name: 'Databases', icon: '🗄️', route: '/databases', color: '#84cc16', jd_frequency: 5 },
  { id: 'aiml', name: 'AI/ML', icon: '🧠', route: '/aiml', color: '#a855f7', jd_frequency: 7 },
  { id: 'dsa', name: 'DSA', icon: '📊', route: '/dsa', color: '#ef4444', jd_frequency: 3 },
  { id: 'mlops', name: 'MLOps', icon: '⚙️', route: '/mlops', color: '#64748b', jd_frequency: 3 },
  { id: 'cloud', name: 'Cloud & DevOps', icon: '☁️', route: '/cloud', color: '#0284c7', jd_frequency: 7 },
  { id: 'security', name: 'Security', icon: '🔒', route: '/security', color: '#dc2626', jd_frequency: 3 },
];

