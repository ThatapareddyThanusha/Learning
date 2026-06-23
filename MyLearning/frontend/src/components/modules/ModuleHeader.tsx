'use client';
// Upgrid — Module Header Component
import { motion } from 'framer-motion';
import { cn, priorityClass } from '@/lib/utils';
import type { Module } from '@/lib/types';
import { Clock, BookOpen, FolderKanban, Award } from 'lucide-react';

interface ModuleHeaderProps {
  module: Module;
  progress?: number; // 0-100
}

const PRIORITY_LABELS: Record<string, string> = {
  critical: '🔴 CRITICAL',
  high: '🟠 HIGH DEMAND',
  important: '🔵 IMPORTANT',
  useful: '🟢 USEFUL',
  niche: '⚪ NICHE / PREFERRED',
};

export function ModuleHeader({ module, progress = 0 }: ModuleHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-2xl border border-border p-6 mb-6"
      style={{
        background: `linear-gradient(135deg, ${module.color}15 0%, transparent 60%)`,
        borderColor: `${module.color}30`,
      }}
    >
      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: module.color }}
      />

      <div className="relative flex items-start gap-5">
        {/* Icon */}
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 border"
          style={{ background: `${module.color}20`, borderColor: `${module.color}40` }}
        >
          {module.icon}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h1 className="text-2xl font-bold">{module.name}</h1>
            <span className={cn('priority-pill text-xs', priorityClass(module.priority))}>
              {PRIORITY_LABELS[module.priority]}
            </span>
          </div>

          <p className="text-muted-foreground text-sm mb-4 max-w-2xl">{module.description}</p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <BookOpen size={14} />
              <span>{module.concepts} Concepts</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <FolderKanban size={14} />
              <span>{module.projects_count} Projects</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock size={14} />
              <span>~{module.estimated_weeks} weeks</span>
            </div>
            {module.certifications.length > 0 && (
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Award size={14} />
                <span>{module.certifications.length} Cert(s)</span>
              </div>
            )}
            <div
              className="flex items-center gap-1.5 font-semibold"
              style={{ color: module.color }}
            >
              📊 {module.jd_demand}
            </div>
          </div>
        </div>

        {/* Progress circle */}
        <div className="shrink-0 hidden lg:flex flex-col items-center gap-1">
          <div className="relative w-16 h-16">
            <svg viewBox="0 0 64 64" className="w-full h-full">
              <circle cx="32" cy="32" r="26" fill="none" stroke="hsl(var(--border))" strokeWidth="5" />
              <circle
                cx="32" cy="32" r="26"
                fill="none"
                stroke={module.color}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={`${(progress / 100) * 163.4} 163.4`}
                className="radial-progress transition-all duration-700"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold">
              {Math.round(progress)}%
            </span>
          </div>
          <span className="text-xs text-muted-foreground">Progress</span>
        </div>
      </div>
    </motion.div>
  );
}
