import type { FormSchema, FormValues } from '../model/types';

export function schemaToInitialValues(
  schema: FormSchema,
  incomingValues?: Partial<FormValues>
): FormValues {
  const baseValues: FormValues = {};

  for (const field of schema.fields) {
    if (field.defaultValue !== undefined) {
      baseValues[field.name] = field.defaultValue;
      continue;
    }

    if (field.type === 'checkbox' || field.type === 'switch') {
      baseValues[field.name] = false;
    } else {
      baseValues[field.name] = '';
    }
  }

  return {
    ...baseValues,
    ...incomingValues,
  };
}
