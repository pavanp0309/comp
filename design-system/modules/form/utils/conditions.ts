import type { FormCondition, FormValues } from '../model/types';

export function isFieldVisible(values: FormValues, condition?: FormCondition): boolean {
  if (!condition) {
    return true;
  }

  const sourceValue = values[condition.field];

  if (condition.equals !== undefined) {
    return sourceValue === condition.equals;
  }

  if (condition.notEquals !== undefined) {
    return sourceValue !== condition.notEquals;
  }

  if (condition.in) {
    return condition.in.includes(sourceValue);
  }

  if (condition.notIn) {
    return !condition.notIn.includes(sourceValue);
  }

  return true;
}
