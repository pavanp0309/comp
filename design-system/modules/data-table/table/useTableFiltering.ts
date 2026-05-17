/**
 * useTableFiltering Hook
 *
 * Manages the filtering state for the DataTable.
 */

import type { ColumnFiltersState, Updater } from '@tanstack/react-table';
import { useState } from 'react';

export interface TableFilteringState {
  columnFilters: ColumnFiltersState;
  setColumnFilters: (updater: Updater<ColumnFiltersState>) => void;
  globalFilter: string;
  setGlobalFilter: (updater: Updater<string>) => void;
}

type FilteringConfig = boolean;

const NOOP_SET_COLUMN_FILTERS: TableFilteringState['setColumnFilters'] = () => undefined;
const NOOP_SET_GLOBAL_FILTER: TableFilteringState['setGlobalFilter'] = () => undefined;
const EMPTY_COLUMN_FILTERS: ColumnFiltersState = [];
const EMPTY_GLOBAL_FILTER = '';
const DISABLED_FILTERING_STATE: TableFilteringState = {
  columnFilters: EMPTY_COLUMN_FILTERS,
  setColumnFilters: NOOP_SET_COLUMN_FILTERS,
  globalFilter: EMPTY_GLOBAL_FILTER,
  setGlobalFilter: NOOP_SET_GLOBAL_FILTER,
};

export function useTableFiltering(config?: FilteringConfig): TableFilteringState {
  const isDisabled = config === false || config === undefined;

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(
    () => EMPTY_COLUMN_FILTERS
  );
  const [globalFilter, setGlobalFilter] = useState(() => EMPTY_GLOBAL_FILTER);

  if (isDisabled) {
    return DISABLED_FILTERING_STATE;
  }

  return {
    columnFilters,
    setColumnFilters,
    globalFilter,
    setGlobalFilter,
  };
}
