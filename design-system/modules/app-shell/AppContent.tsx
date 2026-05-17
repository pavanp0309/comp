import type { ReactNode } from 'react';
import { cn } from '@/utils';

export interface AppContentProps {
  /**
   * Compose your content here:
   *   <AppTopbar />        ← sticky, does not scroll
   *   <ScrollArea>...</>   ← scrollable page body
   */
  children?: ReactNode;
  className?: string;
}

export function AppContent({ children, className }: AppContentProps) {
  return (
    <main className={cn('flex min-w-0 flex-1 flex-col overflow-hidden bg-muted', className)}>
      {children}
    </main>
  );
}
