import { Minus, Plus } from 'lucide-react';
import {
  Button as AriaButton,
  Group as AriaGroup,
  Input as AriaInput,
  NumberField as AriaNumberField,
  type NumberFieldProps as AriaNumberFieldProps,
  FieldError,
  type ValidationResult,
} from 'react-aria-components';
import { cn } from '@/utils';

export interface NumberInputProps extends AriaNumberFieldProps {
  placeholder?: string;
  className?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export function NumberInput({ className, placeholder, errorMessage, ...props }: NumberInputProps) {
  return (
    <AriaNumberField className="w-full" {...props}>
      <AriaGroup
        className={cn(
          'flex w-full overflow-hidden rounded-md border border-input bg-background',
          'transition',
          'data-focus-within:border-ring',
          'data-invalid:border-destructive',
          'data-disabled:cursor-not-allowed data-disabled:opacity-50',
          className
        )}
      >
        <AriaInput
          placeholder={placeholder}
          className="w-full bg-transparent px-3 py-2 text-sm text-default outline-none placeholder:text-dim"
        />
        <div className="flex border-l border-border">
          <AriaButton
            slot="decrement"
            className="inline-flex h-full items-center justify-center px-2 text-subtle data-pressed:bg-muted"
          >
            <Minus className="h-3 w-3" />
          </AriaButton>
          <AriaButton
            slot="increment"
            className="inline-flex h-full items-center justify-center border-l border-border px-2 text-subtle data-pressed:bg-muted"
          >
            <Plus className="h-3 w-3" />
          </AriaButton>
        </div>
      </AriaGroup>
      <FieldError className="mt-1 text-xs text-destructive">{errorMessage}</FieldError>
    </AriaNumberField>
  );
}
