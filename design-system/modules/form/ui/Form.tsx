import type { ReactNode, SyntheticEvent } from 'react';
import { useMemo, useState } from 'react';
import { Form as AriaForm } from 'react-aria-components';
import { FormRuntimeProvider } from '../model/runtime/FormRuntimeProvider';
import { useFormRuntime } from '../model/runtime/useFormRuntime';
import type { FormErrors, FormSchema, FormValues } from '../model/types';
import { FormActions } from './actions/FormActions';
import { FormErrorSummary } from './errors/FormErrorSummary';
import { FormRenderer } from './FormRenderer';

export interface FormProps {
  schema: FormSchema;
  initialValues?: Partial<FormValues>;
  onSubmit: (values: FormValues) => Promise<void> | void;
  onValidationError?: (errors: FormErrors) => void;
  className?: string;
  onCancel?: () => void;
  cancelLabel?: string;
  onReset?: (() => void) | 'auto';
  resetLabel?: string;
  readOnly?: boolean;
  children?: ReactNode;
}

export function Form({
  schema,
  initialValues,
  onSubmit,
  onValidationError,
  className,
  onCancel,
  cancelLabel,
  onReset,
  resetLabel,
  readOnly = false,
  children,
}: FormProps) {
  const runtime = useFormRuntime({ schema, initialValues, onSubmit, onValidationError });
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const formId = useMemo(() => schema.id || 'form', [schema.id]);

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    setHasSubmitted(true);
    await runtime.handleSubmit(event);
  };

  const resolvedOnReset = onReset === 'auto' ? runtime.reset : onReset;

  return (
    <FormRuntimeProvider value={runtime} readOnly={readOnly}>
      <AriaForm id={formId} onSubmit={handleSubmit} className={className} validationBehavior="aria">
        <FormErrorSummary formId={formId} schema={schema} hasSubmitted={hasSubmitted} />
        <FormRenderer formId={formId} />
        {children ? <div className="mt-4">{children}</div> : null}
        <FormActions
          actions={schema.actions}
          onCancel={onCancel}
          cancelLabel={cancelLabel}
          onReset={resolvedOnReset}
          resetLabel={resetLabel}
        />
      </AriaForm>
    </FormRuntimeProvider>
  );
}
