import type { FormErrors, FormValues } from './state';

export type FormSubmitHandler = (values: FormValues) => Promise<void> | void;
export type FormValidationErrorHandler = (errors: FormErrors) => void;

export interface FormCallbacks {
  onSubmit: FormSubmitHandler;
  onValidationError?: FormValidationErrorHandler;
}
