import type { FormErrors } from '../model/types';

export function hasErrors(errors: FormErrors): boolean {
  return Object.values(errors).some((messages) => messages.length > 0);
}
