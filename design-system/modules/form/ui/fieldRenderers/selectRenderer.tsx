import { Select } from '../primitives';
import type { FieldRendererProps } from './types';

export function selectRenderer({
  field,
  inputId,
  describedBy,
  value,
  hasError,
  errorMessage,
  onValueChange,
}: FieldRendererProps) {
  return (
    <Select
      id={inputId}
      name={field.name}
      aria-label={field.label}
      value={typeof value === 'string' ? value : undefined}
      onValueChange={(nextValue) => onValueChange(nextValue)}
      options={field.options ?? []}
      placeholder={field.placeholder}
      isDisabled={field.disabled || field.readOnly}
      isInvalid={hasError}
      errorMessage={errorMessage}
      aria-describedby={describedBy}
    />
  );
}
