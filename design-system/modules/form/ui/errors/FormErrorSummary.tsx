import { useSyncExternalStore } from 'react';
import { useFormStoreContext } from '@/modules/form/model/runtime/useFormContext';
import type { FormSchema } from '@/modules/form/model/types';
import { hasErrors } from '@/modules/form/utils';

interface FormErrorSummaryProps {
  formId: string;
  schema: FormSchema;
  hasSubmitted: boolean;
}

export function FormErrorSummary({ formId, schema, hasSubmitted }: FormErrorSummaryProps) {
  const store = useFormStoreContext();
  const errors = useSyncExternalStore(
    store.subscribe,
    () => store.getState().errors,
    () => ({})
  );

  const config = schema.feedback?.errorSummary;
  const enabled = config?.enabled ?? false;
  if (!enabled || !hasSubmitted || !hasErrors(errors)) {
    return null;
  }

  const title = config?.title ?? 'Please fix the following fields';
  const fieldLabelMap = new Map(schema.fields.map((field) => [field.name, field.label]));
  const entries = (Object.entries(errors) as [string, string[]][])
    .filter(([, messages]) => messages.length > 0)
    .map(([fieldName, messages]) => ({
      fieldName,
      label: fieldLabelMap.get(fieldName) ?? fieldName,
      message: messages[0] ?? 'Invalid value',
    }));

  const focusField = (fieldName: string) => {
    const byId = document.getElementById(`${formId}-${fieldName}`) as HTMLElement | null;
    if (byId) {
      byId.focus();
      return;
    }
    const byName = document.querySelector(`[name="${fieldName}"]`) as HTMLElement | null;
    if (byName) byName.focus();
  };

  return (
    <div className="mb-4 rounded-md border border-error bg-error-50 p-3" role="alert">
      <p className="text-sm font-semibold text-error">{title}</p>
      <ul className="mt-2 list-disc space-y-1 pl-4">
        {entries.map((entry) => (
          <li key={entry.fieldName}>
            <button
              type="button"
              className="text-left text-sm text-error underline underline-offset-2"
              onClick={() => focusField(entry.fieldName)}
            >
              {entry.label}: {entry.message}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
