import { useMemo, useSyncExternalStore } from 'react';
import { useFormActionsContext, useFormStoreContext } from '../runtime/useFormContext';

const EMPTY_ERRORS: string[] = [];

export function useFieldState(fieldName: string) {
  const store = useFormStoreContext();
  const { setValue, setTouched } = useFormActionsContext();

  const value = useSyncExternalStore(
    store.subscribe,
    () => store.getState().values[fieldName],
    () => undefined
  );

  const errors = useSyncExternalStore(
    store.subscribe,
    () => store.getState().errors[fieldName] ?? EMPTY_ERRORS,
    () => EMPTY_ERRORS
  );

  const touched = useSyncExternalStore(
    store.subscribe,
    () => Boolean(store.getState().touched[fieldName]),
    () => false
  );

  return useMemo(
    () => ({
      value,
      errors,
      touched,
      setValue: (nextValue: unknown) => setValue(fieldName, nextValue),
      setTouched: (nextTouched = true) => setTouched(fieldName, nextTouched),
    }),
    [value, errors, touched, fieldName, setValue, setTouched]
  );
}
