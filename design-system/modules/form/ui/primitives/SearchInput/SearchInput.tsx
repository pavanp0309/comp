import { Search, X } from 'lucide-react';
import { useCallback, useState } from 'react';
import {
  Input as AriaInput,
  SearchField as AriaSearchField,
  type SearchFieldProps as AriaSearchFieldProps,
  FieldError,
  type ValidationResult,
} from 'react-aria-components';
import { cn } from '@/utils';

export interface SearchInputProps extends AriaSearchFieldProps {
  placeholder?: string;
  className?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  onValueChange?: (value: string) => void;
}

export const SearchInput = ({
  placeholder,
  className,
  errorMessage,
  onChange,
  onValueChange,
  value,
  defaultValue,
  ...props
}: SearchInputProps) => {
  const [internalValue, setInternalValue] = useState<string>(
    (value as string) ?? (defaultValue as string) ?? ''
  );

  const hasValue = internalValue.length > 0;

  const handleChange = useCallback(
    (val: string) => {
      setInternalValue(val);
      onChange?.(val);
      onValueChange?.(val);
    },
    [onChange, onValueChange]
  );

  const handleClear = useCallback(() => {
    handleChange('');
  }, [handleChange]);

  return (
    <AriaSearchField
      aria-label="Search"
      className="group"
      value={value !== undefined ? (value as string) : internalValue}
      onChange={handleChange}
      {...props}
    >
      <div
        className={cn(
          'relative flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2',
          'transition',
          'focus-within:border-ring',
          'group-data-[invalid]:border-destructive',
          'group-data-[disabled]:cursor-not-allowed group-data-[disabled]:opacity-50',
          className
        )}
      >
        <Search className="h-4 w-4 shrink-0 text-subtle" />
        <AriaInput
          type="search"
          placeholder={placeholder}
          className={cn(
            'w-full bg-transparent text-sm text-default outline-none placeholder:text-dim disabled:cursor-not-allowed',
            '[&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden',
            hasValue && 'pr-5'
          )}
        />
        {hasValue && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-subtle hover:text-default hover:bg-muted transition-colors cursor-pointer outline-none"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      <FieldError className="mt-1 text-xs text-destructive">{errorMessage}</FieldError>
    </AriaSearchField>
  );
};
