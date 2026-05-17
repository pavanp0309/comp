import { Input, SearchInput, Textarea } from '../primitives';
import type { FieldRendererProps } from './types';

const asString = (value: unknown): string => String(value ?? '');

export function textRenderer({
  field,
  inputId,
  describedBy,
  value,
  hasError,
  errorMessage,
  onValueChange,
  onBlur,
}: FieldRendererProps) {
  if (field.type === 'hidden') {
    return (
      <input
        id={inputId}
        type="hidden"
        name={field.name}
        value={asString(value)}
        onChange={(event) => onValueChange(event.target.value)}
        onBlur={onBlur}
        disabled={field.disabled}
        readOnly={field.readOnly}
      />
    );
  }

  if (field.type === 'textarea') {
    return (
      <Textarea
        id={inputId}
        name={field.name}
        aria-label={field.label}
        value={asString(value)}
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

  if (field.type === 'search') {
    return (
      <SearchInput
        id={inputId}
        name={field.name}
        aria-label={field.label}
        value={asString(value)}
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

  return (
    <Input
      id={inputId}
      name={field.name}
      aria-label={field.label}
      value={asString(value)}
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
