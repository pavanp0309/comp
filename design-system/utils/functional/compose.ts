import { type MutableRefObject, type Ref, useCallback, useEffect, useRef } from 'react';

/**
 * Compose multiple refs into a single ref callback
 *
 * Useful when you need to forward a ref while also using it internally.
 * React 19 compatible implementation.
 *
 * @example
 * ```typescript
 * const internalRef = useRef<HTMLDivElement>(null);
 * const forwardedRef = props.ref;
 *
 * <div ref={composeRefs(internalRef, forwardedRef)} />
 * ```
 */
export function composeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (node: T | null) => {
    refs.forEach((ref) => {
      if (!ref) return;

      if (typeof ref === 'function') {
        ref(node);
      } else if (ref != null) {
        (ref as MutableRefObject<T | null>).current = node;
      }
    });
  };
}

/**
 * Compose multiple event handlers into a single handler
 *
 * Executes handlers in order, stopping if event.defaultPrevented is true.
 * React 19 compatible - uses proper SyntheticEvent types.
 *
 * @example
 * ```typescript
 * <button
 *   onClick={composeEventHandlers(
 *     handleInternalClick,
 *     props.onClick,
 *     analytics.trackClick
 *   )}
 * />
 * ```
 */
export function composeEventHandlers<E extends Event | import('react').SyntheticEvent>(
  ...handlers: Array<((event: E) => void) | undefined>
) {
  return (event: E) => {
    handlers.forEach((handler) => {
      if (handler && !('defaultPrevented' in event ? event.defaultPrevented : false)) {
        handler(event);
      }
    });
  };
}

/**
 * Create a stable callback reference that doesn't change between renders
 *
 * Prevents unnecessary re-renders when passing callbacks to child components.
 * React 19 compatible - uses proper hook patterns.
 *
 * @example
 * ```typescript
 * const handleChange = useStableCallback((value: string) => {
 *   props.onChange?.(value);
 * });
 * ```
 */
// biome-ignore lint/suspicious/noExplicitAny: generic constraint requires any to accept all callable types
export function useStableCallback<T extends (...args: any[]) => any>(callback: T): T {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return useCallback(((...args) => callbackRef.current(...args)) as T, []);
}
