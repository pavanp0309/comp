import {
  TextArea as AriaTextArea,
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
  FieldError,
  type ValidationResult,
} from 'react-aria-components';
import { cn } from '@/utils';

export interface TextareaProps extends AriaTextFieldProps {
  placeholder?: string;
  rows?: number;
  className?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export function Textarea({ className, placeholder, rows, errorMessage, ...props }: TextareaProps) {
  return (
    <AriaTextField className="w-full" {...props}>
      <AriaTextArea
        placeholder={placeholder}
        rows={rows}
        className={cn(
          'min-h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-default',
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
