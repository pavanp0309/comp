import { isFieldVisible } from '@/modules/form/utils';
import type { FormErrors, FormSchema, FormValues } from '../types';
import { validateField } from './validateField';

export function validateForm(schema: FormSchema, values: FormValues): FormErrors {
  const errors: FormErrors = {};

  for (const field of schema.fields) {
    if (!isFieldVisible(values, field.when)) {
      continue;
    }

    const fieldErrors = validateField(field, values[field.name], values);
    if (fieldErrors.length > 0) {
      errors[field.name] = fieldErrors;
    }
  }

  return errors;
}
