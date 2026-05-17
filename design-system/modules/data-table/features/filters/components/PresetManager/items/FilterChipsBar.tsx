/**
 * FilterChipsBar Component
 *
 * Container for all active filter chips with add/clear actions
 * Layout: [chip] [chip] [+ Add Filter] [Clear All] [Save Filter]
 */

import type { ColumnDef } from '@tanstack/react-table';
import { Save, X } from 'lucide-react';
import type { ReactElement } from 'react';
import { useMemo } from 'react';
import { Button } from '@/components/core';
import { AddFilterButton } from '@/modules/data-table/features/filters/components/FilterCreator';
import type { FilterPreset, FilterRule } from '@/modules/data-table/features/filters/types';
import { cn } from '@/utils';
import { FilterChip } from './FilterChip';

type FilterColumnDef<TData = unknown> = ColumnDef<TData, unknown>;
const EMPTY_PRESETS: FilterPreset[] = [];
const EMPTY_CLASS_NAME = '';

function getColumnIdentifier<TData>(column: FilterColumnDef<TData>): string | undefined {
  if (column.id) {
    return column.id;
  }

  if ('accessorKey' in column && column.accessorKey) {
    return String(column.accessorKey);
  }

  return undefined;
}

export interface FilterChipsBarProps<TData = unknown> {
  filters: FilterRule[];
  columns: FilterColumnDef<TData>[];
  onAdd: (filter: FilterRule) => void;
  onRemove: (filterId: string) => void;
  onUpdate: (filterId: string, updates: Partial<FilterRule>) => void;
  onClear: () => void;
  onSaveAsPreset: () => void;
  className?: string;
  filterPresets?: FilterPreset[];
}

/**
 * FilterChipsBar - Container for filter chips and actions
 */
export function FilterChipsBar<TData = unknown>({
  filters,
  columns,
  onAdd,
  onRemove,
  onUpdate,
  onClear,
  onSaveAsPreset,
  className = EMPTY_CLASS_NAME,
  filterPresets = EMPTY_PRESETS,
}: FilterChipsBarProps<TData>): ReactElement {
  const hasActiveFilters = filters.length > 0;
  const resolvedFilterPresets = filterPresets.length > 0 ? filterPresets : EMPTY_PRESETS;
  const columnLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const column of columns) {
      const key = getColumnIdentifier(column);
      if (!key) continue;
      const label = typeof column.header === 'string' ? column.header : column.id || key;
      map.set(key, label);
    }
    return map;
  }, [columns]);

  return (
    <div className={cn('border-t border-b border-border -mx-6 px-6 py-3', className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 flex-wrap">
          {filters.map((filter) => (
            <FilterChip
              key={filter.id}
              filter={filter}
              columnLabel={columnLabelMap.get(filter.columnId) ?? filter.columnId}
              onRemove={onRemove}
              onUpdate={onUpdate}
            />
          ))}

          <AddFilterButton
            columns={columns}
            onFilterAdd={onAdd}
            variant="icon"
            filterPresets={resolvedFilterPresets}
          />
        </div>

        {hasActiveFilters && (
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClear}
              className="text-sm font-medium text-subtle hover:text-error"
            >
              <X className="h-4 w-4 mr-1.5" />
              Clear Filter
            </Button>

            <div className="h-4 border-l border-border" />

            <Button
              variant="ghost"
              size="sm"
              onClick={onSaveAsPreset}
              className="text-sm font-medium text-subtle hover:text-primary"
            >
              <Save className="h-4 w-4 mr-1.5" />
              Save Filter
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
