/**
 * TableHeader Component
 *
 * Renders table header with sorting indicators and density support.
 */

import { flexRender, type Table as TanStackTable } from '@tanstack/react-table';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { ReactElement } from 'react';
import { memo } from 'react';
import type { DataTableState } from '@/modules/data-table/types';
import { cn } from '@/utils';

interface TableHeaderProps<TData> extends Partial<DataTableState<TData>> {
  table: TanStackTable<TData>;
}

const PADDING_MAP = {
  compact: 'px-3 pt-3 pb-2',
  comfortable: 'px-4 pt-4 pb-3',
  spacious: 'px-6 pt-5 pb-4',
} as const;

const DEFAULT_PADDING = 'px-4 py-3';
const DEFAULT_DENSITY = 'comfortable';

type DensityPaddingKey = keyof typeof PADDING_MAP;

function resolvePaddingClass(density: unknown): string {
  if (typeof density === 'string' && density in PADDING_MAP) {
    return PADDING_MAP[density as DensityPaddingKey];
  }
  return DEFAULT_PADDING;
}

function getSortIcon(sorting: false | 'asc' | 'desc'): ReactElement {
  return (
    <span className="table-header__sort-icon--both flex flex-col -space-y-1">
      <ChevronUp
        size={13}
        className={cn(
          'table-header__sort-icon--asc',
          sorting === 'asc' ? 'opacity-100 text-soft' : 'opacity-30'
        )}
      />
      <ChevronDown
        size={13}
        className={cn(
          'table-header__sort-icon--desc',
          sorting === 'desc' ? 'opacity-100 text-soft' : 'opacity-30'
        )}
      />
    </span>
  );
}

export const TableHeader = memo(function TableHeader<TData>(props: TableHeaderProps<TData>) {
  const {
    table,
    config,
    effectiveColumnVisibility: _columnVisibility,
    columnOrder: _columnOrder,
    sorting: _sorting,
  } = props;
  const density = config?.layout?.density ?? DEFAULT_DENSITY;
  const enableSorting =
    config?.features?.sorting !== false && config?.features?.sorting !== undefined;
  const headerGroups = table.getHeaderGroups();

  const paddingClass = resolvePaddingClass(density);

  return (
    <thead className="table-header" style={{ borderTop: '1px dotted var(--color-border)' }}>
      {headerGroups.map((headerGroup) => (
        <tr key={headerGroup.id} className="table-header__row">
          {headerGroup.headers.map((header) => {
            const canSort = header.column.getCanSort() && enableSorting;
            const sorting = header.column.getIsSorted();
            const align = (header.column.columnDef.meta as { align?: string })?.align;
            const alignClass =
              align === 'center'
                ? 'justify-center'
                : align === 'right'
                  ? 'justify-end'
                  : 'justify-start';

            return (
              <th
                key={header.id}
                className={cn(
                  'table-header__cell whitespace-nowrap',
                  'text-left font-semibold text-sm text-default',
                  paddingClass,
                  'border-b border-border select-none',
                  canSort && 'table-header__cell--sortable cursor-pointer'
                )}
                style={{
                  minWidth: header.column.columnDef.minSize,
                  maxWidth: header.column.columnDef.maxSize,
                }}
                onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
              >
                {header.isPlaceholder ? null : (
                  <div className={cn('table-header__content flex min-w-0 gap-2', alignClass)}>
                    <span className="table-header__label min-w-0 truncate">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </span>
                    {canSort && (
                      <span className="table-header__sort-icon text-subtle">
                        {getSortIcon(sorting)}
                      </span>
                    )}
                  </div>
                )}
              </th>
            );
          })}
        </tr>
      ))}
    </thead>
  );
}) as <TData>(props: TableHeaderProps<TData>) => ReactElement;
