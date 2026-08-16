import { AppShell } from '@/src/components/AppShell';

// This is a Server Component — it just renders the shell.
// All auth logic and data fetching happen in client components below it.
export default function Home() {
  return <AppShell />;
}
