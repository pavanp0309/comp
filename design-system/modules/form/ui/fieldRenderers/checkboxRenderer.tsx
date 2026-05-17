import { Checkbox } from '../primitives';
import type { FieldRendererProps } from './types';

export function checkboxRenderer({
  field,
  label,
  inputId,
  describedBy,
  value,
  hasError,
  errorMessage,
  onValueChange,
  onBlur,
}: FieldRendererProps) {
  return (
    <Checkbox
      id={inputId}
      name={field.name}
      label={label}
      checked={Boolean(value)}
      onCheckedChange={(nextValue) => onValueChange(nextValue)}
      onBlur={onBlur}
      isDisabled={field.disabled || field.readOnly}
      isInvalid={hasError}
      errorMessage={errorMessage}
      aria-describedby={describedBy}
    />
  );
}
