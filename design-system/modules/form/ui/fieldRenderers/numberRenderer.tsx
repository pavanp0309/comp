import { NumberInput } from '../primitives';
import type { FieldRendererProps } from './types';

export function numberRenderer({
  field,
  inputId,
  describedBy,
  value,
  hasError,
  errorMessage,
  onValueChange,
  onBlur,
}: FieldRendererProps) {
  return (
    <NumberInput
      id={inputId}
      name={field.name}
      aria-label={field.label}
      value={typeof value === 'number' ? value : undefined}
      onChange={(value) => onValueChange(value)}
      onBlur={onBlur}
      placeholder={field.placeholder}
      isDisabled={field.disabled}
      isReadOnly={field.readOnly}
      isInvalid={hasError}
      errorMessage={errorMessage}
      aria-describedby={describedBy}
    />
  );
}
