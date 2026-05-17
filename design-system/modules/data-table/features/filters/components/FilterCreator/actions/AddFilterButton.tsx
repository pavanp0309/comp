/**
 * AddFilterButton Component
 *
 * Reusable button with popover for adding new filters
 * Can be used in FilterChipsBar
 */

import type { ColumnDef } from '@tanstack/react-table';
import { Plus, X } from 'lucide-react';
import type { MouseEvent, ReactElement } from 'react';
import { useCallback, useState } from 'react';
import { Button } from '@/components/core';
import { Popover } from '@/components/overlays';
import type { FilterPreset, FilterRule } from '@/modules/data-table/features/filters/types';
import { cn } from '@/utils';
import { FilterCreator } from '../FilterCreator';

const POPOVER_CLOSE_BUTTON_CLASS =
  'h-7 w-7 p-0 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer';
const EMPTY_FILTER_PRESETS: FilterPreset[] = [];
const EMPTY_CLASS_NAME = '';

export interface AddFilterButtonProps<TData = unknown> {
  columns: ColumnDef<TData, unknown>[];
  onFilterAdd: (filter: FilterRule) => void;
  variant?: 'button' | 'icon';
  className?: string;
  filterPresets?: FilterPreset[];
}

/**
 * AddFilterButton - Button with cascading menu for creating filters
 */
export function AddFilterButton<TData = unknown>({
  columns,
  onFilterAdd,
  variant = 'button',
  className = EMPTY_CLASS_NAME,
  filterPresets = EMPTY_FILTER_PRESETS,
}: AddFilterButtonProps<TData>): ReactElement {
  const [isOpen, setIsOpen] = useState(false);

  const closePopover = useCallback(() => setIsOpen(false), []);
  const handleCloseButtonClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      closePopover();
    },
    [closePopover]
  );
  const trigger =
    variant === 'button' ? (
      <Button variant="outline" size="sm" aria-label="Add filter" className={className}>
        <Plus className="h-4 w-4 mr-1.5" />
        Add Filter
      </Button>
    ) : (
      <Button
        variant="ghost"
        size="sm"
        aria-label="Add filter"
        className={cn('h-8 w-8 p-0', className)}
      >
        <Plus className="h-4 w-4" />
      </Button>
    );

  return (
    <Popover placement="bottom start" isOpen={isOpen} onOpenChange={setIsOpen} trigger={trigger}>
      <div className="min-w-[280px] max-w-[400px]">
        {/* Header with Close Button */}
        <div className="px-2.5 py-1.5 border-b border-border flex justify-between items-center">
          <h3 className="text-sm font-semibold text-default">Add Filter</h3>
          <button
            type="button"
            onClick={handleCloseButtonClick}
            className={POPOVER_CLOSE_BUTTON_CLASS}
            aria-label="Close"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="p-1.5">
          <FilterCreator
            columns={columns}
            onFilterAdd={onFilterAdd}
            onCancel={closePopover}
            filterPresets={filterPresets}
          />
        </div>
      </div>
    </Popover>
  );
}
