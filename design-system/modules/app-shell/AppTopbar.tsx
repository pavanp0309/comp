import { Menu } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/utils';
import { useAppShell } from './context';

export interface AppTopbarProps {
  /** Slot for right-side content: breadcrumbs, user avatar, actions, etc. */
  children?: ReactNode;
  className?: string;
}

export function AppTopbar({ children, className }: AppTopbarProps) {
  const { toggle } = useAppShell();

  return (
    <header
      className={cn(
        'flex h-14 shrink-0 items-center gap-3 border-b border-border bg-card px-3',
        className
      )}
    >
      <button
        type="button"
        onClick={toggle}
        aria-label="Toggle navigation"
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-muted transition-colors hover:bg-muted"
      >
        <Menu className="h-5 w-5" />
      </button>
      {children}
    </header>
  );
}
