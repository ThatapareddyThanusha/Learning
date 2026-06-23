'use client';
// Upgrid — Global Providers: ThemeProvider, QueryClient, Auth init
import { ThemeProvider } from 'next-themes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/lib/store';
import { authApi } from '@/lib/api';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 5 * 60 * 1000 },
  },
});

function AuthInitializer({ children }: { children: React.ReactNode }) {
  const { token, setAuth, logout } = useAuthStore();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const init = async () => {
      if (token) {
        try {
          const res = await authApi.me();
          setAuth(res.data, token);
        } catch {
          logout();
        }
      }
      setInitialized(true);
    };
    init();
  }, []); // eslint-disable-line

  if (!initialized) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-brand flex items-center justify-center animate-pulse-glow">
            <span className="text-2xl">⚡</span>
          </div>
          <p className="text-muted-foreground text-sm">Loading Upgrid...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange={false}
    >
      <QueryClientProvider client={queryClient}>
        <AuthInitializer>{children}</AuthInitializer>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
