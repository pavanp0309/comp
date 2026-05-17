/**
 * useTableSorting Hook
 *
 * Manages the sorting state for the DataTable.
 */

import type { SortingState, Updater } from '@tanstack/react-table';
import { useState } from 'react';
import type { SortingOptions } from '@/modules/data-table/types/table';

export interface TableSortingState {
  sorting: SortingState;
  setSorting: (updater: Updater<SortingState>) => void;
}

type SortingConfig = boolean | SortingOptions;

const NOOP_SET_SORTING: TableSortingState['setSorting'] = () => undefined;
const EMPTY_SORTING: SortingState = [];
const EMPTY_SORTING_OPTIONS: SortingOptions = {};
const DISABLED_SORTING_STATE: TableSortingState = {
  sorting: EMPTY_SORTING,
  setSorting: NOOP_SET_SORTING,
};

export function useTableSorting(config?: SortingConfig): TableSortingState {
  const isDisabled = config === false || config === undefined;
  const options: SortingOptions =
    typeof config === 'boolean' || config === undefined ? EMPTY_SORTING_OPTIONS : config;

  // ALWAYS call useState (Rules of Hooks)
  const [sorting, setSorting] = useState<SortingState>(() =>
    isDisabled ? EMPTY_SORTING : (options.defaultSorting ?? EMPTY_SORTING)
  );

  if (isDisabled) {
    return DISABLED_SORTING_STATE;
  }

  return {
    sorting,
    setSorting,
  };
}
