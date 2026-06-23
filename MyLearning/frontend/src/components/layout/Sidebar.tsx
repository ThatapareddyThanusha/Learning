'use client';
// Upgrid — Main Sidebar Navigation
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore, useAuthStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import {
  Home, PanelLeftClose, PanelLeftOpen, TrendingUp,
  LogOut, User, ChevronRight
} from 'lucide-react';

const NAV_MODULES = [
  { id: 'python', label: 'Python Foundation', icon: '🐍', href: '/python', color: '#3b82f6', phase: 'Foundation' },
  { id: 'rag', label: 'RAG', icon: '🔍', href: '/rag', color: '#8b5cf6', phase: 'GenAI' },
  { id: 'llms', label: 'LLMs', icon: '🤖', href: '/llms', color: '#06b6d4', phase: 'GenAI' },
  { id: 'langchain', label: 'LangChain', icon: '🔗', href: '/langchain', color: '#10b981', phase: 'GenAI' },
  { id: 'langgraph', label: 'LangGraph', icon: '🕸️', href: '/langgraph', color: '#f59e0b', phase: 'GenAI' },
  { id: 'mcp-servers', label: 'MCP Servers', icon: '🖥️', href: '/mcp-servers', color: '#ec4899', phase: 'GenAI' },
  { id: 'evals-guardrails', label: 'Evals & Guardrails', icon: '🛡️', href: '/evals-guardrails', color: '#ef4444', phase: 'GenAI' },
  { id: 'agents', label: 'AI Agents', icon: '👥', href: '/agents', color: '#6366f1', phase: 'GenAI' },
  { id: 'vector-dbs', label: 'Vector DBs', icon: '🗃️', href: '/vector-dbs', color: '#14b8a6', phase: 'GenAI' },
  { id: 'apis', label: 'APIs', icon: '⚡', href: '/apis', color: '#f97316', phase: 'Backend' },
  { id: 'databases', label: 'Databases', icon: '🗄️', href: '/databases', color: '#84cc16', phase: 'Backend' },
  { id: 'aiml', label: 'AI/ML Concepts', icon: '🧠', href: '/aiml', color: '#a855f7', phase: 'ML' },
  { id: 'dsa', label: 'DSA', icon: '📊', href: '/dsa', color: '#ef4444', phase: 'Foundation' },
  { id: 'mlops', label: 'MLOps', icon: '⚙️', href: '/mlops', color: '#64748b', phase: 'Ops' },
  { id: 'cloud', label: 'Cloud & DevOps', icon: '☁️', href: '/cloud', color: '#0284c7', phase: 'Ops' },
  { id: 'security', label: 'Security', icon: '🔒', href: '/security', color: '#dc2626', phase: 'Ops' },
];

const PHASE_ORDER = ['Foundation', 'GenAI', 'Backend', 'ML', 'Ops'];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const { user, logout } = useAuthStore();

  const grouped = PHASE_ORDER.map((phase) => ({
    phase,
    items: NAV_MODULES.filter((m) => m.phase === phase),
  }));

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 70 : 260 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex flex-col h-screen border-r border-border bg-card/50 backdrop-blur-xl shrink-0 overflow-hidden z-20"
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-border shrink-0">
        <AnimatePresence mode="wait">
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-sm">U</span>
              </div>
              <span className="font-bold text-lg gradient-text">Upgrid</span>
            </motion.div>
          )}
        </AnimatePresence>
        {sidebarCollapsed && (
          <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center mx-auto">
            <span className="text-white font-bold text-sm">U</span>
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground ml-auto"
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {/* Dashboard */}
        <Link href="/">
          <div className={cn('sidebar-link', pathname === '/' && 'active')}>
            <Home size={18} className="shrink-0" />
            {!sidebarCollapsed && <span>Dashboard</span>}
          </div>
        </Link>

        {/* Module groups */}
        {grouped.map(({ phase, items }) => (
          <div key={phase} className="mt-3">
            {!sidebarCollapsed && (
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground px-3 py-1.5">
                {phase}
              </p>
            )}
            {items.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link key={item.id} href={item.href}>
                  <div
                    className={cn('sidebar-link', isActive && 'active')}
                    title={sidebarCollapsed ? item.label : undefined}
                  >
                    <span className="text-base shrink-0">{item.icon}</span>
                    {!sidebarCollapsed && (
                      <>
                        <span className="flex-1 truncate">{item.label}</span>
                        {isActive && <ChevronRight size={14} className="text-primary shrink-0" />}
                      </>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        ))}

        {/* Progress */}
        <div className="mt-3">
          {!sidebarCollapsed && (
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground px-3 py-1.5">
              Tracker
            </p>
          )}
          <Link href="/progress">
            <div className={cn('sidebar-link', pathname === '/progress' && 'active')}>
              <TrendingUp size={18} className="shrink-0" />
              {!sidebarCollapsed && <span>My Progress</span>}
            </div>
          </Link>
        </div>
      </nav>

      {/* User Footer */}
      <div className="border-t border-border p-2 shrink-0">
        {user && (
          <div className="flex items-center gap-2.5 px-2 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center text-white text-sm font-semibold shrink-0">
              {user.username[0].toUpperCase()}
            </div>
            {!sidebarCollapsed && (
              <>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{user.full_name || user.username}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                </div>
                <button
                  onClick={logout}
                  className="p-1.5 rounded-lg hover:bg-destructive/10 hover:text-destructive text-muted-foreground transition-colors"
                  title="Sign out"
                >
                  <LogOut size={14} />
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </motion.aside>
  );
}
