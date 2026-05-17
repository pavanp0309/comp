import { memo } from 'react';
import { cn } from '@/utils';
import { useFieldA11y } from '../model/hooks/useFieldA11y';
import { useFieldRegistration } from '../model/hooks/useFieldRegistration';
import { useFieldState } from '../model/hooks/useFieldState';
import { useFormMetaContext } from '../model/runtime/useFormContext';
import type { FormDensity, FormDirection, FormFieldSchema } from '../model/types';
import { getRenderer } from './fieldRenderers/rendererRegistry';
import { getFieldColSpanClasses, getFieldSpacingClass, resolveWidthClass } from './layoutClasses';
import { Label } from './primitives/Label';

interface FormFieldProps {
  formId: string;
  field: FormFieldSchema;
  density: FormDensity;
  formDirection: FormDirection;
}

const SELF_LABELLED_TYPES = new Set(['checkbox', 'switch', 'radio']);

function isRequiredField(field: FormFieldSchema) {
  const rules = Array.isArray(field.validation) ? field.validation : [field.validation];

  return rules.some(
    (rule) =>
      typeof rule === 'object' && rule !== null && 'kind' in rule && rule.kind === 'required'
  );
}

function FieldLabelText({ field }: { field: FormFieldSchema }) {
  return (
    <>
      {field.label}
      {isRequiredField(field) ? (
        <span aria-hidden="true" className="text-error">
          *
        </span>
      ) : null}
    </>
  );
}

export const FormField = memo(function FormField({
  formId,
  field,
  density,
  formDirection,
}: FormFieldProps) {
  const { readOnly: formReadOnly } = useFormMetaContext();
  const resolvedField = formReadOnly ? { ...field, readOnly: true } : field;
  const { value, errors, setValue, setTouched } = useFieldState(field.name);
  const { inputId, descriptionId } = useFieldA11y(formId, field.name);
  const registerField = useFieldRegistration(field.name);

  const hasError = errors.length > 0;
  const errorMessage = hasError ? errors[0] : undefined;
  const describedBy = field.ui?.helperText ? descriptionId : undefined;

  const rendererProps = {
    field: resolvedField,
    label: <FieldLabelText field={field} />,
    inputId,
    describedBy,
    value,
    hasError,
    errorMessage,
    onValueChange: setValue,
    onBlur: () => setTouched(true),
  };

  const renderControl = () => getRenderer(field.type)(rendererProps);

  if (field.type === 'hidden') {
    return (
      <div className="hidden" ref={registerField}>
        {renderControl()}
      </div>
    );
  }

  const colSpanClasses = getFieldColSpanClasses(field.ui?.colSpan);
  const widthCls = resolveWidthClass(field.ui?.width);
  const isLabelless = SELF_LABELLED_TYPES.has(field.type);
  const helperText = field.ui?.helperText;

  if (formDirection === 'horizontal') {
    return (
      <div className={cn('relative', colSpanClasses, widthCls)} data-form-field={field.name}>
        <div className="flex items-start gap-x-4">
          <div className="w-40 shrink-0 pt-2 text-right">
            {!isLabelless && (
              <Label htmlFor={inputId} className="leading-none">
                <FieldLabelText field={field} />
              </Label>
            )}
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div ref={registerField}>{renderControl()}</div>
            {helperText && (
              <p id={descriptionId} className="text-xs text-subtle">
                {helperText}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn('relative', colSpanClasses, getFieldSpacingClass(density), widthCls)}
      data-form-field={field.name}
    >
      {!isLabelless && (
        <Label htmlFor={inputId}>
          <FieldLabelText field={field} />
        </Label>
      )}
      <div ref={registerField}>{renderControl()}</div>
      {helperText && (
        <p id={descriptionId} className="text-xs text-subtle">
          {helperText}
        </p>
      )}
    </div>
  );
});
