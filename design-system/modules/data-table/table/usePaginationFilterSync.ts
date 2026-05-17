import type { ColumnFiltersState, PaginationState, Updater } from '@tanstack/react-table';
import { useEffect, useRef } from 'react';

interface UsePaginationFilterSyncOptions {
  columnFilters: ColumnFiltersState;
  tableGlobalFilter: string;
  pagination: PaginationState;
  setPagination: (updater: Updater<PaginationState>) => void;
}

export function usePaginationFilterSync({
  columnFilters,
  tableGlobalFilter,
  pagination,
  setPagination,
}: UsePaginationFilterSyncOptions): void {
  const previousColumnFiltersRef = useRef(columnFilters);
  const previousGlobalFilterRef = useRef(tableGlobalFilter);

  useEffect(() => {
    const columnFiltersChanged = previousColumnFiltersRef.current !== columnFilters;
    const globalFilterChanged = previousGlobalFilterRef.current !== tableGlobalFilter;
    previousColumnFiltersRef.current = columnFilters;
    previousGlobalFilterRef.current = tableGlobalFilter;

    if (!columnFiltersChanged && !globalFilterChanged) return;
    if (pagination.pageIndex === 0) return;

    setPagination((prev) => (prev.pageIndex === 0 ? prev : { ...prev, pageIndex: 0 }));
  }, [columnFilters, tableGlobalFilter, pagination.pageIndex, setPagination]);
}
