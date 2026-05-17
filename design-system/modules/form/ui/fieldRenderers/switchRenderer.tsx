import { Switch } from '../primitives';
import type { FieldRendererProps } from './types';

export function switchRenderer({
  field,
  label,
  inputId,
  describedBy,
  value,
  onValueChange,
  onBlur,
}: FieldRendererProps) {
  return (
    <Switch
      id={inputId}
      name={field.name}
      checked={Boolean(value)}
      onCheckedChange={(nextValue) => onValueChange(nextValue)}
      onBlur={onBlur}
      isDisabled={field.disabled || field.readOnly}
      aria-describedby={describedBy}
      label={label}
    />
  );
}
