import { useCallback } from 'react';
import { useFormActionsContext } from '../runtime/useFormContext';

export function useFieldRegistration(fieldName: string) {
  const { registerField } = useFormActionsContext();

  return useCallback(
    (element: HTMLElement | null) => {
      registerField(fieldName, element);
    },
    [fieldName, registerField]
  );
}
