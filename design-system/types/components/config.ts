/**
 * Component Configuration Type Utility
 *
 * Enforces consistent config structure across all design system components.
 * All components follow the pattern: features, layout, behavior
 *
 * @template TFeatures - Feature flags and feature-specific options
 * @template TLayout - Visual layout and styling configuration
 * @template TBehavior - Behavioral configuration (persistence, callbacks)
 *
 * @example
 * ```typescript
 * export type DataTableConfig = ComponentConfig<
 *   { sorting?: boolean; filtering?: boolean; },
 *   { density?: 'compact' | 'comfortable'; },
 *   { loading?: boolean; }
 * >;
 * ```
 */
export type ComponentConfig<
  TFeatures extends Record<string, unknown> = Record<string, never>,
  TLayout extends Record<string, unknown> = Record<string, never>,
  TBehavior extends Record<string, unknown> = Record<string, never>,
> = {
  features?: TFeatures;
  layout?: TLayout;
  behavior?: TBehavior;
};

export type ConfigSchema = {
  features?: Record<string, (value: unknown) => boolean>;
  layout?: Record<string, (value: unknown) => boolean>;
  behavior?: Record<string, (value: unknown) => boolean>;
};

export type ValidationResult = { valid: true } | { valid: false; errors: string[] };
