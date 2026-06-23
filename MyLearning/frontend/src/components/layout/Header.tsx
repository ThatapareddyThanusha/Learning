'use client';
// Upgrid — Top Header: Theme toggle, breadcrumb, user menu
import { useTheme } from 'next-themes';
import { usePathname } from 'next/navigation';
import { Sun, Moon, Bell, Search } from 'lucide-react';
import { useAuthStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

const ROUTE_LABELS: Record<string, string> = {
  '/': 'Dashboard',
  '/python': 'Python Foundation',
  '/rag': 'RAG',
  '/llms': 'LLMs',
  '/langchain': 'LangChain',
  '/langgraph': 'LangGraph',
  '/mcp-servers': 'MCP Servers',
  '/evals-guardrails': 'Evals & Guardrails',
  '/agents': 'AI Agents',
  '/vector-dbs': 'Vector DBs',
  '/apis': 'APIs',
  '/databases': 'Databases',
  '/aiml': 'AI/ML Concepts',
  '/dsa': 'DSA',
  '/mlops': 'MLOps',
  '/cloud': 'Cloud & DevOps',
  '/security': 'Security',
  '/progress': 'My Progress',
};

export function Header() {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const { user } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const pageTitle = ROUTE_LABELS[pathname] ?? 'Upgrid';

  return (
    <header className="h-16 border-b border-border bg-card/50 backdrop-blur-xl flex items-center px-6 gap-4 shrink-0 sticky top-0 z-10">
      {/* Page title */}
      <div className="flex-1">
        <h1 className="text-lg font-semibold">{pageTitle}</h1>
        <p className="text-xs text-muted-foreground hidden sm:block">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Search (placeholder) */}
        <button
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border bg-muted/50 text-sm text-muted-foreground hover:bg-muted transition-colors"
          id="header-search-btn"
        >
          <Search size={14} />
          <span>Search...</span>
          <kbd className="text-xs bg-background px-1.5 py-0.5 rounded border border-border font-mono">⌘K</kbd>
        </button>

        {/* Theme toggle */}
        <button
          id="theme-toggle-btn"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="w-9 h-9 rounded-xl border border-border bg-muted/50 hover:bg-muted flex items-center justify-center transition-all hover:scale-105 active:scale-95"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {mounted ? (
            theme === 'dark' ? (
              <Sun size={16} className="text-amber-400" />
            ) : (
              <Moon size={16} className="text-indigo-500" />
            )
          ) : (
            <div className="w-4 h-4 rounded-full bg-muted animate-pulse" />
          )}
        </button>

        {/* User avatar */}
        {user && (
          <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center text-white text-sm font-bold cursor-pointer hover:opacity-90 transition-opacity">
            {user.username[0].toUpperCase()}
          </div>
        )}
      </div>
    </header>
  );
}
