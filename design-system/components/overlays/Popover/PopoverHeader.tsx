/**
 * Popover Header Component
 *
 * Generic header for popover overlays
 * Can be used with any popover content
 */

import type { ReactNode } from 'react';
import { cn } from '@/utils';

export interface PopoverHeaderProps {
  children?: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  onClose?: () => void;
}

/**
 * PopoverHeader - Generic header component for popovers
 *
 * @example
 * ```tsx
 * <PopoverHeader title="Edit Field" subtitle="Current value: 123">
 *   Custom content
 * </PopoverHeader>
 * ```
 */
export function PopoverHeader({
  children,
  className,
  title,
  subtitle,
  onClose,
}: PopoverHeaderProps) {
  return (
    <div className={cn('px-3 py-2 border-b border-border bg-muted rounded-t-lg', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {title && (
            <h3 className="text-xs font-semibold text-default truncate leading-tight">{title}</h3>
          )}
          {subtitle && (
            <p className="text-[11px] text-subtle mt-0.5 truncate leading-tight">{subtitle}</p>
          )}
          {!title && !subtitle && children}
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 p-1 text-subtle hover:text-default rounded transition-colors"
            aria-label="Close"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <title>Close</title>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
