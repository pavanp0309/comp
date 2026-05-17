import { normalizeValidationRules } from '@/utils/validation';
import type { FormFieldSchema } from '../types';

export function normalizeFieldRules(field: FormFieldSchema) {
  return normalizeValidationRules(field.validation, field.label);
}
