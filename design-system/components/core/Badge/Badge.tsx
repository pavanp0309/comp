import type React from 'react';
import { cn } from '@/utils';

export interface BadgeProps {
  /**
   * The text content to display in the badge
   */
  children: React.ReactNode;

  /**
   * Visual variant of the badge
   * @default 'default'
   */
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'secondary';

  /**
   * Size of the badge
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Custom className for additional styling
   */
  className?: string;

  /**
   * Whether to uppercase the text
   * @default false
   */
  uppercase?: boolean;
}

const badgeVariants = {
  default: 'bg-primary-100 text-primary-700',
  success: 'bg-success-100 text-success-700',
  warning: 'bg-warning-100 text-warning-700',
  error: 'bg-error-100 text-error-700',
  info: 'bg-info-100 text-info-700',
  secondary: 'bg-muted text-soft',
} as const;

const badgeSizes = {
  sm: 'px-1.5 py-0.5 text-xs',
  md: 'px-1 py-0.5 text-xs',
  lg: 'px-2.5 py-1 text-sm',
} as const;

/**
 * Badge component for displaying status, categories, or labels
 *
 * @example
 * ```tsx
 * <Badge variant="success">Active</Badge>
 * <Badge variant="warning" uppercase>NEW</Badge>
 * <Badge className="custom-class">Custom Badge</Badge>
 * ```
 */
import { forwardRef } from 'react';

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ children, variant = 'default', size = 'md', className, uppercase = false, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded font-medium',
          badgeVariants[variant],
          badgeSizes[size],
          uppercase && 'uppercase',
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
