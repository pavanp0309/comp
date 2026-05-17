import type { ReactNode } from 'react';
import {
  Radio as AriaRadio,
  RadioGroup as AriaRadioGroup,
  type RadioGroupProps as AriaRadioGroupProps,
  FieldError,
  type ValidationResult,
} from 'react-aria-components';
import { cn } from '@/utils';

export interface RadioOption {
  label: string;
  value: string | number;
  description?: string;
}

export interface RadioGroupProps
  extends Omit<AriaRadioGroupProps, 'children' | 'className' | 'onChange'> {
  className?: string;
  label?: ReactNode;
  options: RadioOption[];
  isDisabled?: boolean;
  onValueChange?: (value: string) => void;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export function RadioGroup({
  className,
  label,
  options,
  isDisabled,
  onValueChange,
  errorMessage,
  ...props
}: RadioGroupProps) {
  return (
    <AriaRadioGroup
      isDisabled={isDisabled}
      onChange={onValueChange}
      className={cn('space-y-2', className)}
      {...props}
    >
      {label ? <div className="text-sm font-medium text-default">{label}</div> : null}
      <div className="space-y-2">
        {options.map((option) => (
          <AriaRadio
            key={option.value}
            value={String(option.value)}
            className={cn(
              'group flex cursor-pointer items-start gap-2 rounded-md p-1.5',
              'disabled:cursor-not-allowed disabled:opacity-50',
              'data-[focus-visible]:ring-2 data-[focus-visible]:ring-soft'
            )}
          >
            <span
              className={cn(
                'mt-0.5 flex h-4 w-4 items-center justify-center rounded-full border transition-colors',
                'border-input bg-background',
                'group-data-[selected]:border-primary group-data-[selected]:bg-primary',
                'group-data-[invalid]:border-destructive'
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground opacity-0 transition-opacity group-data-[selected]:opacity-100" />
            </span>
            <span className="space-y-0.5">
              <span className="block text-sm text-default">{option.label}</span>
              {option.description ? (
                <span className="block text-xs text-subtle">{option.description}</span>
              ) : null}
            </span>
          </AriaRadio>
        ))}
      </div>
      <FieldError className="text-xs text-destructive">{errorMessage}</FieldError>
    </AriaRadioGroup>
  );
}
