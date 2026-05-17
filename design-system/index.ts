/**
 * X1 Design System
 *
 * Main entry point - exports everything for convenience.
 * For better tree-shaking, use category imports instead:
 *
 * @example Category imports (recommended)
 * ```tsx
 * import { Button } from '@d4ai/x1compoenents/core';
 * import { Checkbox, Form } from '@d4ai/x1compoenents/form';
 * import { Dialog, Popover } from '@d4ai/x1compoenents/overlays';
 * import { Badge } from '@d4ai/x1compoenents/core';
 * import { DataTable } from '@d4ai/x1compoenents/data-table';
 * import { cn } from '@d4ai/x1compoenents/utils';
 * ```
 */

// Core / Foundation
export * from './components/core';

export * from './components/data-display';
export * from './components/date-time';
export * from './components/disclosure';
export * from './components/feedback-status';
export * from './components/layout';
export * from './components/media';
export * from './components/navigation';
export * from './components/overlays';
export * from './components/sliders-pickers';
export * from './constants';
export * from './hooks';
export type { SerializableValidationRule, ValidationRuleInput } from './modules/data-table';
export * from './modules/data-table';
export * from './modules/form';
export * from './utils';
