import { memo, useSyncExternalStore } from 'react';
import { cn } from '@/utils';
import { DEFAULT_SECTION_ID, resolveSections, resolveVisibleFields } from '../model/layout';
import { useFormMetaContext, useFormStoreContext } from '../model/runtime/useFormContext';
import type { FormDensity, FormGap } from '../model/types';
import { FormField } from './FormField';
import { getFormGridClasses } from './layoutClasses';
import { FormSection } from './sections/FormSection';

interface FormRendererProps {
  formId: string;
}

export const FormRenderer = memo(function FormRenderer({ formId }: FormRendererProps) {
  const { schema } = useFormMetaContext();
  const store = useFormStoreContext();

  // Re-render this renderer whenever form values change, because conditional
  // visibility and section placement can depend on the latest values.
  const values = useSyncExternalStore(
    store.subscribe,
    () => store.getState().values,
    () => ({})
  );

  const layout = schema.layout;
  const formDirection = layout?.formDirection ?? 'vertical';
  const rowGap: FormGap = layout?.rowGap ?? 'md';
  const colGap: FormGap = layout?.colGap ?? 'md';
  const density: FormDensity = layout?.density ?? 'comfortable';

  // First remove fields whose `when` condition is not currently satisfied, then
  // group the remaining fields into hidden fields and visible sections.
  const visibleFields = resolveVisibleFields(schema.fields, values);
  const { sections, hiddenFields } = resolveSections(visibleFields, schema.sections);

  // Edge case: a schema may only contain hidden fields. They still need to render
  // so their values are included in the runtime state and submit payload.
  if (sections.length === 0 && hiddenFields.length > 0) {
    return (
      <>
        {hiddenFields.map((field) => (
          <FormField
            key={field.name}
            formId={formId}
            field={field}
            density={density}
            formDirection={formDirection}
          />
        ))}
      </>
    );
  }

  // When there are no configured sections, resolveSections returns a synthetic
  // default section. In that common path, render one plain grid instead of adding
  // section wrapper markup.
  const hasOnlyDefaultSection = sections.length === 1 && sections[0]?.id === DEFAULT_SECTION_ID;

  if (hasOnlyDefaultSection) {
    const regularSection = sections[0];
    return (
      <>
        {hiddenFields.map((field) => (
          <FormField
            key={field.name}
            formId={formId}
            field={field}
            density={density}
            formDirection={formDirection}
          />
        ))}
        <div
          className={cn(getFormGridClasses({ columns: layout?.columns, rowGap, colGap }))}
          data-form-direction={formDirection}
        >
          {(regularSection?.fields ?? []).map((field) => (
            <FormField
              key={field.name}
              formId={formId}
              field={field}
              density={density}
              formDirection={formDirection}
            />
          ))}
        </div>
      </>
    );
  }

  // Sectioned forms render each configured section with its own layout overrides,
  // while hidden fields stay outside those visual sections.
  return (
    <div className="space-y-6" data-form-direction={formDirection}>
      {hiddenFields.map((field) => (
        <FormField
          key={field.name}
          formId={formId}
          field={field}
          density={density}
          formDirection={formDirection}
        />
      ))}
      {sections.map((section) => (
        <FormSection
          key={section.id}
          formId={formId}
          section={section}
          formLayout={layout}
          formDirection={formDirection}
          defaultDensity={density}
          defaultRowGap={rowGap}
          defaultColGap={colGap}
        />
      ))}
    </div>
  );
});
