import { useCallback, useRef } from 'react';
import {
  DEFAULT_VALIDATION_MODE,
  hasErrors,
  isFieldVisible,
  schemaToInitialValues,
} from '@/modules/form/utils';
import type { FormCallbacks, FormErrors, FormSchema, FormValues } from '../types';
import { validateField, validateForm } from '../validation';
import { FormStore } from './FormStore';

export interface FormRuntimeOptions extends FormCallbacks {
  schema: FormSchema;
  initialValues?: Partial<FormValues>;
}

export interface FormRuntimeState {
  schema: FormSchema;
  store: FormStore;
  setValue: (fieldName: string, value: unknown) => void;
  setTouched: (fieldName: string, touched?: boolean) => void;
  validateField: (fieldName: string) => string[];
  validateForm: () => FormErrors;
  registerField: (fieldName: string, element: HTMLElement | null) => void;
  handleSubmit: (event?: { preventDefault?: () => void }) => Promise<void>;
  reset: () => void;
}

function clearFieldError(fieldName: string, prev: FormErrors): FormErrors {
  if (!(fieldName in prev)) return prev;
  const { [fieldName]: _, ...rest } = prev;
  return rest;
}

// After a failed submit, move keyboard focus to the first invalid field in the
// schema order. This makes the error state easier to recover from.
function focusFirstError(
  schema: FormSchema,
  errors: FormErrors,
  fieldElements: Map<string, HTMLElement | null>
) {
  for (const field of schema.fields) {
    if (!errors[field.name]?.length) continue;
    fieldElements.get(field.name)?.focus();
    return;
  }
}

export function useFormRuntime({
  schema,
  initialValues,
  onSubmit,
  onValidationError,
}: FormRuntimeOptions): FormRuntimeState {
  const validationMode = schema.validationMode ?? DEFAULT_VALIDATION_MODE;

  // Field components register their DOM node here so submit validation can focus
  // the first invalid field without the renderer needing to know submit details.
  const fieldElementsRef = useRef<Map<string, HTMLElement | null>>(new Map());

  // Create the form store once per mounted form. The store survives React
  // re-renders, so typing into a field does not reset values back to defaults.
  const storeRef = useRef<FormStore | null>(null);
  if (storeRef.current === null) {
    storeRef.current = new FormStore({
      values: schemaToInitialValues(schema, initialValues),
      errors: {},
      touched: {},
      isSubmitting: false,
    });
  }
  const store = storeRef.current;

  // Field-level validationMode, the form-level mode is the fallback.
  const getFieldValidationMode = useCallback(
    (fieldName: string) => {
      const field = schema.fields.find((f) => f.name === fieldName);
      return field?.validationMode ?? validationMode;
    },
    [schema.fields, validationMode]
  );

  const validateSingleField = useCallback(
    (fieldName: string): string[] => {
      const { values, errors } = store.getState();
      const field = schema.fields.find((f) => f.name === fieldName);

      // Hidden or unknown fields should not keep stale errors. This matters for
      // conditional fields that become invisible after the user changes another value.
      if (!field || !isFieldVisible(values, field.when)) {
        const next = clearFieldError(fieldName, errors);
        if (next !== errors) store.setState({ errors: next });
        return [];
      }

      const fieldErrors = validateField(field, values[fieldName], values);
      const next =
        fieldErrors.length === 0
          ? clearFieldError(fieldName, errors)
          : { ...errors, [fieldName]: fieldErrors };
      if (next !== errors) store.setState({ errors: next });
      return fieldErrors;
    },
    [schema.fields, store]
  );

  const validateAllFields = useCallback((): FormErrors => {
    const { values } = store.getState();

    // Full-form validation only considers currently visible fields, matching the
    // submit payload behavior below.
    const visibleFields = schema.fields.filter((f) => isFieldVisible(values, f.when));
    const nextErrors = validateForm({ ...schema, fields: visibleFields }, values);
    store.setState({ errors: nextErrors });
    return nextErrors;
  }, [schema, store]);

  const setValue = useCallback(
    (fieldName: string, value: unknown) => {
      const { values } = store.getState();
      store.setState({ values: { ...values, [fieldName]: value } });

      // Field-level validationMode overrides the form-level default. In onChange
      // mode, the store update is synchronous, so validation reads the fresh value.
      if (getFieldValidationMode(fieldName) === 'onChange') {
        validateSingleField(fieldName);
      }
    },
    [getFieldValidationMode, validateSingleField, store]
  );

  const setFieldTouched = useCallback(
    (fieldName: string, isTouched = true) => {
      const { touched } = store.getState();
      store.setState({ touched: { ...touched, [fieldName]: isTouched } });

      // Field-level validationMode overrides the form-level default. In onBlur
      // mode, fields validate when the control reports it was touched.
      if (getFieldValidationMode(fieldName) === 'onBlur') {
        validateSingleField(fieldName);
      }
    },
    [getFieldValidationMode, validateSingleField, store]
  );

  const registerField = useCallback((fieldName: string, element: HTMLElement | null) => {
    fieldElementsRef.current.set(fieldName, element);
  }, []);

  const handleSubmit = useCallback(
    async (event?: { preventDefault?: () => void }) => {
      event?.preventDefault?.();
      store.setState({ isSubmitting: true });

      try {
        // Submit always performs a full validation pass, regardless of the
        // configured per-field validation mode.
        const nextErrors = validateAllFields();
        if (hasErrors(nextErrors)) {
          onValidationError?.(nextErrors);
          focusFirstError(schema, nextErrors, fieldElementsRef.current);
          return;
        }

        const { values } = store.getState();
        const visibleFields = schema.fields.filter((f) => isFieldVisible(values, f.when));

        // Do not submit values for fields that are currently hidden by `when`
        // conditions, even if those values still exist in the store.
        const prunedValues = Object.fromEntries(
          visibleFields.map((field) => [field.name, values[field.name]])
        );

        await onSubmit(prunedValues);
      } finally {
        store.setState({ isSubmitting: false });
      }
    },
    [onSubmit, onValidationError, schema, validateAllFields, store]
  );

  const reset = useCallback(() => {
    // Reset returns values to schema defaults plus incoming initialValues, and
    // clears user interaction/error state.
    store.setState({
      values: schemaToInitialValues(schema, initialValues),
      errors: {},
      touched: {},
    });
  }, [schema, initialValues, store]);

  return {
    schema,
    store,
    setValue,
    setTouched: setFieldTouched,
    validateField: validateSingleField,
    validateForm: validateAllFields,
    registerField,
    handleSubmit,
    reset,
  };
}
