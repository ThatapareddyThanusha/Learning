'use client';
// Upgrid — Project Card Component
import { motion } from 'framer-motion';
import { cn, statusColor } from '@/lib/utils';
import type { Project } from '@/lib/types';
import { Github, ExternalLink, Clock, Tag, CheckCircle2, Circle, PlayCircle, PauseCircle } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onStatusChange?: (id: number, status: string) => void;
  color?: string;
}

const STATUS_CONFIG = {
  planned: { icon: Circle, label: 'Planned', color: 'text-muted-foreground' },
  in_progress: { icon: PlayCircle, label: 'In Progress', color: 'text-amber-500' },
  completed: { icon: CheckCircle2, label: 'Completed', color: 'text-emerald-500' },
  paused: { icon: PauseCircle, label: 'Paused', color: 'text-blue-500' },
};

const DIFFICULTY_COLORS: Record<string, string> = {
  beginner: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
  intermediate: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
  advanced: 'text-red-500 bg-red-500/10 border-red-500/20',
};

export function ProjectCard({ project, onStatusChange, color = '#7c3aed' }: ProjectCardProps) {
  const statusCfg = STATUS_CONFIG[project.status] ?? STATUS_CONFIG.planned;
  const StatusIcon = statusCfg.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="module-card group"
      style={{ borderColor: `${color}20` }}
    >
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl opacity-60" style={{ background: color }} />

      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base group-hover:text-primary transition-colors truncate">
            {project.title}
          </h3>
          {project.description && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{project.description}</p>
          )}
        </div>
        <div className={cn('flex items-center gap-1 text-xs font-medium shrink-0', statusCfg.color)}>
          <StatusIcon size={14} />
          <span className="hidden sm:inline">{statusCfg.label}</span>
        </div>
      </div>

      {/* Tags */}
      {project.tags && project.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border border-border bg-muted text-muted-foreground"
            >
              <Tag size={10} />
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'inline-block px-2 py-0.5 rounded-full text-xs border',
              DIFFICULTY_COLORS[project.difficulty] ?? DIFFICULTY_COLORS.intermediate
            )}
          >
            {project.difficulty}
          </span>
          {project.estimated_hours && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock size={11} />
              {project.estimated_hours}h est.
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {project.github_url && (
            <a href={project.github_url} target="_blank" rel="noreferrer"
              className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <Github size={14} />
            </a>
          )}
          {project.demo_url && (
            <a href={project.demo_url} target="_blank" rel="noreferrer"
              className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Template project card (suggested project, not yet created)
interface TemplateProjectCardProps {
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
  estimatedHours: number;
  color?: string;
  onAdd?: () => void;
}

export function TemplateProjectCard({ title, description, difficulty, tags, estimatedHours, color = '#7c3aed', onAdd }: TemplateProjectCardProps) {
  return (
    <div
      className="module-card border-dashed opacity-70 hover:opacity-100 transition-opacity"
      style={{ borderColor: `${color}30` }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-base">{title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
        <span className="text-xs text-muted-foreground border border-border rounded-full px-2 py-0.5 shrink-0">
          Template
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {tags.map((tag) => (
          <span key={tag} className="px-2 py-0.5 rounded-full text-xs border border-border bg-muted text-muted-foreground">
            {tag}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={cn('px-2 py-0.5 rounded-full text-xs border', DIFFICULTY_COLORS[difficulty])}>
            {difficulty}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock size={11} />
            {estimatedHours}h
          </span>
        </div>
        {onAdd && (
          <button
            onClick={onAdd}
            className="text-xs font-medium px-3 py-1.5 rounded-xl transition-all hover:scale-105 active:scale-95"
            style={{ background: `${color}20`, color }}
          >
            + Add Project
          </button>
        )}
      </div>
    </div>
  );
}
