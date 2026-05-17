import { Search } from 'lucide-react';
import type { ChangeEvent } from 'react';
import { useCallback, useEffect, useState } from 'react';
import type { SearchOptions } from '@/modules/data-table/types';
import { cn } from '@/utils';

interface TableSearchProps {
  value: string;
  onChange: (value: string) => void;
  options?: SearchOptions;
  className?: string;
  isFiltering?: boolean;
}
const EMPTY_SEARCH_OPTIONS: SearchOptions = {};

/**
 * TableSearch Sub-component
 *
 * Search input for global table filtering with optional debounce support.
 * Internal component - not exported from package.
 *
 * @example With debounce
 * ```tsx
 * <TableSearch
 *   value={searchValue}
 *   onChange={setSearchValue}
 *   options={{ placeholder: 'Search...', debounce: 300 }}
 * />
 * ```
 */
export function TableSearch({
  value,
  onChange,
  options = EMPTY_SEARCH_OPTIONS,
  className,
}: Omit<TableSearchProps, 'isFiltering'>) {
  const placeholder = options.placeholder ?? 'Search...';
  const debounceMs = options.debounce ?? 150;

  // Local state for immediate UI updates
  const [localValue, setLocalValue] = useState(value);

  // Sync external value changes to local state
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Handle input changes directly for immediate UI updates
  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setLocalValue(newValue);
      // Instant clear to avoid debounce lag
      if (newValue === '') {
        onChange('');
      }
    },
    [onChange]
  );

  const handleClear = useCallback(() => {
    setLocalValue('');
    onChange('');
  }, [onChange]);

  // Debounce the update to the parent to keep typing smooth
  useEffect(() => {
    if (localValue === value) {
      return;
    }

    if (debounceMs === 0) {
      onChange(localValue);
      return;
    }

    const timeoutId = setTimeout(() => {
      onChange(localValue);
    }, debounceMs);

    return () => clearTimeout(timeoutId);
  }, [localValue, value, onChange, debounceMs]);

  return (
    <div className={cn('table-search', 'flex w-full max-w-80 items-center gap-3', className)}>
      <div className="relative w-full">
        <div className="table-search__icon absolute left-3 top-1/2 -translate-y-1/2 text-subtle pointer-events-none z-10">
          <Search size={18} />
        </div>
        <input
          type="text"
          value={localValue}
          onChange={handleInputChange}
          placeholder={placeholder}
          className={cn(
            'table-search__input',
            'w-full pl-10',
            localValue ? 'pr-10' : 'pr-4',
            'py-1',
            'rounded-lg border border-border',
            'bg-card text-default',
            'placeholder:text-subtle',
            'focus:outline-none',
            'transition-all duration-200',
            'hover:border-dim',
            'shadow-sm'
          )}
        />
        {localValue && (
          <button
            onClick={handleClear}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-dim hover:text-soft p-1 rounded-full hover:bg-muted transition-all duration-200 z-10 cursor-pointer"
            aria-label="Clear search"
            type="button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <title>Clear search</title>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
