/**
 * Popover Content Component
 *
 * Container for main popover content
 */

import type { ReactNode } from 'react';
import { cn } from '@/utils';

export interface PopoverContentProps {
  children: ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

/**
 * PopoverContent - Content wrapper for popovers
 *
 * @example
 * ```tsx
 * <PopoverContent padding="md">
 *   <p>Your content here</p>
 * </PopoverContent>
 * ```
 */
export function PopoverContent({ children, className, padding = 'md' }: PopoverContentProps) {
  const paddingClasses = {
    none: '',
    sm: 'p-2',
    md: 'px-3 py-2.5',
    lg: 'px-4 py-3',
  } as const;

  return <div className={cn(paddingClasses[padding], className)}>{children}</div>;
}
