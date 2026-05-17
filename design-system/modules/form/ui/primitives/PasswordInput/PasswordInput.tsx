import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import {
  Button as AriaButton,
  Input as AriaInput,
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
  FieldError,
  type ValidationResult,
} from 'react-aria-components';
import { cn } from '@/utils';

export interface PasswordInputProps extends Omit<AriaTextFieldProps, 'type'> {
  placeholder?: string;
  className?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export function PasswordInput({
  className,
  placeholder,
  errorMessage,
  isDisabled,
  ...props
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AriaTextField className="group w-full" isDisabled={isDisabled} {...props}>
      <div
        className={cn(
          'flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2',
          'transition',
          'focus-within:border-ring',
          'group-data-[invalid]:border-destructive',
          'group-data-[disabled]:cursor-not-allowed group-data-[disabled]:opacity-50',
          className
        )}
      >
        <AriaInput
          type={showPassword ? 'text' : 'password'}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-default outline-none placeholder:text-dim disabled:cursor-not-allowed"
        />
        <AriaButton
          slot={null}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          onPress={() => setShowPassword((v) => !v)}
          isDisabled={isDisabled}
          className={cn(
            'shrink-0 rounded p-0.5 text-subtle transition-colors',
            'cursor-pointer hover:text-default',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            'disabled:pointer-events-none disabled:opacity-50'
          )}
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </AriaButton>
      </div>
      <FieldError className="mt-1 text-xs text-destructive">{errorMessage}</FieldError>
    </AriaTextField>
  );
}
