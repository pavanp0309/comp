import {
  Input as AriaInput,
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
  FieldError,
  type ValidationResult,
} from 'react-aria-components';
import { cn } from '@/utils';

export interface InputProps extends AriaTextFieldProps {
  placeholder?: string;
  type?: string;
  className?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export function Input({ className, placeholder, type, errorMessage, ...props }: InputProps) {
  return (
    <AriaTextField className="w-full" {...props}>
      <AriaInput
        type={type}
        placeholder={placeholder}
        className={cn(
          'w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-default',
          'placeholder:text-dim',
          'outline-none transition',
          'data-focused:border-ring',
          'data-invalid:border-destructive',
          'data-disabled:cursor-not-allowed data-disabled:opacity-50',
          className
        )}
      />
      <FieldError className="mt-1 text-xs text-destructive">{errorMessage}</FieldError>
    </AriaTextField>
  );
}
