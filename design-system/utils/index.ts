/**
 * Design System Utilities
 *
 * Organized utilities for DOM, data, formatting, functional programming, and UI
 *
 * @example
 * ```ts
 * // All imports still work the same way!
 * import { cn, toast, formatDate } from '@d4ai/x1compoenents/utils';
 *
 * // OR import by category for better tree-shaking
 * import { cn } from '@d4ai/x1compoenents/utils/dom';
 * import { formatDate } from '@d4ai/x1compoenents/utils/format';
 * ```
 */

// ============================================================================
// DOM & Styling
// ============================================================================
export * from './dom';
// ============================================================================
// Formatting
// ============================================================================
export * from './format';
// ============================================================================
// Functional Programming
// ============================================================================
export * from './functional';
// ============================================================================
// Validation (Transport-safe descriptors + zod-like support)
// ============================================================================
export * from './validation';
