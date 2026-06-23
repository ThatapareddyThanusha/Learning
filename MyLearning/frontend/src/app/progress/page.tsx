'use client';
// Upgrid — My Progress Page: Full skill tracker, projects, certs, job readiness
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout/AppShell';
import { progressApi, projectsApi } from '@/lib/api';
import { cn, priorityClass } from '@/lib/utils';
import { CheckCircle2, Circle, PlayCircle, Trophy, BookOpen, FolderKanban, Flame, Clock } from 'lucide-react';

export default function ProgressPage() {
  const { data: stats } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => progressApi.getDashboard().then((r) => r.data),
  });

  const { data: allProgress } = useQuery({
    queryKey: ['progress-all'],
    queryFn: () => progressApi.getAll().then((r) => r.data),
  });

  const { data: projects } = useQuery({
    queryKey: ['projects'],
    queryFn: () => projectsApi.getAll().then((r) => r.data),
  });

  const s = stats;
  const skillsByStatus = {
    completed: (allProgress ?? []).filter((p: any) => p.status === 'completed').length,
    in_progress: (allProgress ?? []).filter((p: any) => p.status === 'in_progress').length,
  };

  const readiness = s?.job_readiness_pct ?? 0;
  const readinessLabel =
    readiness < 20 ? 'Just Starting' :
    readiness < 40 ? 'Building Foundation' :
    readiness < 60 ? 'Making Progress' :
    readiness < 80 ? 'Almost There' :
    'Interview Ready! 🎉';

  const readinessColor =
    readiness < 30 ? '#ef4444' :
    readiness < 60 ? '#f59e0b' :
    readiness < 80 ? '#3b82f6' :
    '#10b981';

  return (
    <AppShell>
      <div className="page-container">
        {/* Hero: Job Readiness */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl border border-border p-6 mb-8"
          style={{ background: `linear-gradient(135deg, ${readinessColor}10, transparent)`, borderColor: `${readinessColor}30` }}
        >
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Radial */}
            <div className="relative w-32 h-32 shrink-0">
              <svg viewBox="0 0 128 128" className="w-full h-full -rotate-90">
                <circle cx="64" cy="64" r="52" fill="none" stroke="hsl(var(--border))" strokeWidth="10" />
                <circle cx="64" cy="64" r="52" fill="none"
                  stroke={readinessColor} strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={`${(readiness / 100) * 326.7} 326.7`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold">{Math.round(readiness)}%</span>
                <span className="text-xs text-muted-foreground">Ready</span>
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-1">{readinessLabel}</h2>
              <p className="text-muted-foreground text-sm mb-4">
                Your job readiness is calculated from skills completed, projects built, and certifications earned.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-1.5">
                  <BookOpen size={14} className="text-primary" />
                  <span className="font-semibold">{s?.completed_skills ?? 0}/{s?.total_skills ?? '—'}</span>
                  <span className="text-muted-foreground">skills</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FolderKanban size={14} className="text-emerald-500" />
                  <span className="font-semibold">{s?.completed_projects ?? 0}/{s?.total_projects ?? 0}</span>
                  <span className="text-muted-foreground">projects</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Flame size={14} className="text-orange-500" />
                  <span className="font-semibold">{s?.current_streak_days ?? 0}</span>
                  <span className="text-muted-foreground">day streak</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={14} className="text-cyan-500" />
                  <span className="font-semibold">{s?.total_study_hours ?? 0}h</span>
                  <span className="text-muted-foreground">studied</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Module Progress Grid */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Module Progress</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(s?.module_progress ?? []).map((mod) => (
              <div key={mod.module_id} className="stat-card">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xl">{mod.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{mod.name}</p>
                    <p className="text-xs text-muted-foreground">{mod.pct}% complete</p>
                  </div>
                  <span className="text-xs font-bold" style={{ color: mod.color }}>{Math.round(mod.pct)}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${mod.pct}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: mod.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Skills */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Priority Skills Remaining</h3>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {(s?.priority_skills ?? []).map((skill, i) => (
              <div key={skill.skill_id}
                className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card hover:border-primary/20 transition-colors">
                <span className="text-xs font-bold text-muted-foreground w-5 shrink-0">{i + 1}</span>
                <Circle size={14} className="text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{skill.name}</p>
                  <p className="text-xs text-muted-foreground">{skill.module}</p>
                </div>
                <span className={cn('priority-pill text-[10px]', priorityClass(skill.priority))}>
                  {skill.jd_frequency}/8
                </span>
              </div>
            ))}
            {(!s?.priority_skills || s.priority_skills.length === 0) && (
              <div className="col-span-full text-center py-8 text-muted-foreground">
                <Trophy size={32} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">All critical skills completed! 🎉</p>
              </div>
            )}
          </div>
        </div>

        {/* Projects */}
        {projects && projects.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4">My Projects ({projects.length})</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p: any) => (
                <div key={p.id} className="stat-card">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="text-sm font-medium">{p.title}</p>
                    {p.status === 'completed' ? (
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                    ) : p.status === 'in_progress' ? (
                      <PlayCircle size={16} className="text-amber-500 shrink-0" />
                    ) : (
                      <Circle size={16} className="text-muted-foreground shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground capitalize">{p.module_id} · {p.difficulty}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
