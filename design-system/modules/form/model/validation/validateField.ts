import type { FormFieldSchema, FormValues } from '../types';
import { normalizeFieldRules } from './normalizeFieldRules';

function getSchemaErrorMessage(schemaResult: unknown): string {
  if (typeof schemaResult !== 'object' || schemaResult === null) {
    return 'Invalid value';
  }

  if ('error' in schemaResult && schemaResult.error) {
    const errorValue = (schemaResult as { error?: unknown }).error;
    if (typeof errorValue === 'object' && errorValue !== null && 'message' in errorValue) {
      const message = (errorValue as { message?: unknown }).message;
      if (typeof message === 'string' && message.length > 0) {
        return message;
      }
    }
  }

  return 'Invalid value';
}

export function validateField(
  field: FormFieldSchema,
  value: unknown,
  _allValues: FormValues // reserved for future cross-field rules (e.g. confirm password)
): string[] {
  const rules = normalizeFieldRules(field);
  if (rules.length === 0) {
    return [];
  }

  const errors: string[] = [];

  for (const rule of rules) {
    if (typeof rule === 'function') {
      const result = rule(value);
      if (result) {
        errors.push(result);
      }
      continue;
    }

    const parsed = rule.safeParse(value);
    if (!parsed.success) {
      errors.push(getSchemaErrorMessage(parsed));
    }
  }

  return errors;
}
