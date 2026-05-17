import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/core';

/**
 * FallbackProps - Industry standard interface matching react-error-boundary
 */
export interface FallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

export interface ErrorFallbackProps extends Partial<FallbackProps> {
  title?: string;
  message?: string;
}

/**
 * ErrorFallback
 *
 * Reusable error UI component that matches the react-error-boundary FallbackProps interface.
 * Can be used standalone or as FallbackComponent in ComponentErrorBoundary.
 *
 * @example As FallbackComponent
 * ```tsx
 * <ComponentErrorBoundary FallbackComponent={ErrorFallback}>
 *   <MyComponent />
 * </ComponentErrorBoundary>
 * ```
 *
 * @example With custom title
 * ```tsx
 * <ComponentErrorBoundary
 *   FallbackComponent={(props) => (
 *     <ErrorFallback {...props} title="Failed to load filters" />
 *   )}
 * >
 *   <FilterManager />
 * </ComponentErrorBoundary>
 * ```
 */
export function ErrorFallback({
  error,
  resetErrorBoundary,
  title = 'Something went wrong',
  message,
}: ErrorFallbackProps) {
  const displayMessage =
    message || error?.message || 'An unexpected error occurred. Please try again.';

  return (
    <div className="flex items-center justify-center min-h-[200px] p-8">
      <div className="max-w-md text-center">
        <AlertTriangle className="w-12 h-12 mx-auto text-error mb-4" />
        <h3 className="text-lg font-semibold text-default mb-2">{title}</h3>
        <p className="text-subtle text-sm mb-4">{displayMessage}</p>
        {resetErrorBoundary && (
          <Button variant="primary" size="sm" onPress={resetErrorBoundary}>
            Try again
          </Button>
        )}
      </div>
    </div>
  );
}
