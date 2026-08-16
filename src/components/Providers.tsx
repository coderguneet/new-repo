'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState, ReactNode } from 'react';
import { AuthProvider } from '@/src/context/AuthContext';

export function Providers({ children }: { children: ReactNode }) {
  // useState ensures a unique QueryClient per browser session (not shared across users)
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60,     // data is fresh for 1 minute
        retry: 2,                  // retry failed requests twice before showing error
        refetchOnWindowFocus: true, // refetch when user tabs back in
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {children}
      </AuthProvider>
      {/* DevTools — only visible in development, zero production overhead */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
