import { RadioGroup } from '../primitives';
import type { FieldRendererProps } from './types';

export function radioRenderer({
  field,
  label,
  inputId,
  describedBy,
  value,
  hasError,
  errorMessage,
  onValueChange,
}: FieldRendererProps) {
  return (
    <RadioGroup
      id={inputId}
      name={field.name}
      aria-label={field.label}
      aria-describedby={describedBy}
      label={label}
      options={field.options ?? []}
      value={typeof value === 'string' ? value : undefined}
      isDisabled={field.disabled || field.readOnly}
      isInvalid={hasError}
      errorMessage={errorMessage}
      onValueChange={(nextValue) => onValueChange(nextValue)}
    />
  );
}
