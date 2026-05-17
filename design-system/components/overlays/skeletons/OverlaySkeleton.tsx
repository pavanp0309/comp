import { memo } from 'react';
import { cn } from '@/utils';

export interface DialogSkeletonConfig {
  /** Dialog size variant (default: 'md') */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Whether to show header skeleton (default: true) */
  showHeader?: boolean;
  /** Whether to show footer skeleton (default: true) */
  showFooter?: boolean;
  /** Number of content lines to display (default: 3) */
  contentLines?: number;
  /** Animation style for skeleton (default: 'pulse') */
  animation?: 'pulse' | 'shimmer' | 'none';
}

export interface DialogSkeletonProps extends DialogSkeletonConfig {
  /** Additional CSS classes */
  className?: string;
  /** Accessible label for screen readers */
  'aria-label'?: string;
}

export interface PopoverSkeletonConfig {
  /** Popover width variant (default: 'md') */
  width?: 'sm' | 'md' | 'lg';
  /** Number of content lines to display (default: 2) */
  contentLines?: number;
  /** Animation style for skeleton (default: 'pulse') */
  animation?: 'pulse' | 'shimmer' | 'none';
}

export interface PopoverSkeletonProps extends PopoverSkeletonConfig {
  /** Additional CSS classes */
  className?: string;
  /** Accessible label for screen readers */
  'aria-label'?: string;
}

const DIALOG_SIZE_CLASSES: Record<NonNullable<DialogSkeletonConfig['size']>, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
};

const POPOVER_WIDTH_CLASSES: Record<NonNullable<PopoverSkeletonConfig['width']>, string> = {
  sm: 'w-48',
  md: 'w-64',
  lg: 'w-80',
};

const ANIMATION_CLASSES: Record<NonNullable<DialogSkeletonConfig['animation']>, string> = {
  pulse: 'animate-pulse',
  shimmer: 'animate-shimmer bg-gradient-to-r from-muted via-dim to-muted bg-[length:200%_100%]',
  none: '',
};

const SkeletonBox = memo(function SkeletonBox({
  className,
  animation = 'pulse',
}: {
  className?: string;
  animation?: DialogSkeletonConfig['animation'];
}) {
  return (
    <div
      className={cn('bg-muted rounded', ANIMATION_CLASSES[animation], className)}
      aria-hidden="true"
    />
  );
});

/**
 * DialogSkeleton - Loading placeholder for Dialog component
 *
 * Renders a skeleton UI that mimics the Dialog structure while the actual
 * component is being lazy-loaded.
 *
 * @example Basic usage with Suspense
 * ```tsx
 * import { LazyDialog, DialogSkeleton } from '@d4ai/x1compoenents/overlays';
 *
 * <Suspense fallback={<DialogSkeleton />}>
 *   <LazyDialog isOpen={isOpen} onOpenChange={setIsOpen}>
 *     <DialogContent />
 *   </LazyDialog>
 * </Suspense>
 * ```
 *
 * @example Customized skeleton
 * ```tsx
 * <DialogSkeleton
 *   size="lg"
 *   contentLines={5}
 *   showFooter={true}
 *   animation="shimmer"
 * />
 * ```
 */
export const DialogSkeleton = memo(function DialogSkeleton({
  size = 'md',
  showHeader = true,
  showFooter = true,
  contentLines = 3,
  animation = 'pulse',
  className,
  'aria-label': ariaLabel = 'Loading dialog',
}: DialogSkeletonProps) {
  const lineWidths = ['w-full', 'w-4/5', 'w-3/4', 'w-5/6', 'w-2/3'];

  return (
    <output
      className={cn(
        'dialog-skeleton',
        'fixed inset-0 z-50 flex items-center justify-center',
        'bg-overlay backdrop-blur-sm',
        className
      )}
      aria-label={ariaLabel}
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only">Loading dialog content, please wait...</span>

      <div
        className={cn(
          'w-full mx-4',
          DIALOG_SIZE_CLASSES[size],
          'bg-card rounded-lg border border-border shadow-xl'
        )}
      >
        {showHeader && (
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <SkeletonBox className="h-5 w-32" animation={animation} />
            <SkeletonBox className="h-6 w-6 rounded-md" animation={animation} />
          </div>
        )}

        <div className="px-6 py-4 space-y-3">
          {Array.from({ length: contentLines }).map((_, index) => (
            <SkeletonBox
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton lines are positional with no identity
              key={index}
              className={cn('h-4', lineWidths[index % lineWidths.length])}
              animation={animation}
            />
          ))}
        </div>

        {showFooter && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border">
            <SkeletonBox className="h-9 w-20 rounded-md" animation={animation} />
            <SkeletonBox className="h-9 w-20 rounded-md" animation={animation} />
          </div>
        )}
      </div>
    </output>
  );
});

DialogSkeleton.displayName = 'DialogSkeleton';

/**
 * PopoverSkeleton - Loading placeholder for Popover component
 *
 * Renders a skeleton UI that mimics the Popover structure while the actual
 * component is being lazy-loaded.
 *
 * @example Basic usage with Suspense
 * ```tsx
 * import { LazyPopover, PopoverSkeleton } from '@d4ai/x1compoenents/overlays';
 *
 * <Suspense fallback={<PopoverSkeleton />}>
 *   <LazyPopover trigger={<Button>Menu</Button>}>
 *     <PopoverContent />
 *   </LazyPopover>
 * </Suspense>
 * ```
 */
export const PopoverSkeleton = memo(function PopoverSkeleton({
  width = 'md',
  contentLines = 2,
  animation = 'pulse',
  className,
  'aria-label': ariaLabel = 'Loading popover',
}: PopoverSkeletonProps) {
  const lineWidths = ['w-full', 'w-4/5', 'w-3/4'];

  return (
    <output
      className={cn(
        'popover-skeleton',
        POPOVER_WIDTH_CLASSES[width],
        'bg-card rounded-lg border border-border shadow-lg p-3',
        className
      )}
      aria-label={ariaLabel}
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only">Loading popover content, please wait...</span>

      <div className="space-y-2">
        {Array.from({ length: contentLines }).map((_, index) => (
          <SkeletonBox
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton lines are positional with no identity
            key={index}
            className={cn('h-4', lineWidths[index % lineWidths.length])}
            animation={animation}
          />
        ))}
      </div>
    </output>
  );
});

PopoverSkeleton.displayName = 'PopoverSkeleton';

export default {
  DialogSkeleton,
  PopoverSkeleton,
};
