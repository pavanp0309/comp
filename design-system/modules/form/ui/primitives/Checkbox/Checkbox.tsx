import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  Checkbox as AriaCheckbox,
  type CheckboxProps as AriaCheckboxProps,
  FieldError,
  type ValidationResult,
} from 'react-aria-components';
import { cn } from '@/utils';

export interface CheckboxProps
  extends Omit<AriaCheckboxProps, 'className' | 'children' | 'onChange' | 'isSelected'> {
  className?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: ReactNode;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export function Checkbox({
  className,
  checked,
  onCheckedChange,
  label,
  errorMessage,
  ...props
}: CheckboxProps) {
  return (
    <AriaCheckbox
      className={cn(
        'group flex cursor-pointer flex-col gap-1',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      isSelected={checked}
      onChange={onCheckedChange}
      {...props}
    >
      <div className="flex items-center gap-2">
        <div
          className={cn(
            'flex h-4 w-4 items-center justify-center rounded border transition-colors',
            'border-input bg-background hover:border-ring',
            'group-data-selected:border-primary group-data-selected:bg-primary',
            'group-data-invalid:border-destructive'
          )}
        >
          <Check
            className="h-3 w-3 text-primary-foreground opacity-0 group-data-[selected]:opacity-100"
            strokeWidth={3}
          />
        </div>
        {label ? <span className="text-sm text-default">{label}</span> : null}
      </div>
      <FieldError className="text-xs text-destructive">{errorMessage}</FieldError>
    </AriaCheckbox>
  );
}
