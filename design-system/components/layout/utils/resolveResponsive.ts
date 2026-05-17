import type { Breakpoint, ResponsiveValue } from '../types';

const BREAKPOINT_WIDTHS: Record<Breakpoint, number> = {
  base: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

/**
 * Resolves a ResponsiveValue<T> to a concrete value at the given viewport width.
 * Used at runtime (e.g. hook-based layout calculations).
 */
export function resolveResponsiveValue<T>(
  value: ResponsiveValue<T> | undefined,
  viewportWidth: number,
  fallback: T
): T {
  if (value === undefined) return fallback;
  if (typeof value !== 'object' || value === null) return value as T;

  const responsive = value as Partial<Record<Breakpoint, T>>;

  const orderedBreakpoints: Breakpoint[] = ['2xl', 'xl', 'lg', 'md', 'sm', 'base'];
  for (const bp of orderedBreakpoints) {
    if (viewportWidth >= BREAKPOINT_WIDTHS[bp] && responsive[bp] !== undefined) {
      return responsive[bp] as T;
    }
  }

  return fallback;
}
