'use client';
// Upgrid — Generic Module Page Factory
// Used by all standard module pages (RAG, LLMs, LangChain, etc.)
import { useQuery } from '@tanstack/react-query';
import { AppShell } from '@/components/layout/AppShell';
import { ModuleHeader } from '@/components/modules/ModuleHeader';
import { ModulePage } from '@/components/modules/ModulePage';
import { TemplateProjectCard } from '@/components/modules/ProjectCard';
import { modulesApi, progressApi } from '@/lib/api';
import { cn, priorityClass } from '@/lib/utils';
import type { Module, SkillProgress } from '@/lib/types';
import { CheckCircle2, Circle, PlayCircle, ExternalLink } from 'lucide-react';

interface GenericModulePageProps {
  moduleId: string;
}

export function GenericModulePage({ moduleId }: GenericModulePageProps) {
  const { data: module, isLoading } = useQuery<Module>({
    queryKey: ['module', moduleId],
    queryFn: () => modulesApi.getOne(moduleId).then((r) => r.data),
    staleTime: Infinity,
  });

  const { data: progressData } = useQuery<SkillProgress[]>({
    queryKey: ['progress', moduleId],
    queryFn: () => progressApi.getByModule(moduleId).then((r) => r.data),
  });

  const progressMap = Object.fromEntries((progressData ?? []).map((p) => [p.skill_id, p]));
  const completedCount = (progressData ?? []).filter((p) => p.status === 'completed').length;
  const totalSkills = module?.skills?.length ?? 0;
  const pct = totalSkills > 0 ? (completedCount / totalSkills) * 100 : 0;

  if (isLoading) {
    return (
      <AppShell>
        <div className="page-container flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-brand animate-pulse" />
            <p className="text-muted-foreground text-sm">Loading module...</p>
          </div>
        </div>
      </AppShell>
    );
  }

  if (!module) {
    return (
      <AppShell>
        <div className="page-container text-center py-20">
          <p className="text-muted-foreground">Module not found. Make sure the backend is running.</p>
        </div>
      </AppShell>
    );
  }

  // Skills grid for Concepts tab
  const ConceptsTab = (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Skills in this Module</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {module.skills.map((skill) => {
            const prog = progressMap[skill.id];
            const status = prog?.status ?? 'not_started';
            return (
              <div
                key={skill.id}
                className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors"
              >
                {status === 'completed' ? (
                  <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                ) : status === 'in_progress' ? (
                  <PlayCircle size={18} className="text-amber-500 shrink-0" />
                ) : (
                  <Circle size={18} className="text-muted-foreground shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{skill.name}</p>
                  <p className="text-xs text-muted-foreground">{skill.jd_frequency}/8 JDs</p>
                </div>
                <span className={cn('priority-pill text-[10px]', priorityClass(skill.priority))}>
                  {skill.priority}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Coming Soon notice */}
      <div className="rounded-2xl border border-dashed border-border p-8 text-center bg-muted/20">
        <p className="text-2xl mb-3">📖</p>
        <h4 className="font-semibold mb-2">Deep-dive concepts coming soon</h4>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Detailed concept cards, diagrams, and interactive explanations will be added
          to this module as you work through it. Start with the Skills list above.
        </p>
      </div>
    </div>
  );

  // Projects tab
  const ProjectsTab = (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Projects</h3>
        <span className="text-sm text-muted-foreground">
          {module.projects_count} suggested project{module.projects_count !== 1 ? 's' : ''}
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: module.projects_count || 2 }, (_, i) => (
          <TemplateProjectCard
            key={i}
            title={`${module.name} Project ${i + 1}`}
            description={`A hands-on ${module.name.toLowerCase()} project to solidify your understanding and build your portfolio.`}
            difficulty={i === 0 ? 'beginner' : i === 1 ? 'intermediate' : 'advanced'}
            tags={module.skills.slice(0, 3).map((s) => s.name)}
            estimatedHours={i === 0 ? 4 : i === 1 ? 8 : 16}
            color={module.color}
          />
        ))}
      </div>
      <div className="rounded-2xl border border-dashed border-border p-6 text-center bg-muted/20">
        <p className="text-sm text-muted-foreground">
          Specific project ideas and step-by-step guides will be added as you progress through this module.
        </p>
      </div>
    </div>
  );

  // Resources tab
  const ResourcesTab = (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Learning Resources</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { label: 'Official Documentation', icon: '📚', url: '#' },
          { label: 'YouTube Tutorials', icon: '▶️', url: '#' },
          { label: 'GitHub Examples', icon: '⭐', url: '#' },
          { label: 'Research Papers', icon: '📄', url: '#' },
        ].map((r) => (
          <a
            key={r.label}
            href={r.url}
            className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/30 hover:bg-primary/5 transition-all group"
          >
            <span className="text-xl">{r.icon}</span>
            <span className="text-sm font-medium group-hover:text-primary transition-colors">{r.label}</span>
            <ExternalLink size={14} className="ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
        ))}
      </div>
      <div className="rounded-2xl border border-dashed border-border p-6 text-center bg-muted/20">
        <p className="text-sm text-muted-foreground">
          Curated resource links will be added to this module as you learn it.
        </p>
      </div>
    </div>
  );

  return (
    <AppShell>
      <ModulePage
        header={<ModuleHeader module={module} progress={pct} />}
        tabs={{
          concepts: ConceptsTab,
          projects: ProjectsTab,
          resources: ResourcesTab,
        }}
      />
    </AppShell>
  );
}
