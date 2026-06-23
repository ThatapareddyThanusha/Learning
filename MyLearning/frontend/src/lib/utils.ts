// Upgrid Frontend — Utility: cn() helper
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format minutes to "Xh Ym"
export function formatDuration(mins: number): string {
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

// Format date to relative string
export function formatRelative(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// Priority to badge class
export function priorityClass(priority: string): string {
  const map: Record<string, string> = {
    critical: 'badge-critical',
    high: 'badge-high',
    important: 'badge-important',
    useful: 'badge-useful',
    niche: 'badge-niche',
  };
  return map[priority] ?? 'badge-niche';
}

// Status to color
export function statusColor(status: string): string {
  const map: Record<string, string> = {
    completed: 'text-emerald-500',
    in_progress: 'text-amber-500',
    not_started: 'text-muted-foreground',
    planned: 'text-muted-foreground',
    paused: 'text-blue-500',
  };
  return map[status] ?? 'text-muted-foreground';
}
