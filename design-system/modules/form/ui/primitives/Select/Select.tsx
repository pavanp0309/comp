import { ChevronDown } from 'lucide-react';
import {
  Button as AriaButton,
  ListBox as AriaListBox,
  ListBoxItem as AriaListBoxItem,
  Popover as AriaPopover,
  Select as AriaSelect,
  FieldError,
  SelectValue,
  type ValidationResult,
} from 'react-aria-components';
import { cn } from '@/utils';

export interface SelectOption {
  label: string;
  value: string | number;
}

export interface SelectProps {
  id?: string;
  name?: string;
  className?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  isDisabled?: boolean;
  /** @deprecated use isDisabled */
  disabled?: boolean;
  placeholder?: string;
  onValueChange?: (value: string) => void;
  isInvalid?: boolean;
  errorMessage?: string | ((validation: ValidationResult) => string);
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export function Select({
  id,
  name,
  className,
  options,
  value,
  defaultValue,
  isDisabled,
  disabled,
  placeholder = 'Select an option',
  onValueChange,
  isInvalid,
  errorMessage,
  'aria-label': ariaLabel,
  ...props
}: SelectProps) {
  return (
    <AriaSelect
      aria-label={ariaLabel}
      id={id}
      name={name}
      selectedKey={value}
      defaultSelectedKey={defaultValue}
      isDisabled={isDisabled ?? disabled}
      isInvalid={isInvalid}
      onSelectionChange={(key) => onValueChange?.(String(key))}
      className={cn('relative w-full', className)}
      {...props}
    >
      <AriaButton
        className={cn(
          'inline-flex w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm text-default',
          'outline-none transition',
          'data-focus-visible:border-ring',
          'data-invalid:border-destructive',
          'data-disabled:cursor-not-allowed data-disabled:opacity-50'
        )}
      >
        <SelectValue className="truncate text-left text-sm text-default data-placeholder:text-dim">
          {({ isPlaceholder, selectedText }) => (isPlaceholder ? placeholder : selectedText)}
        </SelectValue>
        <ChevronDown className="h-4 w-4 text-subtle" />
      </AriaButton>
      <AriaPopover className="w-(--trigger-width) overflow-hidden rounded-md border border-border bg-popover p-1 shadow-lg">
        <AriaListBox className="max-h-72 overflow-auto outline-none">
          {options.map((option) => (
            <AriaListBoxItem
              id={String(option.value)}
              key={option.value}
              textValue={option.label}
              className={cn(
                'cursor-default rounded-sm px-2 py-1.5 text-sm text-default outline-none',
                'data-focused:bg-muted data-selected:bg-primary data-selected:text-primary-foreground'
              )}
            >
              {option.label}
            </AriaListBoxItem>
          ))}
        </AriaListBox>
      </AriaPopover>
      <FieldError className="mt-1 text-xs text-destructive">{errorMessage}</FieldError>
    </AriaSelect>
  );
}
