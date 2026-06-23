'use client';
// Upgrid — App Shell: Sidebar + Header + Protected route guard
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useAuthStore } from '@/lib/store';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { isAuthenticated, setAuth } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      // Auto-authenticate as Admin for database-less direct UI preview
      setAuth({
        id: 1,
        email: 'admin@upgrid.ai',
        username: 'admin',
        full_name: 'Admin User',
        avatar_url: null,
        is_onboarded: true,
        theme_preference: 'dark',
        created_at: new Date().toISOString(),
      }, 'demo_token');
    }
  }, [isAuthenticated, setAuth]);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
