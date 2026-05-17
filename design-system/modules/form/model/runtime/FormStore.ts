import type { FormErrors, FormTouched, FormValues } from '../types';

export interface FormStoreState {
  values: FormValues;
  errors: FormErrors;
  touched: FormTouched;
  isSubmitting: boolean;
}

export class FormStore {
  private state: FormStoreState;
  private listeners = new Set<() => void>();

  constructor(initialState: FormStoreState) {
    this.state = initialState;
  }

  getState = (): FormStoreState => {
    return this.state;
  };

  setState = (patch: Partial<FormStoreState>): void => {
    this.state = { ...this.state, ...patch };
    for (const fn of this.listeners) fn();
  };

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };
}
