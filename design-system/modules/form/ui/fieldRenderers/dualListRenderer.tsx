import { DualList } from '../primitives';
import type { FieldRendererProps } from './types';

export function dualListRenderer({
  field,
  describedBy,
  value,
  hasError,
  errorMessage,
  onValueChange,
  onBlur,
}: FieldRendererProps) {
  const items = (field.options ?? []).map((opt) => ({
    id: String(opt.value),
    label: opt.label,
  }));

  const selectedIds = Array.isArray(value) ? (value as (string | number)[]).map(String) : [];

  return (
    <DualList
      aria-label={field.label}
      aria-describedby={describedBy}
      aria-invalid={hasError}
      items={items}
      value={selectedIds}
      disabled={field.disabled || field.readOnly}
      autoMove={field.ui?.autoMove}
      errorMessage={errorMessage}
      leftLabel={field.ui?.leftLabel}
      rightLabel={field.ui?.rightLabel}
      onBlur={onBlur}
      onChange={(ids) => {
        const selectedValues = ids.map((id) => {
          const original = field.options?.find((o) => String(o.value) === id);
          return original ? original.value : id;
        });
        onValueChange(selectedValues);
      }}
    />
  );
}
