/**
 * Popover Footer Component
 *
 * Generic footer for popover overlays with action buttons
 */

import type { ReactNode } from 'react';
import { cn } from '@/utils';

export interface PopoverFooterProps {
  children?: ReactNode;
  className?: string;
  align?: 'left' | 'center' | 'right' | 'between';
}

/**
 * PopoverFooter - Generic footer component for popovers
 *
 * @example
 * ```tsx
 * <PopoverFooter align="right">
 *   <Button>Cancel</Button>
 *   <Button variant="primary">Save</Button>
 * </PopoverFooter>
 * ```
 */
export function PopoverFooter({ children, className, align = 'right' }: PopoverFooterProps) {
  const alignmentClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    between: 'justify-between',
  } as const;

  return (
    <div
      className={cn(
        'px-3 py-2 bg-muted border-t border-border rounded-b-lg',
        'flex items-center gap-2',
        alignmentClasses[align],
        className
      )}
    >
      {children}
    </div>
  );
}
