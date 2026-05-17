import { isFieldVisible } from '@/modules/form/utils';
import type { FormFieldSchema, FormValues } from '../types';

export function resolveVisibleFields(
  fields: FormFieldSchema[],
  values: FormValues
): FormFieldSchema[] {
  return fields.filter((field) => isFieldVisible(values, field.when));
}
