import { type ReactNode, useMemo } from 'react';
import { FormActionsContext, FormMetaContext, FormStoreContext } from './useFormContext';
import type { FormRuntimeState } from './useFormRuntime';

interface FormRuntimeProviderProps {
  value: FormRuntimeState;
  readOnly?: boolean;
  children: ReactNode;
}

export function FormRuntimeProvider({
  value,
  readOnly = false,
  children,
}: FormRuntimeProviderProps) {
  const metaCtx = useMemo(() => ({ schema: value.schema, readOnly }), [value.schema, readOnly]);

  const actionsCtx = useMemo(
    () => ({
      setValue: value.setValue,
      setTouched: value.setTouched,
      validateField: value.validateField,
      validateForm: value.validateForm,
      registerField: value.registerField,
      handleSubmit: value.handleSubmit,
      reset: value.reset,
    }),
    [
      value.setValue,
      value.setTouched,
      value.validateField,
      value.validateForm,
      value.registerField,
      value.handleSubmit,
      value.reset,
    ]
  );

  return (
    <FormStoreContext.Provider value={value.store}>
      <FormMetaContext.Provider value={metaCtx}>
        <FormActionsContext.Provider value={actionsCtx}>{children}</FormActionsContext.Provider>
      </FormMetaContext.Provider>
    </FormStoreContext.Provider>
  );
}
