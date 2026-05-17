import { runtimeValidators } from './runtimeValidators';
import type { SerializableValidationRule, ValidationRuleInput, ZodLikeSchema } from './types';

type RuntimeValidationRule = ((value: unknown) => string | null) | ZodLikeSchema;
const EMPTY_NORMALIZED_RULES: RuntimeValidationRule[] = [];

// Performance: Cache compiled RegExp patterns to avoid recompilation
const patternCache = new Map<string, RegExp>();

function getCachedRegExp(pattern: string, flags?: string): RegExp {
  const key = `${pattern}::${flags ?? ''}`;
  const cached = patternCache.get(key);
  if (cached) {
    return cached;
  }
  const regex = new RegExp(pattern, flags);
  patternCache.set(key, regex);
  return regex;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isZodLikeSchema(value: unknown): value is ZodLikeSchema {
  return isRecord(value) && 'safeParse' in value && typeof value.safeParse === 'function';
}

function isSerializableValidationRule(value: unknown): value is SerializableValidationRule {
  if (!isRecord(value) || typeof value.kind !== 'string') {
    return false;
  }

  switch (value.kind) {
    case 'required':
    case 'email':
    case 'url':
    case 'integer':
    case 'positive':
    case 'isNumber':
      return true;
    case 'min':
    case 'max':
      return typeof value.value === 'number';
    case 'pattern':
      return typeof value.value === 'string';
    case 'oneOf':
      return Array.isArray(value.value);
    case 'range':
      return typeof value.min === 'number' && typeof value.max === 'number';
    default:
      return false;
  }
}

function fromSerializableRule(
  descriptor: SerializableValidationRule,
  fieldLabel?: string
): RuntimeValidationRule[] {
  switch (descriptor.kind) {
    case 'required':
      return [
        runtimeValidators.required(
          descriptor.message ?? (fieldLabel ? `${fieldLabel} is required` : undefined)
        ),
      ];
    case 'min':
      return [runtimeValidators.min(descriptor.value, descriptor.message)];
    case 'max':
      return [runtimeValidators.max(descriptor.value, descriptor.message)];
    case 'email':
      return [runtimeValidators.email(descriptor.message)];
    case 'url':
      return [runtimeValidators.url(descriptor.message)];
    case 'pattern':
      try {
        // Performance: Use cached RegExp to avoid recompilation
        return [
          runtimeValidators.pattern(
            getCachedRegExp(descriptor.value, descriptor.flags),
            descriptor.message
          ),
        ];
      } catch (error) {
        // Log invalid patterns in development
        if (process.env.NODE_ENV === 'development') {
          console.warn(`Invalid regex pattern: ${descriptor.value}`, error);
        }
        return [];
      }
    case 'oneOf':
      return [runtimeValidators.oneOf(descriptor.value, descriptor.message)];
    case 'integer':
      return [runtimeValidators.integer(descriptor.message)];
    case 'positive':
      return [runtimeValidators.positive(descriptor.message)];
    case 'range':
      return [runtimeValidators.range(descriptor.min, descriptor.max, descriptor.message)];
    case 'isNumber':
      return [runtimeValidators.isNumber(descriptor.message)];
    default:
      return [];
  }
}

function flattenValidationRules(
  input: unknown,
  output: RuntimeValidationRule[],
  fieldLabel?: string
): void {
  if (!input) {
    return;
  }

  if (Array.isArray(input)) {
    for (const item of input) {
      flattenValidationRules(item, output, fieldLabel);
    }
    return;
  }

  if (isZodLikeSchema(input)) {
    output.push(input);
    return;
  }

  if (isSerializableValidationRule(input)) {
    output.push(...fromSerializableRule(input, fieldLabel));
  }
}

/**
 * Converts supported validation input shapes into executable runtime rules.
 * Pass `fieldLabel` to generate label-aware default messages (e.g. "Email is required").
 */
export function normalizeValidationRules(
  input: ValidationRuleInput | undefined,
  fieldLabel?: string
): RuntimeValidationRule[] {
  if (!input) {
    return EMPTY_NORMALIZED_RULES;
  }

  const normalized: RuntimeValidationRule[] = [];
  flattenValidationRules(input, normalized, fieldLabel);
  return normalized;
}
