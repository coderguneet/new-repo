import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/src/components/Providers';

export const metadata: Metadata = {
  title: 'KanbanFlow',
  description: 'Team task management',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
