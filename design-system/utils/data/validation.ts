import type { ComponentConfig, ConfigSchema, ValidationResult } from '@/types/components/config';

// Performance: Use Set for O(1) lookup instead of O(n) Array.includes()
const ALLOWED_CONFIG_KEYS = new Set(['features', 'layout', 'behavior']);

/**
 * Validate component configuration in development mode
 *
 * Ensures config follows the ComponentConfig pattern and validates values
 * against provided schema. Only runs in development to avoid production overhead.
 *
 * @param config - Component configuration to validate
 * @param schema - Validation schema for config values
 * @param componentName - Name of component for error messages
 * @returns Validation result with errors if invalid
 */
// biome-ignore lint/suspicious/noExplicitAny: generic utility — ComponentConfig type params are intentionally unconstrained
export function validateConfig<T extends ComponentConfig<any, any, any>>(
  config: T,
  schema: ConfigSchema,
  componentName: string
): ValidationResult {
  // Skip validation in production for performance
  // Using typeof check to avoid Node.js dependency
  if (typeof process !== 'undefined' && process.env?.NODE_ENV !== 'development') {
    return { valid: true };
  }

  const errors: string[] = [];

  // Performance: Use Set for O(1) lookup
  const configKeys = Object.keys(config);
  const invalidKeys = configKeys.filter((k) => !ALLOWED_CONFIG_KEYS.has(k));

  if (invalidKeys.length > 0) {
    errors.push(
      `[${componentName}] Invalid config keys: ${invalidKeys.join(', ')}. ` +
        `Only 'features', 'layout', and 'behavior' are allowed.`
    );
  }

  if (config.features && schema.features) {
    Object.entries(config.features).forEach(([key, value]) => {
      const validator = schema.features?.[key];
      if (validator && !validator(value)) {
        errors.push(
          `[${componentName}] Invalid value for features.${key}: ${JSON.stringify(value)}`
        );
      }
    });
  }

  if (config.layout && schema.layout) {
    Object.entries(config.layout).forEach(([key, value]) => {
      const validator = schema.layout?.[key];
      if (validator && !validator(value)) {
        errors.push(`[${componentName}] Invalid value for layout.${key}: ${JSON.stringify(value)}`);
      }
    });
  }

  if (config.behavior && schema.behavior) {
    Object.entries(config.behavior).forEach(([key, value]) => {
      const validator = schema.behavior?.[key];
      if (validator && !validator(value)) {
        errors.push(
          `[${componentName}] Invalid value for behavior.${key}: ${JSON.stringify(value)}`
        );
      }
    });
  }

  if (errors.length > 0) {
    console.error('Config Validation Errors:', errors);
    return { valid: false, errors };
  }

  return { valid: true };
}

/**
 * Helper validators for common patterns
 */
export const validators = {
  isBoolean: (value: unknown): boolean => typeof value === 'boolean',
  isString: (value: unknown): boolean => typeof value === 'string',
  isNumber: (value: unknown): boolean => typeof value === 'number',
  isObject: (value: unknown): boolean => typeof value === 'object' && value !== null,
  // Performance: Use Set for O(1) lookup instead of O(n) Array.includes()
  isOneOf: <T>(options: T[]) => {
    const optionSet = new Set(options);
    return (value: unknown): boolean => optionSet.has(value as T);
  },
  isBooleanOrObject: (value: unknown): boolean =>
    typeof value === 'boolean' || (typeof value === 'object' && value !== null),
};
