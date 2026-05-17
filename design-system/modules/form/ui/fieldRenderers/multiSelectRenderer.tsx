import { MultiSelect } from '../primitives';
import type { FieldRendererProps } from './types';

export function multiSelectRenderer({
  field,
  inputId,
  describedBy,
  value,
  hasError,
  errorMessage,
  onValueChange,
  onBlur,
}: FieldRendererProps) {
  const items = (field.options ?? []).map((opt) => ({
    id: String(opt.value),
    name: opt.label,
    selected: Array.isArray(value) && (value as (string | number)[]).includes(opt.value),
  }));

  return (
    <MultiSelect
      id={inputId}
      items={items}
      placeholder={field.placeholder}
      disabled={field.disabled || field.readOnly}
      aria-label={field.label}
      aria-describedby={describedBy}
      isInvalid={hasError}
      errorMessage={errorMessage}
      onBlur={onBlur}
      onValueChange={(selected) => {
        const selectedValues = selected.map((item) => {
          const original = field.options?.find((o) => String(o.value) === item.id);
          return original ? original.value : item.id;
        });
        onValueChange(selectedValues);
      }}
    />
  );
}
