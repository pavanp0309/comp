import { createContext, useContext } from 'react';
import type { FormStore } from './FormStore';
import type { FormRuntimeState } from './useFormRuntime';

export const FormStoreContext = createContext<FormStore | null>(null);

export function useFormStoreContext(): FormStore {
  const ctx = useContext(FormStoreContext);
  if (!ctx) throw new Error('useFormStoreContext must be used inside FormRuntimeProvider');
  return ctx;
}

export interface FormMetaContextValue {
  schema: FormRuntimeState['schema'];
  readOnly: boolean;
}

export const FormMetaContext = createContext<FormMetaContextValue | null>(null);

export function useFormMetaContext(): FormMetaContextValue {
  const ctx = useContext(FormMetaContext);
  if (!ctx) throw new Error('useFormMetaContext must be used inside FormRuntimeProvider');
  return ctx;
}

export interface FormActionsContextValue {
  setValue: FormRuntimeState['setValue'];
  setTouched: FormRuntimeState['setTouched'];
  validateField: FormRuntimeState['validateField'];
  validateForm: FormRuntimeState['validateForm'];
  registerField: FormRuntimeState['registerField'];
  handleSubmit: FormRuntimeState['handleSubmit'];
  reset: FormRuntimeState['reset'];
}

export const FormActionsContext = createContext<FormActionsContextValue | null>(null);

export function useFormActionsContext(): FormActionsContextValue {
  const ctx = useContext(FormActionsContext);
  if (!ctx) throw new Error('useFormActionsContext must be used inside FormRuntimeProvider');
  return ctx;
}
