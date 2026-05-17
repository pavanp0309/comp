import type { ResolvedFormSection } from '@/modules/form/model/layout';
import type { FormDensity, FormLayoutConfig } from '@/modules/form/model/types';
import { cn } from '@/utils';
import { FormField } from '../FormField';
import { getFormGridClasses } from '../layoutClasses';

interface FormSectionProps {
  formId: string;
  section: ResolvedFormSection;
  formLayout: FormLayoutConfig | undefined;
  formDirection: 'vertical' | 'horizontal';
  defaultDensity: FormDensity;
  defaultRowGap: 'sm' | 'md' | 'lg';
  defaultColGap: 'sm' | 'md' | 'lg';
}

export function FormSection({
  formId,
  section,
  formLayout,
  formDirection,
  defaultDensity,
  defaultRowGap,
  defaultColGap,
}: FormSectionProps) {
  const sectionDensity = section.config?.density ?? defaultDensity;
  const sectionRowGap = section.config?.rowGap ?? defaultRowGap;
  const sectionColGap = section.config?.colGap ?? defaultColGap;
  const sectionColumns = section.config?.columns ?? formLayout?.columns;

  return (
    <section key={section.id} data-form-section={section.id} className="space-y-3">
      {section.title ? (
        <h3 className="text-xl font-semibold text-default">{section.title}</h3>
      ) : null}
      {section.description ? <p className="text-sm text-subtle">{section.description}</p> : null}
      <div
        className={cn(
          getFormGridClasses({
            columns: sectionColumns,
            rowGap: sectionRowGap,
            colGap: sectionColGap,
          })
        )}
      >
        {section.fields.map((field) => (
          <FormField
            key={field.name}
            formId={formId}
            field={field}
            density={sectionDensity}
            formDirection={formDirection}
          />
        ))}
      </div>
    </section>
  );
}
