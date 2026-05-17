/**
 * ColumnMenu Component
 *
 * Step 1: Select which column to filter
 */

import type { ColumnDef } from '@tanstack/react-table';
import { Search } from 'lucide-react';
import type { ChangeEvent, ReactElement } from 'react';
import { useCallback, useMemo, useState } from 'react';

const SEARCH_INPUT_CLASS =
  'w-full pl-9 pr-3 py-1.5 bg-background border border-input rounded-md text-sm placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-primary-200';
const COLUMN_ITEM_CLASS =
  'w-full px-3 py-2 text-left text-sm hover:bg-accent hover:text-default focus:outline-none focus:bg-accent focus:text-default transition-colors rounded-sm';

type FilterColumnDef<TData = unknown> = ColumnDef<TData, unknown>;

function getColumnLabel<TData>(column: FilterColumnDef<TData>): string {
  return typeof column.header === 'string' ? column.header : column.id || '';
}

function normalizeSearchTerm(value: string): string {
  return value.trim().toLowerCase();
}

function getColumnKey<TData>(column: FilterColumnDef<TData>, index: number): string {
  return (
    column.id ??
    ('accessorKey' in column && column.accessorKey ? String(column.accessorKey) : `column-${index}`)
  );
}

export interface ColumnMenuProps<TData = unknown> {
  columns: FilterColumnDef<TData>[];
  onSelect: (column: FilterColumnDef<TData>) => void;
}

/**
 * ColumnMenu - Column selection step
 */
export function ColumnMenu<TData = unknown>({
  columns,
  onSelect,
}: ColumnMenuProps<TData>): ReactElement {
  const [search, setSearch] = useState('');
  const normalizedSearch = normalizeSearchTerm(search);
  const handleSearchChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  }, []);

  const filteredColumns = useMemo(
    () =>
      columns.filter((column) => {
        if (!normalizedSearch) return true;
        return normalizeSearchTerm(getColumnLabel(column)).includes(normalizedSearch);
      }),
    [columns, normalizedSearch]
  );
  const handleColumnSelect = useCallback(
    (column: FilterColumnDef<TData>) => () => {
      onSelect(column);
    },
    [onSelect]
  );

  return (
    <div className="flex flex-col">
      <div className="px-2 py-1.5 border-b border-border">
        <h3 className="text-sm font-semibold text-default">Select Column</h3>
      </div>

      <div className="p-2 border-b border-border">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-subtle" />
          <input
            type="text"
            placeholder="Search columns..."
            value={search}
            onChange={handleSearchChange}
            className={SEARCH_INPUT_CLASS}
            // biome-ignore lint/a11y/noAutofocus: intentional focus when filter opens
            autoFocus
          />
        </div>
      </div>

      <div className="max-h-[300px] overflow-y-auto">
        {filteredColumns.length === 0 ? (
          <div className="px-3 py-6 text-center text-sm text-subtle">No columns found</div>
        ) : (
          <div className="py-1">
            {filteredColumns.map((column, index) => {
              const label = getColumnLabel(column);
              const stableKey = getColumnKey(column, index);

              return (
                <button
                  key={stableKey}
                  type="button"
                  onClick={handleColumnSelect(column)}
                  className={COLUMN_ITEM_CLASS}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
