/**
 * Overlays - Floating UI components (Dialog, Popover, Tooltip, etc.)
 *
 * @module @d4ai/x1compoenents/overlays
 *
 * @example Basic usage
 * ```tsx
 * import { Dialog, Popover } from '@d4ai/x1compoenents/overlays';
 *
 * <Dialog isOpen={isOpen} onOpenChange={setIsOpen} title="Settings">
 *   <Content />
 * </Dialog>
 * ```
 *
 * @example Lazy loading (consumer handles React.lazy)
 * ```tsx
 * import { DialogSkeleton } from '@d4ai/x1compoenents/overlays';
 *
 * const LazyDialog = React.lazy(() =>
 *   import('@d4ai/x1compoenents/overlays').then(m => ({ default: m.Dialog }))
 * );
 *
 * <Suspense fallback={<DialogSkeleton />}>
 *   <LazyDialog isOpen={isOpen} onOpenChange={setIsOpen}>
 *     <Content />
 *   </LazyDialog>
 * </Suspense>
 * ```
 */

// ============================================================================
// MAIN COMPONENTS
// ============================================================================

export * from './Dialog';
export * from './Popover';
export * from './Tooltip';

// ============================================================================
// SKELETON COMPONENTS (Loading States)
// ============================================================================

export {
  DialogSkeleton,
  type DialogSkeletonConfig,
  type DialogSkeletonProps,
  PopoverSkeleton,
  type PopoverSkeletonConfig,
  type PopoverSkeletonProps,
} from './skeletons';
