import type { ReactNode } from 'react';
import { SidebarProvider } from './context';

export interface AppShellProps {
  children: ReactNode;
  defaultSidebarOpen?: boolean;
}

export function AppShell({ children, defaultSidebarOpen = true }: AppShellProps) {
  return (
    <SidebarProvider defaultOpen={defaultSidebarOpen}>
      <div className="flex h-screen w-full overflow-hidden bg-background">{children}</div>
    </SidebarProvider>
  );
}
