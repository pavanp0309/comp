/**
 * useTablePagination Hook
 *
 * Manages the pagination state for the DataTable.
 */

import type { PaginationState, Updater } from '@tanstack/react-table';
import { useState } from 'react';
import type { PaginationOptions } from '@/modules/data-table/types/table';

export interface TablePaginationState {
  pagination: PaginationState;
  setPagination: (updater: Updater<PaginationState>) => void;
}

type PaginationConfig = boolean | PaginationOptions;

const NOOP_SET_PAGINATION: TablePaginationState['setPagination'] = () => undefined;
const DEFAULT_PAGE_SIZE = 10;
const DEFAULT_PAGE_INDEX = 0;
const DISABLED_PAGINATION_STATE: TablePaginationState = {
  pagination: { pageIndex: DEFAULT_PAGE_INDEX, pageSize: DEFAULT_PAGE_SIZE },
  setPagination: NOOP_SET_PAGINATION,
};

export function useTablePagination(config?: PaginationConfig): TablePaginationState {
  // Extract options (always before hooks)
  const isDisabled = config === false || config === undefined;
  const options: PaginationOptions =
    typeof config === 'boolean' || config === undefined ? {} : config;

  const defaultPageSize = isDisabled ? DEFAULT_PAGE_SIZE : options.pageSize || DEFAULT_PAGE_SIZE;

  // ALWAYS call useState (Rules of Hooks)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: DEFAULT_PAGE_INDEX,
    pageSize: defaultPageSize,
  });

  if (isDisabled) {
    return DISABLED_PAGINATION_STATE;
  }

  return {
    pagination,
    setPagination,
  };
}
